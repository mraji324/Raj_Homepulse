import { useState } from 'react';
import './SupportChat.css';

function SupportChat() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'support', text: 'Hi! Need help with a service request? We are here for you.' },
  ]);
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    if (!draft.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: draft.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setDraft('');

    setTimeout(() => {
      const supportReply = {
        id: Date.now() + 1,
        sender: 'support',
        text: 'Thanks for reaching out. One of our support agents will follow up shortly with an update.',
      };
      setMessages((prev) => [...prev, supportReply]);
    }, 900);
  };

  return (
    <div className="support-chat">
      <div className="support-header">
        <h2>💬 Support Chat</h2>
        <p>Ask questions, track updates, or get help with payments.</p>
      </div>

      <div className="chat-window">
        {messages.map((message) => (
          <div key={message.id} className={`chat-message ${message.sender}`}>
            <p>{message.text}</p>
          </div>
        ))}
      </div>

      <div className="chat-input-group">
        <input
          type="text"
          placeholder="Type your message..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="button" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

export default SupportChat;

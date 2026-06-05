import { useState, useRef } from 'react';
import './VoiceRecorder.css';

function VoiceRecorder({ onRecordingComplete, placeholder = "Describe the issue..." }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);

  const startRecording = async () => {
    try {
      setError('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
        onRecordingComplete(blob, url);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      setError('Microphone access denied. Please allow microphone access and try again.');
      console.error('Error accessing microphone:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      // Stop all tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const deleteRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioBlob(null);
    setAudioUrl(null);
    onRecordingComplete(null, null);
  };

  const playRecording = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  return (
    <div className="voice-recorder">
      <div className="voice-controls">
        {!audioBlob ? (
          <button
            type="button"
            className={`record-btn ${isRecording ? 'recording' : ''}`}
            onClick={isRecording ? stopRecording : startRecording}
            title={isRecording ? 'Stop recording' : 'Start voice recording'}
          >
            {isRecording ? (
              <>
                <span className="recording-indicator"></span>
                🔴 Stop Recording
              </>
            ) : (
              <>
                🎤 Record Voice
              </>
            )}
          </button>
        ) : (
          <div className="recording-actions">
            <button
              type="button"
              className="play-btn"
              onClick={playRecording}
              title="Play recording"
            >
              ▶️ Play
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={deleteRecording}
              title="Delete recording"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      {audioBlob && (
        <div className="recording-info">
          <span className="recording-icon">🎵</span>
          <span className="recording-text">Voice recording saved</span>
        </div>
      )}

      {error && <div className="voice-error">{error}</div>}

      <div className="voice-placeholder">
        {placeholder}
      </div>
    </div>
  );
}

export default VoiceRecorder;
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import './ServiceHistory.css';

function ServiceHistory() {
  const { user, rateBooking } = useContext(AuthContext);
  const [ratingDraft, setRatingDraft] = useState({});

  const bookingHistory = user?.bookings || [];

  const handleRatingChange = (bookingId, rating) => {
    setRatingDraft((prev) => ({ ...prev, [bookingId]: rating }));
    rateBooking(bookingId, rating);
  };

  return (
    <div className="service-history">
      <div className="history-header">
        <h2>📚 Service History</h2>
        <p>Review past bookings, track service ratings, and see order summaries.</p>
      </div>

      {bookingHistory.length === 0 ? (
        <div className="history-empty">
          <p>No completed bookings yet. Book a service to start tracking your history.</p>
        </div>
      ) : (
        <div className="history-grid">
          {bookingHistory.map((booking) => (
            <div key={booking.id} className="history-card">
              <div className="history-top">
                <span className="history-category">{booking.category}</span>
                <span className={`history-status status-${booking.status}`}>{booking.status}</span>
              </div>

              <h3>{booking.serviceName}</h3>
              <p>{booking.description || 'No additional notes.'}</p>

              <div className="history-details">
                <div>
                  <strong>Amount</strong>
                  <p>₹{booking.amount}</p>
                </div>
                <div>
                  <strong>Time</strong>
                  <p>{booking.time}</p>
                </div>
                <div>
                  <strong>Method</strong>
                  <p>{booking.paymentMethod}</p>
                </div>
              </div>

              <div className="history-actions">
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      className={`rating-star ${booking.rating >= value ? 'active' : ''}`}
                      onClick={() => handleRatingChange(booking.id, value)}
                      type="button"
                      aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <span className="history-date">{new Date(booking.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ServiceHistory;

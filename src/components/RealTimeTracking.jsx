import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './RealTimeTracking.css';

function RealTimeTracking() {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // Simulate fetching requests
    const mockRequests = [
      {
        id: 1,
        type: 'Electrical',
        service: 'Switch Replacement',
        status: 'in-progress',
        technician: 'John Doe',
        location: '123 Main St',
        eta: '15 mins',
        progress: 65,
      },
      {
        id: 2,
        type: 'Plumbing',
        service: 'Pipe Leakage',
        status: 'assigned',
        technician: 'Jane Smith',
        location: '456 Oak Ave',
        eta: '45 mins',
        progress: 20,
      },
      {
        id: 3,
        type: 'Electrical',
        service: 'Power Outage',
        status: 'pending',
        technician: 'Not assigned',
        location: '789 Pine Rd',
        eta: 'Awaiting assignment',
        progress: 0,
      },
    ];

    setRequests(mockRequests);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'assigned':
        return '#17a2b8';
      case 'in-progress':
        return '#28a745';
      case 'completed':
        return '#6c757d';
      default:
        return '#667eea';
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
  };

  return (
    <div className="tracking-container">
      <h3>📍 Real-Time Service Tracking</h3>
      
      {requests.length === 0 ? (
        <div className="no-requests">
          <p>No service requests yet. Book a service to get started!</p>
        </div>
      ) : (
        <div className="requests-list">
          {requests.map((request) => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <span className="service-type">{request.type}</span>
                <span 
                  className="status-badge" 
                  style={{ backgroundColor: getStatusColor(request.status) }}
                >
                  {getStatusText(request.status)}
                </span>
              </div>

              <div className="request-details">
                <p><strong>Service:</strong> {request.service}</p>
                <p><strong>Location:</strong> {request.location}</p>
                <p><strong>Technician:</strong> {request.technician}</p>
                <p><strong>ETA:</strong> {request.eta}</p>
              </div>

              <div className="progress-section">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${request.progress}%` }}
                  ></div>
                </div>
                <span className="progress-text">{request.progress}% Complete</span>
              </div>

              {request.status === 'in-progress' && (
                <button className="live-track-btn">🎯 Live Tracking</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RealTimeTracking;

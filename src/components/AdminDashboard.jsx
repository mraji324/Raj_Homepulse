import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import './AdminDashboard.css';

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedTechnician, setSelectedTechnician] = useState('');

  useEffect(() => {
    // Load all bookings and technicians
    loadBookings();
    loadTechnicians();
  }, []);

  const loadBookings = () => {
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const allBookings = [];

    savedUsers.forEach(user => {
      if (user.bookings && user.bookings.length > 0) {
        user.bookings.forEach(booking => {
          allBookings.push({
            ...booking,
            customerName: user.name,
            customerEmail: user.email,
            customerId: user.id
          });
        });
      }
    });

    setBookings(allBookings);
  };

  const loadTechnicians = () => {
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const techs = savedUsers.filter(user => user.userType === 'technician');
    setTechnicians(techs);
  };

  const assignTechnician = (bookingId, technicianId) => {
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const technician = technicians.find(t => t.id === parseInt(technicianId));

    // Update booking with assigned technician
    const updatedUsers = savedUsers.map(user => {
      if (user.bookings) {
        user.bookings = user.bookings.map(booking => {
          if (booking.id === bookingId) {
            return {
              ...booking,
              assignedTechnician: technician.name,
              assignedTechnicianId: technician.id,
              status: 'assigned'
            };
          }
          return booking;
        });
      }
      return user;
    });

    // Add booking to technician's assignments
    const technicianIndex = updatedUsers.findIndex(u => u.id === parseInt(technicianId));
    if (technicianIndex !== -1) {
      const booking = bookings.find(b => b.id === bookingId);
      if (booking) {
        if (!updatedUsers[technicianIndex].assignedBookings) {
          updatedUsers[technicianIndex].assignedBookings = [];
        }
        updatedUsers[technicianIndex].assignedBookings.push({
          ...booking,
          status: 'assigned'
        });
      }
    }

    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    loadBookings(); // Refresh the bookings list
    setSelectedBooking(null);
    setSelectedTechnician('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffa726';
      case 'assigned': return '#42a5f5';
      case 'in-progress': return '#ab47bc';
      case 'completed': return '#66bb6a';
      case 'cancelled': return '#ef5350';
      default: return '#999';
    }
  };

  const unassignedBookings = bookings.filter(booking => !booking.assignedTechnician);

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>👑 Admin Dashboard</h2>
        <p>Manage service bookings and technician assignments</p>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-value">{bookings.length}</div>
          <div className="stat-label">Total Bookings</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{unassignedBookings.length}</div>
          <div className="stat-label">Unassigned</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{technicians.length}</div>
          <div className="stat-label">Technicians</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{bookings.filter(b => b.status === 'completed').length}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="admin-content">
        <section className="bookings-section">
          <h3>📋 Service Bookings</h3>
          <div className="bookings-list">
            {bookings.length === 0 ? (
              <div className="no-bookings">
                <p>No bookings found</p>
              </div>
            ) : (
              bookings.map(booking => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <div className="booking-info">
                      <h4>{booking.serviceType} Service</h4>
                      <p className="customer-info">
                        👤 {booking.customerName} ({booking.customerEmail})
                      </p>
                      <p className="booking-details">
                        📍 {booking.address}, {booking.city}
                      </p>
                      <p className="booking-time">
                        📅 {new Date(booking.date).toLocaleDateString()} at {booking.time}
                      </p>
                    </div>
                    <div className="booking-status">
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(booking.status) }}
                      >
                        {booking.status || 'pending'}
                      </span>
                    </div>
                  </div>

                  <div className="booking-description">
                    <p>{booking.description}</p>
                  </div>

                  {booking.assignedTechnician ? (
                    <div className="assigned-tech">
                      <p>🔧 Assigned to: {booking.assignedTechnician}</p>
                    </div>
                  ) : (
                    <div className="assign-section">
                      <button
                        className="assign-btn"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        Assign Technician
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        <section className="technicians-section">
          <h3>👷 Available Technicians</h3>
          <div className="technicians-list">
            {technicians.length === 0 ? (
              <div className="no-technicians">
                <p>No technicians registered</p>
              </div>
            ) : (
              technicians.map(technician => (
                <div key={technician.id} className="technician-card">
                  <div className="tech-avatar">
                    👷
                  </div>
                  <div className="tech-info">
                    <h4>{technician.name}</h4>
                    <p>{technician.email}</p>
                    <p>⭐ {technician.rating || 0} rating</p>
                    <p>🔧 {technician.specialization?.join(', ') || 'General'}</p>
                    <p>📊 {technician.servicesCompleted || 0} services completed</p>
                  </div>
                  <div className="tech-status">
                    <span className={`availability ${technician.availability || 'available'}`}>
                      {technician.availability || 'available'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Assignment Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Assign Technician</h3>
              <button className="close-btn" onClick={() => setSelectedBooking(null)}>×</button>
            </div>

            <div className="modal-body">
              <div className="booking-summary">
                <h4>{selectedBooking.serviceType} Service</h4>
                <p>👤 {selectedBooking.customerName}</p>
                <p>📍 {selectedBooking.address}, {selectedBooking.city}</p>
                <p>📅 {new Date(selectedBooking.date).toLocaleDateString()} at {selectedBooking.time}</p>
                <p>{selectedBooking.description}</p>
              </div>

              <div className="technician-selection">
                <label>Select Technician:</label>
                <select
                  value={selectedTechnician}
                  onChange={(e) => setSelectedTechnician(e.target.value)}
                >
                  <option value="">Choose a technician...</option>
                  {technicians
                    .filter(tech => tech.availability === 'available')
                    .map(technician => (
                    <option key={technician.id} value={technician.id}>
                      {technician.name} - {technician.specialization?.join(', ') || 'General'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="cancel-btn"
                onClick={() => {
                  setSelectedBooking(null);
                  setSelectedTechnician('');
                }}
              >
                Cancel
              </button>
              <button
                className="assign-confirm-btn"
                onClick={() => assignTechnician(selectedBooking.id, selectedTechnician)}
                disabled={!selectedTechnician}
              >
                Assign Technician
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
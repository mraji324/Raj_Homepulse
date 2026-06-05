import { useState, useContext } from 'react';
import Payment from './Payment';
import VoiceRecorder from './VoiceRecorder';
import { AuthContext } from '../context/AuthContext';
import './ServiceCard.css';

function ElectricalService({ onRequireLogin }) {
  const { user, addBooking, addNotification } = useContext(AuthContext);
  const loginToBook = () => {
    if (onRequireLogin) onRequireLogin('customer');
    else alert('Please login first to book an electrical service.');
  };
  const [isBooking, setIsBooking] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    service: '',
    description: '',
    voiceRecording: null,
    voiceUrl: null,
    address: '',
    time: 'immediate',
  });

  const electricalServices = [
    {
      name: 'Wiring Installation',
      duration: '2-4 hours',
      cost: 750, // Base cost in rupees
      description: 'Complete electrical wiring setup'
    },
    {
      name: 'Switch/Outlet Replacement',
      duration: '30-60 mins',
      cost: 350,
      description: 'Replace faulty switches and outlets'
    },
    {
      name: 'Circuit Breaker Issues',
      duration: '45-90 mins',
      cost: 550,
      description: 'Fix circuit breaker problems'
    },
    {
      name: 'Power Outage',
      duration: '1-3 hours',
      cost: 800,
      description: 'Diagnose and fix power outages'
    },
    {
      name: 'Lighting Problems',
      duration: '30-90 mins',
      cost: 475,
      description: 'Fix lighting fixtures and bulbs'
    },
    {
      name: 'Electrical Safety Inspection',
      duration: '1-2 hours',
      cost: 1050,
      description: 'Complete electrical safety check'
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVoiceRecording = (blob, url) => {
    setFormData(prev => ({
      ...prev,
      voiceRecording: blob,
      voiceUrl: url,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Find the selected service
    const service = electricalServices.find(s => s.name === formData.service);
    if (!service) {
      alert('Please select a service');
      return;
    }

    setSelectedService({
      ...service,
      ...formData,
    });
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentData) => {
    const booking = {
      id: Date.now(),
      category: 'Electrical',
      serviceName: selectedService.service,
      description: selectedService.description,
      address: selectedService.address,
      time: selectedService.time,
      amount: selectedService.cost,
      paymentMethod: paymentData.paymentMethod,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    addBooking(booking);
    addNotification(`Your electrical service request for ${selectedService.service} has been booked.`);

    alert(`Payment successful! Service booked for ${selectedService.service}. Technician will contact you soon.`);

    setFormData({
      service: '',
      description: '',
      voiceRecording: null,
      voiceUrl: null,
      address: '',
      time: 'immediate'
    });
    setSelectedService(null);
    setShowPayment(false);
    setIsBooking(false);
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    setSelectedService(null);
  };

  if (!user) {
    return (
      <div className="service-card electrical">
        <div className="service-header">
          <div className="service-icon">⚡</div>
          <h3>Electrical Services</h3>
        </div>

        <p className="service-description">
          Expert electrical solutions for all your home needs.
        </p>

        <div className="service-list">
          {electricalServices.map((service, index) => (
            <div key={index} className="service-item">
              <div className="service-item-header">
                <h4>{service.name}</h4>
                <div className="service-meta">
                  <span className="duration">⏱️ {service.duration}</span>
                  <span className="cost">💰 ₹{service.cost}</span>
                </div>
              </div>
              <p className="service-item-desc">{service.description}</p>
            </div>
          ))}
        </div>

        <button type="button" className="book-btn" onClick={loginToBook}>
          Login to Book
        </button>
      </div>
    );
  }

  return (
    <div className="service-card electrical">
      <div className="service-header">
        <div className="service-icon">⚡</div>
        <h3>Electrical Services</h3>
      </div>

      <p className="service-description">
        Expert electrical solutions for all your home needs
      </p>

      {!isBooking ? (
        <>
          <div className="service-list">
            {electricalServices.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-item-header">
                  <h4>{service.name}</h4>
                  <div className="service-meta">
                    <span className="duration">⏱️ {service.duration}</span>
                    <span className="cost">💰 ₹{service.cost}</span>
                  </div>
                </div>
                <p className="service-item-desc">{service.description}</p>
              </div>
            ))}
          </div>

          <button
            className="book-btn"
            onClick={() => setIsBooking(true)}
          >
            Book Now
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="service-form">
          <div className="form-group">
            <label>Select Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Choose a service...</option>
              {electricalServices.map((service, index) => (
                <option key={index} value={service.name}>
                  {service.name} - ₹{service.cost}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your address"
              required
            />
          </div>

          <div className="form-group">
            <label>Additional Details</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue..."
              rows="3"
            />
            <VoiceRecorder
              onRecordingComplete={handleVoiceRecording}
              placeholder="Or record your voice description"
            />
          </div>

          <div className="form-group">
            <label>Preferred Time</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
            >
              <option value="immediate">Immediate (ASAP)</option>
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow</option>
              <option value="week">This Week</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">Submit Request</button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setIsBooking(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {showPayment && selectedService && (
        <Payment
          amount={selectedService.cost}
          serviceType={`${selectedService.service} - Electrical Service`}
          onPaymentSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
        />
      )}
    </div>
  );
}

export default ElectricalService;

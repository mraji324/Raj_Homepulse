import { useState } from 'react';
import { RajHomePulseLogo } from '../components/Logo';
import ElectricalService from '../components/ElectricalService';
import PlumbingService from '../components/PlumbingService';
import RealTimeTracking from '../components/RealTimeTracking';
import './HomePage.css';

function HomePage({ onNavigateToLogin }) {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [location, setLocation] = useState('');
  const [search, setSearch] = useState('');

  const handleJoinAsCustomer = () => {
    onNavigateToLogin('customer');
  };

  const handleJoinAsTechnician = () => {
    onNavigateToLogin('technician');
  };

  const handleLocationChange = (e) => {
    setLocation(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log('Search for:', search, 'in location:', location);
  };

  return (
    <div className="home-page">
      {/* Header/Navbar */}
      <header className="home-navbar">
        <div className="home-nav-container">
          <div className="home-brand">
            <RajHomePulseLogo width="50" height="50" />
            <h1>Raj HomePulse</h1>
          </div>

          <div className="home-nav-center">
            <div className="location-bar">
              <span className="location-icon">📍</span>
              <input
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={handleLocationChange}
                className="location-input"
              />
            </div>

            <form onSubmit={handleSearchSubmit} className="search-bar">
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={handleSearchChange}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                🔍
              </button>
            </form>
          </div>

          <nav className="home-nav-links">
            <a href="#services">Services</a>
            <a href="#tracking">Tracking</a>
            <button 
              className="home-login-btn"
              onClick={() => setShowLoginPrompt(true)}
            >
              Sign In
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-background">
          <RajHomePulseLogo width="500" height="500" />
        </div>
        <div className="hero-content">
          <h2>Smart Service for Modern Lives</h2>
          <p>Real-Time Electrical & Plumbing Services at Your Doorstep</p>
          <div className="hero-buttons">
            <button 
              className="hero-btn primary"
              onClick={handleJoinAsCustomer}
            >
              Get Service Now
            </button>
            <button 
              className="hero-btn secondary"
              onClick={handleJoinAsTechnician}
            >
              Join as Technician
            </button>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section id="services" className="home-services">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Quick access to electrical and plumbing solutions</p>
        </div>
        
        <div className="services-preview">
          <ElectricalService onRequireLogin={onNavigateToLogin} />
          <PlumbingService onRequireLogin={onNavigateToLogin} />
        </div>
      </section>

      {/* Tracking Section */}
      <section id="tracking" className="home-tracking">
        <div className="section-header">
          <h2>Real-Time Tracking</h2>
          <p>Monitor your service requests in real-time</p>
        </div>
        <RealTimeTracking />
      </section>

      {/* Features Section */}
      <section className="home-features">
        <div className="section-header">
          <h2>Why Choose Raj HomePulse?</h2>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Service</h3>
            <p>Book and connect with technicians in minutes, not hours</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Real-Time Tracking</h3>
            <p>Track your technician's location and service progress live</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💯</div>
            <h3>Verified Experts</h3>
            <p>All technicians are verified and highly skilled professionals</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safe & Secure</h3>
            <p>Your safety and privacy are our top priority</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Transparent pricing with no hidden charges</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer support whenever you need help</p>
          </div>
        </div>
      </section>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="login-prompt-overlay">
          <div className="login-prompt-box">
            <button 
              className="close-btn"
              onClick={() => setShowLoginPrompt(false)}
            >
              ✕
            </button>
            
            <div className="prompt-header">
              <RajHomePulseLogo width="60" height="60" />
              <h3>Sign In to Raj HomePulse</h3>
              <p>Continue your journey with Raj HomePulse</p>
            </div>

            <div className="prompt-options">
              <button 
                className="prompt-btn customer-btn"
                onClick={handleJoinAsCustomer}
              >
                <span className="option-icon">👤</span>
                <span>Continue as Customer</span>
              </button>
              
              <button 
                className="prompt-btn technician-btn"
                onClick={handleJoinAsTechnician}
              >
                <span className="option-icon">👷</span>
                <span>Continue as Technician</span>
              </button>
            </div>

            <p className="prompt-footer">
              No sign-up needed. Get started instantly!
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About</h4>
            <p>RAJ HomePulse provides smart home services for modern lives</p>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Electrical Services</li>
              <li>Plumbing Services</li>
              <li>Real-Time Tracking</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>support@raj-homepulse.com</p>
            <p>9493090324</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 RAJ HomePulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;

import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { RajHomePulseLogo } from '../components/Logo';
import ElectricalService from '../components/ElectricalService';
import PlumbingService from '../components/PlumbingService';
import RealTimeTracking from '../components/RealTimeTracking';
import Profile from '../components/Profile';
import ServiceHistory from '../components/ServiceHistory';
import SupportChat from '../components/SupportChat';
import AdminDashboard from '../components/AdminDashboard';
import './Dashboard.css';

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [showProfile, setShowProfile] = useState(false);
  const isCustomer = user?.userType === 'customer';
  const isAdmin = user?.userType === 'admin';

  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-background">
        <RajHomePulseLogo width="500" height="500" />
      </div>

      {/* Profile Modal/Overlay */}
      {showProfile && (
        <div className="profile-overlay" onClick={toggleProfile}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <Profile onClose={() => setShowProfile(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-content">
            <div className="header-left">
              <h1>Welcome, {user?.name}!</h1>
              <p>Raj HomePulse - Real-Time {isCustomer ? 'Service Booking' : isAdmin ? 'Admin Portal' : 'Service Management'} Portal</p>
            </div>
            <div className="header-right">
              <button className="profile-btn" onClick={toggleProfile}>
                <span className="profile-icon">{user?.userType === 'technician' ? '👷' : user?.userType === 'admin' ? '👑' : '👤'}</span>
                <span className="profile-name">{user?.name}</span>
              </button>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {isAdmin ? (
            <AdminDashboard />
          ) : isCustomer ? (
            <>
              <section className="services-section">
                <h2>📋 Book a Service</h2>
                <div className="services-grid">
                  <ElectricalService />
                  <PlumbingService />
                </div>
              </section>

              <section className="tracking-section">
                <h2>📍 Your Active Services</h2>
                <RealTimeTracking />
              </section>

              <section className="history-section">
                <ServiceHistory />
              </section>

              <section className="support-section">
                <SupportChat />
              </section>
            </>
          ) : (
            <>
              <section className="tech-section">
                <h2>👷 Your Service Requests</h2>
                <RealTimeTracking />
              </section>

              <section className="support-section">
                <SupportChat />
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

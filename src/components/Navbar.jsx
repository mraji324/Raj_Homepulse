import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { RajHomePulseLogo } from './Logo';
import './Navbar.css';

function Navbar({ isDarkMode, onToggleTheme, onNavigateHome }) {
  const { user, logout } = useContext(AuthContext);
  const [location, setLocation] = useState('');
  const [search, setSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const handleHomeClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    }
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

  const toggleNotifications = () => {
    setShowNotifications((prev) => !prev);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={handleHomeClick}>
          <RajHomePulseLogo width="50" height="50" />
          <h2>Raj HomePulse</h2>
        </div>

        <div className="navbar-center">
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

        {user && (
          <div className="navbar-menu">
            <button className="icon-btn" onClick={toggleNotifications} aria-label="Notifications">
              🔔
              {user.notifications && user.notifications.filter((n) => !n.read).length > 0 && (
                <span className="badge-dot"></span>
              )}
            </button>

            <button className="icon-btn theme-btn" onClick={onToggleTheme} aria-label="Toggle theme">
              {isDarkMode ? '🌙' : '☀️'}
            </button>

            <div className="user-badge">
              <span className="user-name">Hi, {user.name}</span>
              <span className="user-type">{user.userType}</span>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>

      {showNotifications && user && user.notifications && user.notifications.length > 0 && (
        <div className="notif-dropdown">
          <div className="notif-header">Notifications</div>
          <div className="notif-list">
            {user.notifications.map((notification) => (
              <div key={notification.id} className={`notif-item ${notification.read ? 'read' : ''}`}>
                <p>{notification.message}</p>
                <small>{new Date(notification.timestamp).toLocaleString()}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

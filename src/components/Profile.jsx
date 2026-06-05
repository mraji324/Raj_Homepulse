import { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Profile.css';

function Profile({ onClose }) {
  const { user, updateProfile } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsEditing(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (user && isEditing) {
      setEditData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        pincode: user.pincode || '',
        ...(user.userType === 'technician' && {
          specialization: user.specialization || [],
          experience: user.experience || 0,
          licenseNumber: user.licenseNumber || '',
          availability: user.availability || 'available',
        }),
        ...(user.userType === 'customer' && {
          preferredServices: user.preferredServices || [],
        }),
      });
    }
  }, [user, isEditing]);

  if (!user) return null;

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    setIsEditing(false);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveProfile = () => {
    updateProfile(editData);
    setIsEditing(false);
    setIsOpen(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSpecializationChange = (service, checked) => {
    setEditData(prev => ({
      ...prev,
      specialization: checked
        ? [...(prev.specialization || []), service]
        : (prev.specialization || []).filter(s => s !== service)
    }));
  };

  const handlePreferredServiceChange = (service, checked) => {
    setEditData(prev => ({
      ...prev,
      preferredServices: checked
        ? [...(prev.preferredServices || []), service]
        : (prev.preferredServices || []).filter(s => s !== service)
    }));
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        {onClose && (
          <button className="close-btn" onClick={onClose} title="Close">
            ×
          </button>
        )}
        <div className="profile-avatar">
          <span className="avatar-icon">{user.userType === 'technician' ? '👷' : '👤'}</span>
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{user.name}</h3>
          <p className="profile-role">{user.userType === 'technician' ? 'Service Technician' : 'Customer'}</p>
          <span className="profile-status">
            {user.userType === 'technician' ? (user.availability || 'Available') : 'Active'}
          </span>
        </div>
      </div>

      <div className="profile-menu">
        <div className="menu-section">
          <h4 className="menu-title">Account</h4>
          <div className="menu-items">
            <div className="menu-item">
              <span className="menu-icon">📧</span>
              <span className="menu-text">{user.email}</span>
            </div>
            {user.phone && (
              <div className="menu-item">
                <span className="menu-icon">📱</span>
                <span className="menu-text">{user.phone}</span>
              </div>
            )}
            {user.address && (
              <div className="menu-item">
                <span className="menu-icon">🏠</span>
                <span className="menu-text">{user.address}</span>
              </div>
            )}
          </div>
        </div>

        {user.userType === 'technician' ? (
          <div className="menu-section">
            <h4 className="menu-title">Performance</h4>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{user.servicesCompleted || 0}</div>
                <div className="stat-label">Services</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.rating || 0}</div>
                <div className="stat-label">Rating</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.experience || 0}y</div>
                <div className="stat-label">Experience</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="menu-section">
            <h4 className="menu-title">Activity</h4>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{user.totalRequests || 0}</div>
                <div className="stat-label">Requests</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.membershipStatus || 'Basic'}</div>
                <div className="stat-label">Membership</div>
              </div>
            </div>
          </div>
        )}

        <div className="menu-section">
          <div className="menu-items">
            {!isEditing ? (
              <button className="menu-item-button" onClick={handleEditClick}>
                <span className="menu-icon">✏️</span>
                <span className="menu-text">Edit Profile</span>
                <span className="menu-arrow">›</span>
              </button>
            ) : (
              <div className="edit-actions">
                <button className="save-btn" onClick={handleSaveProfile}>
                  💾 Save Changes
                </button>
                <button className="cancel-btn" onClick={handleCancelEdit}>
                  ❌ Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="profile-edit-form">
            <div className="edit-section">
              <h5>Basic Information</h5>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={editData.name || ''}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={editData.phone || ''}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={editData.address || ''}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={editData.city || ''}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    value={editData.pincode || ''}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {user.userType === 'technician' && (
              <div className="edit-section">
                <h5>Professional Details</h5>
                <div className="form-group">
                  <label>License Number</label>
                  <input
                    type="text"
                    value={editData.licenseNumber || ''}
                    onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Years of Experience</label>
                  <input
                    type="number"
                    value={editData.experience || 0}
                    onChange={(e) => handleInputChange('experience', parseInt(e.target.value) || 0)}
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Specialization</label>
                  <div className="checkbox-group">
                    {['Electrical', 'Plumbing', 'Both'].map(service => (
                      <label key={service} className="checkbox-item">
                        <input
                          type="checkbox"
                          checked={(editData.specialization || []).includes(service)}
                          onChange={(e) => handleSpecializationChange(service, e.target.checked)}
                        />
                        {service}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {user.userType === 'customer' && (
              <div className="edit-section">
                <h5>Preferences</h5>
                <div className="form-group">
                  <label>Preferred Services</label>
                  <div className="checkbox-group">
                    {['Electrical', 'Plumbing', 'Both'].map(service => (
                      <label key={service} className="checkbox-item">
                        <input
                          type="checkbox"
                          checked={(editData.preferredServices || []).includes(service)}
                          onChange={(e) => handlePreferredServiceChange(service, e.target.checked)}
                        />
                        {service}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
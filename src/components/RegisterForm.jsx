import { useMemo } from 'react';
import '../pages/LoginPage.css';

function RegisterForm({ registerData, setRegisterData, onSubmit, error, success, onSwitchMode }) {
  const preferenceOptions = ['Electrical', 'Plumbing', 'Both'];
  const specializationOptions = ['Electrical', 'Plumbing', 'Both'];

  const togglePreferredService = (service) => {
    setRegisterData((prev) => {
      const selected = prev.preferredServices.includes(service);
      return {
        ...prev,
        preferredServices: selected
          ? prev.preferredServices.filter((item) => item !== service)
          : [...prev.preferredServices, service],
      };
    });
  };

  const toggleSpecialization = (service) => {
    setRegisterData((prev) => {
      const selected = prev.specialization.includes(service);
      return {
        ...prev,
        specialization: selected
          ? prev.specialization.filter((item) => item !== service)
          : [...prev.specialization, service],
      };
    });
  };

  const customerFields = useMemo(() => (
    <div className="form-group">
      <label>Preferred Services</label>
      <div className="selection-buttons">
        {preferenceOptions.map((service) => (
          <button
            key={service}
            type="button"
            className={`selection-btn ${registerData.preferredServices.includes(service) ? 'active' : ''}`}
            onClick={() => togglePreferredService(service)}
          >
            {service}
          </button>
        ))}
      </div>
    </div>
  ), [preferenceOptions, registerData.preferredServices]);

  const technicianFields = useMemo(() => (
    <>
      <div className="form-group">
        <label>Specialization</label>
        <div className="selection-buttons">
          {specializationOptions.map((service) => (
            <button
              key={service}
              type="button"
              className={`selection-btn ${registerData.specialization.includes(service) ? 'active' : ''}`}
              onClick={() => toggleSpecialization(service)}
            >
              {service}
            </button>
          ))}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Experience (years)</label>
          <input
            type="number"
            min="0"
            value={registerData.experience}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, experience: Number(e.target.value) }))}
            placeholder="2"
          />
        </div>

        <div className="form-group">
          <label>License Number</label>
          <input
            type="text"
            value={registerData.licenseNumber}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, licenseNumber: e.target.value }))}
            placeholder="AB12345"
          />
        </div>
      </div>
    </>
  ), [specializationOptions, registerData.specialization, registerData.experience, registerData.licenseNumber]);

  const adminFields = useMemo(() => (
    <div className="form-group">
      <label>Admin Access Code</label>
      <input
        type="text"
        value={registerData.accessCode || ''}
        onChange={(e) => setRegisterData((prev) => ({ ...prev, accessCode: e.target.value }))}
        placeholder="Enter admin code"
      />
      <p className="hint-text">For testing only: create admin account with access code.</p>
    </div>
  ), [registerData.accessCode]);

  return (
    <form onSubmit={onSubmit} className="auth-form">
      <div className="form-row">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            value={registerData.name}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Enter your full name"
            required
          />
        </div>

        {registerData.userType !== 'admin' && (
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="text"
              value={registerData.phone}
              onChange={(e) => setRegisterData((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="Enter your phone number"
              required
            />
          </div>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            value={registerData.email}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            value={registerData.password}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="Create a password"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Confirm Password *</label>
          <input
            type="password"
            value={registerData.confirmPassword}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
            placeholder="Confirm password"
            required
          />
        </div>
      </div>

      {registerData.userType !== 'admin' && (
        <>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={registerData.address}
              onChange={(e) => setRegisterData((prev) => ({ ...prev, address: e.target.value }))}
              placeholder="Enter your address"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                value={registerData.city}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, city: e.target.value }))}
                placeholder="City"
              />
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                value={registerData.pincode}
                onChange={(e) => setRegisterData((prev) => ({ ...prev, pincode: e.target.value }))}
                placeholder="Pincode"
              />
            </div>
          </div>
        </>
      )}

      {registerData.userType === 'customer' && customerFields}
      {registerData.userType === 'technician' && technicianFields}
      {registerData.userType === 'admin' && adminFields}

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <button type="submit" className="login-btn">Register</button>

      <div className="form-footer">
        <p>
          Already have an account?{' '}
          <button type="button" className="link-btn" onClick={onSwitchMode}>
            Login here
          </button>
        </p>
      </div>
    </form>
  );
}

export default RegisterForm;

import '../pages/LoginPage.css';

function LoginForm({ loginData, setLoginData, onSubmit, error, onSwitchMode }) {
  const handleChange = (field, value) => {
    setLoginData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="auth-form">
      <div className="form-group">
        <label>Email *</label>
        <input
          type="email"
          value={loginData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="form-group">
        <label>Email *</label>
        <input
          type="email"
          value={loginData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="form-group">
        <label>Password *</label>
        <input
          type="password"
          value={loginData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          placeholder="Enter your password"
          required
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" className="login-btn">Login</button>

      <div className="form-footer">
        <p>
          Don't have an account?{' '}
          <button type="button" className="link-btn" onClick={onSwitchMode}>
            Register here
          </button>
        </p>
      </div>
    </form>
  );
}

export default LoginForm;

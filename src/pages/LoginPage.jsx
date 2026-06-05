import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { RajHomePulseLogo } from '../components/Logo';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import './LoginPage.css';

function LoginPage({ initialUserType = 'customer', onNavigateToHome }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    userType: initialUserType,
  });
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    userType: initialUserType,
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    accessCode: '',
    // Technician specific
    specialization: [],
    experience: 0,
    licenseNumber: '',
    // Customer specific
    preferredServices: [],
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login } = useContext(AuthContext);

  // Update userType when initialUserType changes
  useEffect(() => {
    setLoginData(prev => ({ ...prev, userType: initialUserType }));
    setRegisterData(prev => ({ ...prev, userType: initialUserType }));
  }, [initialUserType]);

  const handleLoginInputChange = (field, value) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegisterInputChange = (field, value) => {
    setRegisterData(prev => ({ ...prev, [field]: value }));
  };

  const handleSpecializationChange = (service, checked) => {
    setRegisterData(prev => ({
      ...prev,
      specialization: checked
        ? [...prev.specialization, service]
        : prev.specialization.filter(s => s !== service)
    }));
  };

  const handlePreferredServiceChange = (service, checked) => {
    setRegisterData(prev => ({
      ...prev,
      preferredServices: checked
        ? [...prev.preferredServices, service]
        : prev.preferredServices.filter(s => s !== service)
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!loginData.email || !loginData.password) {
      setError('Please enter both email and password');
      return;
    }

    // Mock login - check if user exists in localStorage
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = savedUsers.find(u => u.email === loginData.email && u.password === loginData.password);

    if (user) {
      // Login successful
      const userData = { ...user };
      delete userData.password; // Don't store password in context
      login(userData);
      setSuccess('Login successful!');
    } else {
      setError('Invalid email or password. Please register if you don\'t have an account.');
      setIsLoginMode(false); // Switch to registration mode
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!registerData.email || !registerData.password || !registerData.name) {
      setError('Please fill in all required fields');
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const existingUser = savedUsers.find((u) => u.email === registerData.email);

    if (existingUser) {
      setError('User with this email already exists. Please login instead.');
      setIsLoginMode(true);
      return;
    }

    const newUser = {
      id: Date.now(),
      email: registerData.email,
      password: registerData.password,
      userType: registerData.userType,
      name: registerData.name,
      phone: registerData.phone,
      address: registerData.address,
      city: registerData.city,
      pincode: registerData.pincode,
      ...(registerData.userType === 'technician' && {
        specialization: registerData.specialization,
        experience: registerData.experience,
        licenseNumber: registerData.licenseNumber,
        rating: 0,
        servicesCompleted: 0,
        availability: 'available',
      }),
      ...(registerData.userType === 'customer' && {
        preferredServices: registerData.preferredServices,
        totalRequests: 0,
        membershipStatus: 'basic',
      }),
      ...(registerData.userType === 'admin' && {
        adminLevel: 'standard',
        permissions: ['manage_bookings', 'assign_technicians', 'view_reports'],
      }),
      createdAt: new Date().toISOString(),
    };

    savedUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(savedUsers));

    setSuccess('Registration successful! Please login to continue.');
    setIsLoginMode(true);
    setLoginData((prev) => ({
      ...prev,
      email: registerData.email,
      password: '',
      userType: registerData.userType,
    }));
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <RajHomePulseLogo width="400" height="400" />
      </div>

      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <button
              className="back-btn"
              onClick={onNavigateToHome}
              title="Back to Home"
            >
              ← Back
            </button>
            <div className="logo-small">
              <RajHomePulseLogo width="80" height="80" />
            </div>
            <h1>Raj HomePulse</h1>
            <p>Smart Service for Modern Lives</p>
          </div>

          <div className="auth-toggle">
            <button
              className={isLoginMode ? 'active' : ''}
              onClick={() => setIsLoginMode(true)}
            >
              Login
            </button>
            <button
              className={!isLoginMode ? 'active' : ''}
              onClick={() => setIsLoginMode(false)}
            >
              Register
            </button>
          </div>

          <div className="auth-user-type-selector">
            {['customer', 'technician', 'admin'].map((type) => {
              const label = type === 'customer' ? 'Customer' : type === 'technician' ? 'Technician' : 'Admin';
              const selectedType = isLoginMode ? loginData.userType : registerData.userType;
              return (
                <button
                  key={type}
                  type="button"
                  className={`type-btn ${selectedType === type ? 'active' : ''}`}
                  onClick={() => {
                    if (isLoginMode) {
                      setLoginData((prev) => ({ ...prev, userType: type }));
                    } else {
                      setRegisterData((prev) => ({ ...prev, userType: type }));
                    }
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {isLoginMode ? (
            <LoginForm
              loginData={loginData}
              setLoginData={setLoginData}
              onSubmit={handleLogin}
              error={error}
              onSwitchMode={() => {
                setIsLoginMode(false);
                setError('');
                setSuccess('');
              }}
            />
          ) : (
            <RegisterForm
              registerData={registerData}
              setRegisterData={setRegisterData}
              onSubmit={handleRegister}
              error={error}
              success={success}
              onSwitchMode={() => {
                setIsLoginMode(true);
                setError('');
                setSuccess('');
              }}
            />
          )}

          <div className="login-footer">
            <p><strong>Demo Credentials:</strong></p>
            <p><strong>Email:</strong> demo@example.com</p>
            <p><strong>Password:</strong> demo123</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

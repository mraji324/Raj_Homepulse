import { useContext, useState, useEffect } from 'react'
import { AuthContext, AuthProvider } from './context/AuthContext'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import './App.css'

function AppContent() {
  const { isAuthenticated } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'login'
  const [loginUserType, setLoginUserType] = useState('customer');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('raj-homepulse-theme');
    setDarkMode(savedTheme === 'dark');
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('raj-homepulse-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const navigateToLogin = (userType) => {
    setLoginUserType(userType);
    setCurrentPage('login');
  };

  const navigateToHome = () => {
    setCurrentPage('home');
  };

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  if (isAuthenticated) {
    return (
      <>
        <Navbar isDarkMode={darkMode} onToggleTheme={toggleTheme} onNavigateHome={navigateToHome} />
        <main className={`app-main ${darkMode ? 'dark' : ''}`}>
          <Dashboard />
        </main>
      </>
    );
  }

  return (
    <main className={`app-main ${darkMode ? 'dark' : ''}`}>
      {currentPage === 'home' && <HomePage onNavigateToLogin={navigateToLogin} />}
      {currentPage === 'login' && (
        <LoginPage
          initialUserType={loginUserType}
          onNavigateToHome={navigateToHome}
        />
      )}
    </main>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App

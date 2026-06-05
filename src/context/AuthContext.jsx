import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const syncRegisteredUser = (updatedUser) => {
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const updatedUsers = savedUsers.map((savedUser) => {
      if (savedUser.id === updatedUser.id) {
        return { ...savedUser, ...updatedUser };
      }
      return savedUser;
    });
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
  };

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (userData) => {
    const fullUserData = {
      id: userData.id || Date.now(),
      email: userData.email,
      userType: userData.userType,
      name: userData.name || userData.email.split('@')[0],
      phone: userData.phone || '',
      address: userData.address || '',
      city: userData.city || '',
      pincode: userData.pincode || '',
      bookings: userData.bookings || [],
      notifications: userData.notifications || [],
      // Technician specific fields
      ...(userData.userType === 'technician' && {
        specialization: userData.specialization || [],
        experience: userData.experience || 0,
        rating: userData.rating || 0,
        servicesCompleted: userData.servicesCompleted || 0,
        licenseNumber: userData.licenseNumber || '',
        availability: userData.availability || 'available',
      }),
      // Customer specific fields
      ...(userData.userType === 'customer' && {
        preferredServices: userData.preferredServices || [],
        totalRequests: userData.totalRequests || 0,
        membershipStatus: userData.membershipStatus || 'basic',
      }),
      // Admin specific fields
      ...(userData.userType === 'admin' && {
        adminLevel: userData.adminLevel || 'standard',
        permissions: userData.permissions || ['manage_bookings', 'assign_technicians', 'view_reports'],
      }),
      createdAt: userData.createdAt || new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    setUser(fullUserData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(fullUserData));
    syncRegisteredUser(fullUserData);
  };

  const updateProfile = (updatedData) => {
    if (!user) return;

    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    syncRegisteredUser(updatedUser);
  };

  const addBooking = (booking) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      bookings: [...(user.bookings || []), booking],
      totalRequests: (user.totalRequests || 0) + 1,
    };

    if (user.userType === 'technician') {
      updatedUser.servicesCompleted = (user.servicesCompleted || 0) + (booking.status === 'completed' ? 1 : 0);
    }

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    syncRegisteredUser(updatedUser);
  };

  const addNotification = (message) => {
    if (!user) return;

    const timestamp = new Date().toISOString();
    const notification = {
      id: Date.now(),
      message,
      timestamp,
      read: false,
    };

    const updatedUser = {
      ...user,
      notifications: [notification, ...(user.notifications || [])],
    };

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    syncRegisteredUser(updatedUser);
  };

  const markNotificationRead = (notificationId) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      notifications: (user.notifications || []).map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification
      ),
    };

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    syncRegisteredUser(updatedUser);
  };

  const rateBooking = (bookingId, rating) => {
    if (!user) return;

    const updatedBookings = (user.bookings || []).map((booking) =>
      booking.id === bookingId ? { ...booking, rating } : booking
    );

    const updatedUser = {
      ...user,
      bookings: updatedBookings,
    };

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    syncRegisteredUser(updatedUser);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      updateProfile,
      addBooking,
      addNotification,
      markNotificationRead,
      rateBooking,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

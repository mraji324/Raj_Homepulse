# 🏠 HomPulse - Real-Time Electrical & Plumbing Services

A modern, full-featured web application for booking and managing real-time electrical and plumbing services. Built with React and Vite.

## 📋 Project Structure

```
src/
├── components/
│   ├── ElectricalService.jsx     # Electrical service booking component
│   ├── PlumbingService.jsx        # Plumbing service booking component
│   ├── RealTimeTracking.jsx       # Real-time service tracking component
│   ├── Navbar.jsx                 # Navigation bar component
│   ├── ServiceCard.css            # Service card styling
│   ├── RealTimeTracking.css       # Tracking component styling
│   └── Navbar.css                 # Navbar styling
├── pages/
│   ├── LoginPage.jsx              # User login page
│   ├── LoginPage.css              # Login page styling
│   ├── Dashboard.jsx              # Main dashboard after login
│   └── Dashboard.css              # Dashboard styling
├── context/
│   └── AuthContext.jsx            # Authentication context provider
├── App.jsx                        # Main App component
├── App.css                        # App styling
├── main.jsx                       # Entry point
└── index.css                      # Global styles
```

## 🚀 Features

### 🔐 Authentication
- **Login System**: User authentication with two user types
  - **Customer**: Can book services and track technicians
  - **Technician**: Can view assigned service requests
- **Session Management**: Persistent login with localStorage

### ⚡ Electrical Services
- Multiple electrical service options:
  - Wiring Installation
  - Switch/Outlet Replacement
  - Circuit Breaker Issues
  - Power Outage
  - Lighting Problems
  - Electrical Safety Inspection
- Easy booking form with service details
- Address and time preference selection

### 🔧 Plumbing Services
- Multiple plumbing service options:
  - Pipe Leakage
  - Drain Cleaning
  - Tap/Faucet Repair
  - Toilet Installation
  - Water Heater Issues
  - Plumbing Inspection
- Comprehensive booking interface
- Flexible scheduling options

### 📍 Real-Time Service Tracking
- Live technician location tracking
- Service status updates:
  - Pending
  - Assigned
  - In Progress
  - Completed
- Progress bar visualization
- ETA information
- Technician assignment details

## 💻 Component Details

### LoginPage.jsx
User authentication interface supporting both customers and technicians.

**Features:**
- Email and password input
- User type selection (Customer/Technician)
- Form validation
- Demo credentials display

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `demo123`

### Dashboard.jsx
Main page displayed after successful login with different layouts for customers and technicians.

**Customer View:**
- Service booking cards for Electrical and Plumbing
- Real-time tracking of active requests

**Technician View:**
- List of assigned service requests
- Real-time request management

### ElectricalService.jsx & PlumbingService.jsx
Service booking components with modal-style forms.

**Features:**
- Service type selection
- Address input
- Description/details textarea
- Time preference selector
- Submit/Cancel actions

### RealTimeTracking.jsx
Real-time service tracking component.

**Features:**
- Service request status display
- Technician information
- Progress tracking
- ETA information
- Live tracking button for in-progress services

### Navbar.jsx
Navigation component displayed when user is authenticated.

**Features:**
- App branding (HomPulse)
- User name and type display
- Logout button

## 🎨 Styling

All components include responsive design with:
- Gradient backgrounds
- Modern color scheme (Purple & Teal)
- Smooth transitions and hover effects
- Mobile-friendly layouts
- CSS files for each component

## 🔧 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 📱 User Flow

### Customer Flow
1. **Login** → Authenticate as Customer
2. **Dashboard** → View available services
3. **Book Service** → Select service type (Electrical/Plumbing)
4. **Fill Details** → Enter service details and address
5. **Track Service** → Real-time technician tracking

### Technician Flow
1. **Login** → Authenticate as Technician
2. **Dashboard** → View assigned service requests
3. **Track Status** → Monitor assigned tasks
4. **Update Progress** → Real-time progress updates

## 🎯 Key Technologies

- **React 19.2.5**: UI framework
- **Vite 8.0.10**: Build tool and dev server
- **React Router (Optional)**: For advanced routing
- **CSS3**: Styling and animations

## 🌟 Authentication Context

The `AuthContext` provides:
- User information (name, email, userType)
- Authentication state
- Login/Logout functions
- LocalStorage persistence

## 📝 Usage Examples

### Accessing Authentication
```jsx
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  
  return (
    <>
      {isAuthenticated && <p>Hello, {user.name}!</p>}
    </>
  );
}
```

## 🔜 Future Enhancements

- [ ] Google Maps integration for location tracking
- [ ] Real WebSocket integration for live updates
- [ ] Payment gateway integration
- [ ] Service history and ratings
- [ ] Technician availability calendar
- [ ] Notification system (email/SMS)
- [ ] Advanced filtering and search
- [ ] Multi-language support

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

**Built with ❤️ using React & Vite**

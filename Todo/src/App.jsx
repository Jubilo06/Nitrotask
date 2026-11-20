import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Styling
import './Components/App.css';

// Components
import Navbar from './Components/NavBar';
import Footer from './Components/Footer';
import WelcomePage from './Components/WelcomePage';
import Register from './Components/Register';
import Login from './Components/Login';
import ProfilePage from './Components/ProfilePage';
import TodosPage from './Components/TodosPage';
import TodoEdit from './Components/TodoEdit';

function App() {
  const location = useLocation();

  // 1. Initialize AOS animation engine
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  // 2. Refresh animations and scroll to top whenever the route changes
  useEffect(() => {
    AOS.refresh();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <Box
      className="App"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',        // Ensures the footer stays at the bottom even on short pages
        bgcolor: '#05070d',         // Matches NitroTask dark theme
        color: '#f8fafc',
        overflowX: 'hidden',
        position: 'relative'
      }}
    >
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Page Content - Expands to push Footer down */}
      <Box
        component="main"
        sx={{
          flex: '1 0 auto',         // Fills all remaining vertical space
          width: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/todos" element={<TodosPage />} />
          <Route path="/profile/edit" element={<TodoEdit />} />
        </Routes>
      </Box>

      {/* Global Footer */}
      <Footer />
    </Box>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Login from './pages/Login';

function App() {
  const [theme, setTheme] = useState('dark');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('trackmate_auth') === 'true';
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('trackmate_theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('trackmate_theme', newTheme);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('trackmate_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('trackmate_auth');
  };

  return (
    <Router>
      <div className="app-container">
        {isAuthenticated ? (
          <>
            <Navbar theme={theme} toggleTheme={toggleTheme} onLogout={handleLogout} />
            <div style={{ display: 'flex', marginTop: '64px', minHeight: 'calc(100vh - 64px)' }}>
              <Sidebar />
              <main style={{
                marginLeft: '260px',
                flex: 1,
                padding: '2.5rem',
                backgroundColor: 'transparent',
                transition: 'all 0.3s ease'
              }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          </>
        ) : (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;

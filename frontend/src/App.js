import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Login from './pages/Login';
import axios from 'axios';
import Register from './pages/Register';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Search from './pages/Search';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`; 
    setToken(null);
  };

  return (
    <Router>
      {token && <Header onLogout={handleLogout} />}
      
      <div className={`app-content ${token ? '' : 'no-header'}`}>
        <Routes>
          <Route
            path="/login"
            element={
              !token ? <Login /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/register"
            element={
              !token ? <Register /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/"
            element={
              token ? <Home /> : <Navigate to="/login" replace />
            }
          />
          <Route 
            path="/search" 
            element={
            token ? <Search /> : <Navigate to="/login" replace />
          } 
            />
          <Route
            path="/profile/:username"
            element={
              token ? <Profile /> : <Navigate to="/login" replace />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
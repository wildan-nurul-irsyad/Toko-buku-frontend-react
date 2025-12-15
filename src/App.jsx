// src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Categories from './components/Categories';
import Books from './components/Books';
import { logout } from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
    }
  };

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
        {/* Navigation Bar */}
        {isAuthenticated && (
          <nav style={{ 
            backgroundColor: '#1976d2', 
            padding: '15px 20px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ 
              maxWidth: '1200px', 
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <h1 style={{ 
                  margin: 0, 
                  color: 'white', 
                  fontSize: '24px',
                  fontWeight: 'bold'
                }}>
                  Bookstore Management
                </h1>
                <Link 
                  to="/categories" 
                  style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transition: 'background-color 0.3s'
                  }}
                >
                  Categories
                </Link>
                <Link 
                  to="/books" 
                  style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transition: 'background-color 0.3s'
                  }}
                >
                  Books
                </Link>
              </div>
              <button 
                onClick={handleLogout}
                style={{ 
                  padding: '8px 20px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                Logout
              </button>
            </div>
          </nav>
        )}

        {/* Routes */}
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
              <Navigate to="/categories" /> : 
              <Login setIsAuthenticated={setIsAuthenticated} />
            } 
          />
          <Route 
            path="/register" 
            element={
              isAuthenticated ? 
              <Navigate to="/categories" /> : 
              <Register />
            } 
          />
          <Route 
            path="/categories" 
            element={
              isAuthenticated ? 
              <Categories /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/books" 
            element={
              isAuthenticated ? 
              <Books /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={isAuthenticated ? "/categories" : "/login"} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
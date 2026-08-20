import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getUserFromStorage = () => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) return null;
    try {
      return JSON.parse(savedUser);
    } catch (e) {
      return { name: savedUser };
    }
  };

  const [user, setUser] = useState(getUserFromStorage);

  useEffect(() => {
    const handleUserChange = () => {
      setUser(getUserFromStorage());
    };

    window.addEventListener('storage', handleUserChange);
    window.addEventListener('userStateChange', handleUserChange);

    return () => {
      window.removeEventListener('storage', handleUserChange);
      window.removeEventListener('userStateChange', handleUserChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setShowDropdown(false);
    setMobileMenuOpen(false);
    window.dispatchEvent(new Event('userStateChange'));
    navigate('/');
  };

  return (
    <nav style={{
      width: '100%',
      background: '#0d0d12',
      borderBottom: '1px solid #1c1c28',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxSizing: 'border-box'
    }}>
      <style>{`
        .nav-item {
          color: #a1a1aa;
          text-decoration: none;
          font-size: 16px;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .nav-item:hover { color: #8b5cf6; }
        .auth-btn-login {
          background: transparent;
          color: #fff;
          border: 1px solid #8b5cf6;
          padding: 8px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
        }
        .auth-btn-register {
          background: #8b5cf6;
          color: #fff;
          border: none;
          padding: 9px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
        }
        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
        }

        /* Mobile Responsive Styles */
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '18px 30px'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            background: '#8b5cf6',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px'
          }}>🎬</div>
          <span style={{ fontSize: '24px', fontWeight: '900', color: '#ffffff' }}>
            Movie<span style={{ color: '#8b5cf6' }}>_Info</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="nav-links-desktop" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/movies" className="nav-item">Movies</Link>
          <Link to="/series" className="nav-item">Series</Link>
          <Link to="/music" className="nav-item">Music</Link>
          <Link to="/watchlist" className="nav-item">Watchlist</Link>
        </div>

        {/* Right Section: Auth & Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                style={{
                  background: '#161622',
                  border: '1px solid #2a2a3c',
                  color: '#fff',
                  padding: '6px 14px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span style={{ fontSize: '14px', fontWeight: '600' }}>{user.name || 'User'}</span>
              </button>

              {showDropdown && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '48px',
                  background: '#161622',
                  border: '1px solid #2a2a3c',
                  borderRadius: '12px',
                  width: '180px',
                  padding: '8px 0',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                }}>
                  <button onClick={() => { setShowDropdown(false); navigate('/watchlist'); }} style={{ width: '100%', padding: '10px 16px', background: 'none', border: 'none', color: '#ccc', textAlign: 'left', cursor: 'pointer' }}>
                    ❤️ My Watchlist
                  </button>
                  <button onClick={handleLogout} style={{ width: '100%', padding: '10px 16px', background: 'none', border: 'none', color: '#ff4d4d', textAlign: 'left', cursor: 'pointer', borderTop: '1px solid #242436' }}>
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-links-desktop" style={{ display: 'flex', gap: '10px' }}>
              <button className="auth-btn-login" onClick={() => navigate('/login')}>Log In</button>
              <button className="auth-btn-register" onClick={() => navigate('/register')}>Register</button>
            </div>
          )}

          {/* Hamburger Menu Icon for Mobile */}
          <button className="hamburger-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          background: '#121218',
          borderTop: '1px solid #1c1c28',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>
          <Link to="/" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/movies" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Movies</Link>
          <Link to="/series" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Series</Link>
          <Link to="/music" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Music</Link>
          <Link to="/watchlist" className="nav-item" onClick={() => setMobileMenuOpen(false)}>Watchlist</Link>
          
          {!user && (
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button className="auth-btn-login" onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}>Log In</button>
              <button className="auth-btn-register" onClick={() => { setMobileMenuOpen(false); navigate('/register'); }}>Register</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}


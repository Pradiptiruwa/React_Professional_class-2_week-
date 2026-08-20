import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [password, setPassword] = useState('');

  const handleStart = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  const handlePasswordLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  const selectGoogleAccount = () => {
    navigate('/home');
  };

  return (
    <div style={{ background: '#141414', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif', position: 'relative' }}>
      {/* Top Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => navigate('/home')}>
          <span style={{ fontSize: '28px' }}>🎬</span>
          <h1 style={{ color: '#8b5cf6', fontSize: '26px', margin: 0, fontWeight: '800', letterSpacing: '0.5px' }}>
            MOVIE<span style={{ color: '#fff' }}>_EXPLORER</span>
          </h1>
        </div>

        <button
          onClick={() => setShowLoginModal(true)}
          style={{
            backgroundColor: '#8b5cf6',
            color: '#fff',
            border: 'none',
            padding: '10px 22px',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
          }}
        >
          Sign In
        </button>
      </nav>

      {/* Hero Banner Section */}
      <div style={{ textAlign: 'center', padding: '100px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
          Unlimited movies, TV series, and more
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '28px', color: '#ccc' }}>
          Discover Indian blockbusters and top South Indian cinema today.
        </p>

        <form onSubmit={handleStart} style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: '16px',
              width: '320px',
              borderRadius: '6px',
              border: '1px solid #333',
              background: 'rgba(0,0,0,0.7)',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none'
            }}
            required
          />
          <button
            type="submit"
            style={{
              backgroundColor: '#8b5cf6',
              color: '#fff',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '6px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
            }}
          >
            Get Started &gt;
          </button>
        </form>
      </div>

      {/* Main Sign In Modal */}
      {showLoginModal && !showGooglePicker && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: '#181824',
            padding: '40px',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '380px',
            border: '1px solid #2a2a3d',
            position: 'relative',
            boxShadow: '0 20px 40px rgba(0,0,0,0.8)'
          }}>
            <button
              onClick={() => setShowLoginModal(false)}
              style={{ position: 'absolute', top: '16px', right: '20px', background: 'none', border: 'none', color: '#aaa', fontSize: '22px', cursor: 'pointer' }}
            >
              ✕
            </button>

            <h2 style={{ margin: '0 0 24px', fontSize: '24px', fontWeight: '700' }}>Sign In</h2>

            <button
              onClick={() => setShowGooglePicker(true)}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#fff',
                color: '#000',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontSize: '14px',
                marginBottom: '20px'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Continue with Google
            </button>

            <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0', color: '#666', fontSize: '12px' }}>
              <div style={{ flex: 1, height: '1px', background: '#333' }}></div>
              <span style={{ padding: '0 10px' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: '#333' }}></div>
            </div>

            <form onSubmit={handlePasswordLogin}>
              <div style={{ marginBottom: '14px' }}>
                <input
                  type="email"
                  placeholder="Email or phone number"
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#0d0d12', color: '#fff', boxSizing: 'border-box' }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', background: '#0d0d12', color: '#fff', boxSizing: 'border-box' }}
                  required
                />
              </div>

              <button
                type="submit"
                style={{ width: '100%', padding: '12px', backgroundColor: '#8b5cf6', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}
              >
                Sign In with Password
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Google Account Selector Screen Overlay */}
      {showGooglePicker && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: '#0e0e11',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000
        }}>
          <div style={{
            background: '#1f1f1f',
            borderRadius: '24px',
            padding: '40px',
            width: '100%',
            maxWidth: '520px',
            boxSizing: 'border-box',
            border: '1px solid #333',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span style={{ fontSize: '16px', fontWeight: '500', color: '#e3e3e3' }}>Sign in with Google</span>
            </div>

            <h1 style={{ fontSize: '32px', fontWeight: '400', margin: '0 0 12px 0', color: '#e3e3e3' }}>Choose an account</h1>
            <p style={{ margin: '0 0 32px 0', color: '#c4c7c5', fontSize: '15px' }}>
              to continue to <span style={{ color: '#a8c7fa', fontWeight: '500' }}>Movie Explorer</span>
            </p>

            <div style={{ borderTop: '1px solid #3c4043', borderBottom: '1px solid #3c4043' }}>
              {/* Account Item 1 */}
              <div
                onClick={selectGoogleAccount}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px 0',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: '#00796b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '18px',
                  color: '#fff'
                }}>
                  P
                </div>
                <div>
                  <div style={{ fontWeight: '500', fontSize: '15px', color: '#e3e3e3' }}>Pradip Tiruwa</div>
                  <div style={{ fontSize: '13px', color: '#8e918f' }}>pts1s.er@gmail.com</div>
                </div>
              </div>

              {/* Use Another Account */}
              <div
                onClick={selectGoogleAccount}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px 0',
                  borderTop: '1px solid #3c4043',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid #8e918f',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#e3e3e3'
                }}>
                  👤
                </div>
                <div style={{ fontWeight: '500', fontSize: '15px', color: '#e3e3e3' }}>
                  Use another account
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowGooglePicker(false)}
              style={{
                marginTop: '24px',
                background: 'transparent',
                border: 'none',
                color: '#a8c7fa',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              ← Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
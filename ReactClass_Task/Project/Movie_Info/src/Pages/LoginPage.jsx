import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple dummy login to store user in localStorage
    const userData = { name: email.split('@')[0] || 'User', email };
    localStorage.setItem('user', JSON.stringify(userData));
    window.dispatchEvent(new Event('userStateChange'));
    navigate('/');
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      background: '#0d0d12',
      color: '#fff'
    }}>
      <form onSubmit={handleLogin} style={{
        background: '#161622',
        padding: '40px',
        borderRadius: '16px',
        border: '1px solid #2a2a3c',
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Log In to Movie_Info</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '14px', color: '#a1a1aa' }}>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '12px', borderRadius: '8px', background: '#0d0d12', border: '1px solid #2a2a3c', color: '#fff' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '14px', color: '#a1a1aa' }}>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ padding: '12px', borderRadius: '8px', background: '#0d0d12', border: '1px solid #2a2a3c', color: '#fff' }}
          />
        </div>

        <button type="submit" style={{
          background: '#8b5cf6',
          color: '#fff',
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginTop: '10px'
        }}>
          Log In
        </button>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#a1a1aa' }}>
          Don't have an account? <Link to="/register" style={{ color: '#8b5cf6', textDecoration: 'none' }}>Register</Link>
        </p>
      </form>
    </div>
  );
}
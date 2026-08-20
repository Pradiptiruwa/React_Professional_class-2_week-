import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function RegistrationPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // Check if user already exists
    if (existingUsers.some((u) => u.email === email)) {
      setErrorMessage('User with this email already exists.');
      return;
    }

    const newUser = { name, email, password };
    existingUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

    // Navigate to login after registration
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <form
        onSubmit={handleRegister}
        style={{
          background: '#18181c',
          padding: '30px',
          borderRadius: '8px',
          width: '320px',
          color: '#fff',
        }}
      >
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Create Account</h2>

        {errorMessage && (
          <div style={{ background: '#e5091422', border: '1px solid #e50914', color: '#ff6b6b', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '13px' }}>
            {errorMessage}
          </div>
        )}

        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: 'none', background: '#333', color: '#fff', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: 'none', background: '#333', color: '#fff', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: 'none', background: '#333', color: '#fff', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{ width: '100%', padding: '10px', background: '#7b2cbf', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Register
        </button>

        <p style={{ color: '#aaa', fontSize: '13px', textAlign: 'center', marginTop: '15px' }}>
          Already have an account? <Link to="/login" style={{ color: '#7b2cbf' }}>Sign In</Link>
        </p>
      </form>
    </div>
  );
}
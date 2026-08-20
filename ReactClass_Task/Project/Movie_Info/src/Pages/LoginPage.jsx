import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    // Redirects directly to Home (which loads Navbar with Movies, Series, Music, Watchlist)
    navigate('/home');
  };

  return (
    <div style={{ background: '#141414', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px' }}>
        <h1 style={{ color: '#E50914', fontSize: '32px', margin: 0, fontWeight: 'bold' }}>NETFLIX</h1>
        <button
          onClick={() => navigate('/home')}
          style={{
            backgroundColor: '#E50914',
            color: '#fff',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Sign In
        </button>
      </nav>

      <div style={{ textAlign: 'center', padding: '80px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>
          Bollywood Movies, Series, and Watchlists
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '24px' }}>
          Endless entertainment starting at USD 2.99.
        </p>

        <form onSubmit={handleJoin} style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: '16px',
              width: '320px',
              borderRadius: '4px',
              border: '1px solid #555',
              background: 'rgba(0,0,0,0.6)',
              color: '#fff',
              fontSize: '1rem',
            }}
            required
          />
          <button
            type="submit"
            style={{
              backgroundColor: '#E50914',
              color: '#fff',
              border: 'none',
              padding: '16px 30px',
              borderRadius: '4px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Join Now &gt;
          </button>
        </form>
      </div>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: '#08080c',
      borderTop: '1px solid #1c1c28',
      color: '#a1a1aa',
      padding: '40px 30px 20px 30px',
      marginTop: '60px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '30px',
        marginBottom: '30px'
      }}>
        {/* Brand Info */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <div style={{ background: '#8b5cf6', width: '30px', height: '30px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🎬</div>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#fff' }}>Movie<span style={{ color: '#8b5cf6' }}>_Info</span></span>
          </div>
          <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#71717a' }}>
            Your ultimate destination for movies, web series, and personal watchlists.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '15px', fontSize: '15px' }}>Quick Navigation</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
            <Link to="/" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Home</Link>
            <Link to="/movies" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Movies</Link>
            <Link to="/series" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Web Series</Link>
            <Link to="/watchlist" style={{ color: '#a1a1aa', textDecoration: 'none' }}>My Watchlist</Link>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '15px', fontSize: '15px' }}>Categories</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: '#71717a' }}>
            <span>Action & Adventure</span>
            <span>Comedy & Drama</span>
            <span>Sci-Fi & Thriller</span>
            <span>Trending Hits</span>
          </div>
        </div>
      </div>

      {/* Bottom copyright notice */}
      <div style={{
        borderTop: '1px solid #1f1f2e',
        paddingTop: '20px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#52525b'
      }}>
        © {new Date().getFullYear()} Movie_Info. Built for Web Development Project. All Rights Reserved.
      </div>
    </footer>
  );
}
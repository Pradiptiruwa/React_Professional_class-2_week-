import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export default function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // 1. Page load huda yo movie pahile dekhi watchlist ma chha ki chhaina check garne
  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    const exists = watchlist.some((item) => item.id === movie.id);
    setIsFavorite(exists);
  }, [movie.id]);

  // 2. Click garda Watchlist ma add wa remove garne Function
  const handleFavoriteToggle = () => {
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];

    if (isFavorite) {
      // Yadi pahile dekhi nai chha bhane Remove garne
      watchlist = watchlist.filter((item) => item.id !== movie.id);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      setIsFavorite(false);

      // Removed Toast Notification
      toast.info(`"${movie.title}" watchlist bata hatayo! 🗑️`, {
        style: { background: '#161622', color: '#fff', border: '1px solid #ef4444' }
      });
    } else {
      // Watchlist ma chhaina bhane Add garne
      watchlist.push(movie);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      setIsFavorite(true);

      // Added Toast Notification
      toast.success(`"${movie.title}" Watchlist ma add bhayo! ❤️`, {
        style: { background: '#161622', color: '#fff', border: '1px solid #8b5cf6' }
      });
    }
  };

  return (
    <div style={{
      background: '#161622',
      borderRadius: '12px',
      padding: '15px',
      color: '#fff',
      border: '1px solid #242436'
    }}>
      <img 
        src={movie.poster_path ? `https://image.tmdb.org/t5/p/w500${movie.poster_path}` : 'https://via.placeholder.com/300x450'} 
        alt={movie.title} 
        style={{ width: '100%', borderRadius: '8px', marginBottom: '12px' }}
      />
      
      <h3 style={{ fontSize: '16px', marginBottom: '10px' }}>{movie.title}</h3>

      {/* Dynamic Favorite / Watchlist Button */}
      <button 
        onClick={handleFavoriteToggle}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          // State anusar Background Color change garne
          background: isFavorite ? '#22c55e' : '#8b5cf6',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}
      >
        {/* State anusar Text ra Icon Change garne */}
        {isFavorite ? '✓ Added to Watchlist' : '❤️ Add to Watchlist'}
      </button>
    </div>
  );
}
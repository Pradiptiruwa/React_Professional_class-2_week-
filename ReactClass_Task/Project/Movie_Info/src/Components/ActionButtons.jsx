// src/components/ActionButtons.jsx
import React, { useState, useEffect } from 'react';

export default function ActionButtons({ media }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);

  // Storage Keys based on media type
  const isMovie = Boolean(media.title);
  const favKey = isMovie ? 'favorite_movies' : 'favorite_series';
  const watchKey = isMovie ? 'watchlist_movies' : 'watchlist_series';

  useEffect(() => {
    if (!media || !media.id) return;

    const savedFavs = JSON.parse(localStorage.getItem(favKey) || '[]');
    const savedWatch = JSON.parse(localStorage.getItem(watchKey) || '[]');

    setIsFavorite(savedFavs.some((item) => (typeof item === 'object' ? item.id === media.id : item === media.id)));
    setInWatchlist(savedWatch.some((item) => (typeof item === 'object' ? item.id === media.id : item === media.id)));
  }, [media, favKey, watchKey]);

  const toggleFavorite = () => {
    const saved = JSON.parse(localStorage.getItem(favKey) || '[]');
    let updated;

    if (isFavorite) {
      updated = saved.filter((item) => (typeof item === 'object' ? item.id !== media.id : item !== media.id));
    } else {
      updated = [...saved, media];
    }

    localStorage.setItem(favKey, JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  const toggleWatchlist = () => {
    const saved = JSON.parse(localStorage.getItem(watchKey) || '[]');
    let updated;

    if (inWatchlist) {
      updated = saved.filter((item) => (typeof item === 'object' ? item.id !== media.id : item !== media.id));
    } else {
      updated = [...saved, media];
    }

    localStorage.setItem(watchKey, JSON.stringify(updated));
    setInWatchlist(!inWatchlist);
  };

  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      {/* Favorite Button */}
      <button
        onClick={toggleFavorite}
        title={isFavorite ? 'Remove from Favorites' : 'Mark as Favorite'}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: 'none',
          background: isFavorite ? '#ef4444' : '#032541',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        ❤️
      </button>

      {/* Watchlist Button */}
      <button
        onClick={toggleWatchlist}
        title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: 'none',
          background: inWatchlist ? '#8b5cf6' : '#032541',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        🔖
      </button>
    </div>
  );
}
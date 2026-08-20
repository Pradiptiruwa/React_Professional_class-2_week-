import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SeriesPage() {
  const navigate = useNavigate();
  const [seriesList, setSeriesList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [favoriteSeries, setFavoriteSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // 1. Safe LocalStorage Read
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('favorite_series') || '[]');
      setFavoriteSeries(Array.isArray(saved) ? saved : []);
    } catch (e) {
      setFavoriteSeries([]);
    }
  }, []);

  // 2. Fetch Series Data
  useEffect(() => {
    const fetchSeries = async () => {
      setLoading(true);

      if (!API_KEY) {
        console.error("VITE_TMDB_API_KEY is undefined");
        setLoading(false);
        return;
      }

      const query = searchTerm.trim();
      const url = query
        ? `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        : `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        setSeriesList(data.results || []);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchSeries, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, API_KEY]);

  // Toggle Favorite
  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    const updated = favoriteSeries.includes(id)
      ? favoriteSeries.filter((favId) => favId !== id)
      : [...favoriteSeries, id];

    setFavoriteSeries(updated);
    localStorage.setItem('favorite_series', JSON.stringify(updated));
  };

  return (
    <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '30px 40px', fontFamily: 'sans-serif' }}>
      
      {/* Header & Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '15px' }}>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>📺 Explore TV Series</h1>
        
        <input
          type="text"
          placeholder="🔍 Search series..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            background: '#1a1a22',
            border: '1px solid #2a2a35',
            padding: '10px 18px',
            borderRadius: '25px',
            color: '#fff',
            width: '260px',
            outline: 'none',
            fontSize: '14px',
          }}
        />
      </div>

      {/* Loading state */}
      {loading ? (
        <p style={{ color: '#aaa' }}>Loading series list...</p>
      ) : seriesList.length === 0 ? (
        <p style={{ color: '#aaa' }}>Kunai pani series bhetiyena.</p>
      ) : (
        /* Grid */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
          {seriesList.map((item) => {
            const isFav = favoriteSeries.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => navigate(`/series/${item.id}`)}
                style={{
                  background: '#16161e',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid #22222e',
                  position: 'relative',
                }}
              >
                <img
                  src={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : 'https://via.placeholder.com/200x300?text=No+Poster'
                  }
                  alt={item.name || 'Series'}
                  style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                />

                <button
                  onClick={(e) => toggleFavorite(e, item.id)}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(0,0,0,0.6)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isFav ? '❤️' : '🤍'}
                </button>

                <div style={{ padding: '12px' }}>
                  <h4 style={{ margin: '0 0 6px', fontSize: '14px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name || 'Untitled'}
                  </h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#aaa' }}>
                    <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {item.vote_average ? item.vote_average.toFixed(1) : 'N/A'}</span>
                    <span>{item.first_air_date ? item.first_air_date.substring(0, 4) : 'N/A'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
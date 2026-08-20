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
      
      {/* Zee5 Scale Pop Animation Styling */}
      <style>{`
        /* Card Outer Wrapper */
        .series-card-container {
          position: relative;
          z-index: 1;
        }

        /* Scale & Elevation Card Styling */
        .series-card-wrapper {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          background: #16161e;
          border: 1px solid #22222e;
          cursor: pointer;
          transform-origin: center center;
          transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1),
                      box-shadow 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        /* Scale Card on Hover */
        .series-card-container:hover .series-card-wrapper {
          transform: scale(1.18);
          z-index: 100;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.85);
          border-color: #3b3b52;
        }

        .series-card-container:hover {
          z-index: 100;
        }

        /* Dropdown Detail Box Reveal */
        .series-hover-details {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          background: #181824;
          transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
          padding: 0 12px;
        }

        .series-card-container:hover .series-hover-details {
          max-height: 120px;
          opacity: 1;
          padding: 10px 12px 14px 12px;
        }
      `}</style>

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

      {/* Loading & Grid */}
      {loading ? (
        <p style={{ color: '#aaa' }}>Loading series list...</p>
      ) : seriesList.length === 0 ? (
        <p style={{ color: '#aaa' }}>Kunai pani series bhetiyena.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '28px' }}>
          {seriesList.map((item) => {
            const isFav = favoriteSeries.includes(item.id);
            return (
              <div key={item.id} className="series-card-container">
                <div
                  className="series-card-wrapper"
                  onClick={() => navigate(`/series/${item.id}`)}
                >
                  {/* Poster Area */}
                  <div style={{ position: 'relative' }}>
                    <img
                      src={
                        item.poster_path
                          ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                          : 'https://via.placeholder.com/200x300?text=No+Poster'
                      }
                      alt={item.name || 'Series'}
                      style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                    />

                    {/* Favorite Heart Button */}
                    <button
                      onClick={(e) => toggleFavorite(e, item.id)}
                      title={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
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
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)',
                        zIndex: 2,
                      }}
                    >
                      {isFav ? '❤️' : '🤍'}
                    </button>
                  </div>

                  {/* Basic Info */}
                  <div style={{ padding: '10px 12px 6px' }}>
                    <h4
                      style={{
                        margin: '0 0 4px',
                        fontSize: '13px',
                        fontWeight: '600',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.name || 'Untitled'}
                    </h4>
                  </div>

                  {/* Expanded Hover Area */}
                  <div className="series-hover-details">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '11px',
                        color: '#aaa',
                        marginBottom: '10px',
                      }}
                    >
                      <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>
                        ⭐ {item.vote_average ? item.vote_average.toFixed(1) : 'N/A'}
                      </span>
                      <span>{item.first_air_date ? item.first_air_date.substring(0, 4) : 'N/A'}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/series/${item.id}`);
                        }}
                        style={{
                          flex: 1,
                          padding: '6px 0',
                          background: '#fff',
                          color: '#000',
                          border: 'none',
                          borderRadius: '4px',
                          fontWeight: 'bold',
                          fontSize: '11px',
                          cursor: 'pointer',
                        }}
                      >
                        ▶ Watch
                      </button>
                      <button
                        onClick={(e) => toggleFavorite(e, item.id)}
                        style={{
                          padding: '6px 10px',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '11px',
                        }}
                      >
                        {isFav ? '✓' : '+'}
                      </button>
                    </div>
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
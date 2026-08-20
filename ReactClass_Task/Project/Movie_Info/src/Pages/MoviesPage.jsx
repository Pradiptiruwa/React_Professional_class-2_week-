import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function MoviesPage() {
  const navigate = useNavigate();

  const [mainCategory, setMainCategory] = useState('bollywood');
  const [southLanguage, setSouthLanguage] = useState('all');
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorite_movies') || '[]');
    setFavorites(saved);
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      let page1Url = '';
      let page2Url = '';

      if (searchTerm.trim() !== '') {
        page1Url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=1`;
        page2Url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=2`;
      } else {
        if (mainCategory === 'bollywood') {
          page1Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=popularity.desc&page=1`;
          page2Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=popularity.desc&page=2`;
        } else if (mainCategory === 'hollywood') {
          page1Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=en&sort_by=popularity.desc&page=1`;
          page2Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=en&sort_by=popularity.desc&page=2`;
        } else if (mainCategory === 'south') {
          if (southLanguage === 'te') {
            page1Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te&sort_by=popularity.desc&page=1`;
            page2Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te&sort_by=popularity.desc&page=2`;
          } else if (southLanguage === 'ta') {
            page1Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=popularity.desc&page=1`;
            page2Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=popularity.desc&page=2`;
          } else {
            page1Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te|ta&sort_by=popularity.desc&page=1`;
            page2Url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te|ta&sort_by=popularity.desc&page=2`;
          }
        }
      }

      try {
        const [res1, res2] = await Promise.all([fetch(page1Url), fetch(page2Url)]);
        const data1 = await res1.json();
        const data2 = await res2.json();
        setMovies([...(data1.results || []), ...(data2.results || [])]);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMovies, 300);
    return () => clearTimeout(timer);
  }, [mainCategory, southLanguage, searchTerm, API_KEY]);

  const handleCardClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  const toggleFavorite = (e, movie) => {
    e.stopPropagation();
    const isFav = favorites.includes(movie.id);

    let updated = [];
    if (isFav) {
      updated = favorites.filter((id) => id !== movie.id);
      toast.info(`"${movie.title}" removed from Watchlist! 🗑️`);
    } else {
      updated = [...favorites, movie.id];
      toast.success(`"${movie.title}" added to Watchlist! ❤️`);
    }

    setFavorites(updated);
    localStorage.setItem('favorite_movies', JSON.stringify(updated));
  };

  return (
    <div
      style={{
        background: '#0b0b0e',
        minHeight: '100vh',
        color: '#ffffff',
        padding: '30px 40px',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Dynamic CSS styles for the Zee5 Scale & Pop Animation */}
      <style>{`
        /* Card Container Frame */
        .movie-card-container {
          position: relative;
          z-index: 1;
        }

        /* Scale & Lift Effect */
        .movie-card-wrapper {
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
        .movie-card-container:hover .movie-card-wrapper {
          transform: scale(1.18);
          z-index: 100;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.85);
          border-color: #3b3b52;
        }

        .movie-card-container:hover {
          z-index: 100;
        }

        /* Bottom Detail Bar Reveal */
        .movie-hover-details {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          background: #181824;
          transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
          padding: 0 12px;
        }

        .movie-card-container:hover .movie-hover-details {
          max-height: 120px;
          opacity: 1;
          padding: 10px 12px 14px 12px;
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '25px',
          flexWrap: 'wrap',
          gap: '15px',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>🎬 Explore Movies</h1>

        <input
          type="text"
          placeholder="🔍 Search movies..."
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

      {/* Main Category Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          onClick={() => { setMainCategory('bollywood'); setSearchTerm(''); }}
          style={{
            padding: '10px 22px',
            borderRadius: '20px',
            border: 'none',
            background: mainCategory === 'bollywood' ? '#8b5cf6' : '#1a1a22',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          🍿 Bollywood
        </button>

        <button
          onClick={() => { setMainCategory('hollywood'); setSearchTerm(''); }}
          style={{
            padding: '10px 22px',
            borderRadius: '20px',
            border: 'none',
            background: mainCategory === 'hollywood' ? '#8b5cf6' : '#1a1a22',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          🌎 Hollywood
        </button>

        <button
          onClick={() => { setMainCategory('south'); setSearchTerm(''); }}
          style={{
            padding: '10px 22px',
            borderRadius: '20px',
            border: 'none',
            background: mainCategory === 'south' ? '#8b5cf6' : '#1a1a22',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          🔥 South Indian
        </button>
      </div>

      {/* Sub-Language Tabs */}
      {mainCategory === 'south' && !searchTerm && (
        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '25px',
            padding: '10px 15px',
            background: '#14141a',
            borderRadius: '12px',
            width: 'fit-content',
            border: '1px solid #22222e',
          }}
        >
          <span style={{ fontSize: '13px', color: '#aaa', alignSelf: 'center', marginRight: '5px' }}>
            Language:
          </span>
          <button
            onClick={() => setSouthLanguage('all')}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              background: southLanguage === 'all' ? '#3b82f6' : 'transparent',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            All South
          </button>
          <button
            onClick={() => setSouthLanguage('te')}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              background: southLanguage === 'te' ? '#3b82f6' : 'transparent',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            Telugu (Tollywood)
          </button>
          <button
            onClick={() => setSouthLanguage('ta')}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              background: southLanguage === 'ta' ? '#3b82f6' : 'transparent',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            Tamil (Kollywood)
          </button>
        </div>
      )}

      {/* Movie Grid */}
      {loading ? (
        <p style={{ color: '#aaa' }}>Fetching movies...</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '24px',
          }}
        >
          {movies.map((movie) => {
            const isFav = favorites.includes(movie.id);
            return (
              <div key={movie.id} className="movie-card-container">
                <div className="movie-card-wrapper" onClick={() => handleCardClick(movie.id)}>
                  
                  {/* Poster Container */}
                  <div style={{ position: 'relative' }}>
                    <img
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : 'https://via.placeholder.com/200x300?text=No+Poster'
                      }
                      alt={movie.title}
                      style={{
                        width: '100%',
                        height: '260px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />

                    {/* Heart Button */}
                    <button
                      onClick={(e) => toggleFavorite(e, movie)}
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

                  {/* Standard Base Info */}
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
                      {movie.title}
                    </h4>
                  </div>

                  {/* Expandable Hover Details (Zee5 Style) */}
                  <div className="movie-hover-details">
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
                        ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                      </span>
                      <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardClick(movie.id);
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
                        onClick={(e) => toggleFavorite(e, movie)}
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
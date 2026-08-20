import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Home() {
  const [heroMovie, setHeroMovie] = useState(null);
  const [customFavorites, setCustomFavorites] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  const customMovieIds = [
    949229,  // Leo
    1129608,
    872906,  // Jawan
    626392,
    360814,  // Dangal
    20453,   // 3 Idiots
    690957,  // Pushpa 1
    857598,  // Pushpa 2
    579974,  // RRR
    937020,  // Jailer
    1234139,
    1367220, // Karuppu
    563309,
    564147,
    587412
  ];

  // 1. Load Saved Watchlist
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorite_movies') || '[]');
    setFavorites(saved);
  }, []);

  // 2. Fetch Home Data
  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        // Fetch Featured Movie
        const heroRes = await fetch(`https://api.themoviedb.org/3/movie/1235877?api_key=${API_KEY}`);
        const heroData = await heroRes.json();
        setHeroMovie(heroData);

        // Fetch Custom Favorites Grid
        const moviePromises = customMovieIds.map((id) =>
          fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`).then((res) =>
            res.json()
          )
        );
        const customResults = await Promise.all(moviePromises);
        setCustomFavorites(customResults.filter((m) => m && m.id));

        // Fetch Top South Indian Hits
        const resSouth = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=te|ta&sort_by=popularity.desc`
        );
        const dataSouth = await resSouth.json();
        setTrendingNow(dataSouth.results?.slice(0, 10) || []);

      } catch (err) {
        console.error('Home fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, [API_KEY]);

  // 3. Toggle Watchlist Function WITH Toast Notifications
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
    <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '20px 40px', fontFamily: 'sans-serif' }}>
      
      {/* Hero Banner Section */}
      {heroMovie && (
        <div
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            height: '520px',
            marginBottom: '50px',
            backgroundImage: `linear-gradient(to right, rgba(11,11,14,0.95) 30%, rgba(11,11,14,0.5) 65%, rgba(11,11,14,0.1) 100%), url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path || heroMovie.poster_path})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
            backgroundRepeat: 'no-repeat',
            display: 'flex',
            alignItems: 'center',
            padding: '0 60px',
            border: '1px solid #1f1f2e'
          }}
        >
          <div style={{ maxWidth: '600px', zIndex: 2 }}>
            <span style={{ background: '#8b5cf6', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Featured Cinema
            </span>
            <h1 style={{ fontSize: '48px', fontWeight: '800', margin: '16px 0 12px', lineHeight: '1.15' }}>
              {heroMovie.title || heroMovie.name || 'Jana Nayagan'}
            </h1>
            <p style={{ color: '#ccc', fontSize: '15px', margin: '0 0 28px', lineHeight: '1.6' }}>
              {heroMovie.overview ? heroMovie.overview.slice(0, 200) + '...' : 'An epic action thriller featuring high-octane drama and star-studded cinema experience.'}
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={() => navigate(`/movie/${heroMovie.id}`)}
                style={{
                  padding: '14px 32px',
                  background: '#8b5cf6',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '15px',
                  boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
                }}
              >
                ▶ View Details
              </button>
              
              {/* Hero Banner Watchlist Button */}
              <button
                onClick={(e) => toggleFavorite(e, heroMovie)}
                style={{
                  padding: '14px 24px',
                  background: favorites.includes(heroMovie.id) ? '#22c55e' : 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '15px',
                  backdropFilter: 'blur(4px)'
                }}
              >
                {favorites.includes(heroMovie.id) ? '✓ Added to Watchlist' : '❤️ Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <p style={{ color: '#aaa' }}>Loading curated collections...</p>
      ) : (
        <>
          {/* Blockbuster Handpicked Hits */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>🔥 Blockbuster Handpicked Hits</h3>
              <span onClick={() => navigate('/movies')} style={{ color: '#8b5cf6', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                View All →
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '18px' }}>
              {customFavorites.map((movie) => {
                const isFav = favorites.includes(movie.id);
                return (
                  <div
                    key={movie.id}
                    onClick={() => navigate(`/movie/${movie.id}`)}
                    style={{
                      background: '#16161e',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #22222e',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                  >
                    <img
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/200x300'}
                      alt={movie.title}
                      style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
                    />

                    {/* Favorite Heart Button */}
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
                        fontSize: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)'
                      }}
                    >
                      {isFav ? '❤️' : '🤍'}
                    </button>

                    <div style={{ padding: '12px' }}>
                      <h4 style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {movie.title}
                      </h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#aaa' }}>
                        <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
                        <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top South Indian Cinema */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>⚡ Top South Indian Cinema</h3>
              <span onClick={() => navigate('/movies')} style={{ color: '#8b5cf6', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                View All →
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '18px' }}>
              {trendingNow.map((movie) => {
                const isFav = favorites.includes(movie.id);
                return (
                  <div
                    key={movie.id}
                    onClick={() => navigate(`/movie/${movie.id}`)}
                    style={{
                      background: '#16161e',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #22222e',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                  >
                    <img
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/200x300'}
                      alt={movie.title}
                      style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
                    />

                    {/* Favorite Heart Button */}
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
                        fontSize: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)'
                      }}
                    >
                      {isFav ? '❤️' : '🤍'}
                    </button>

                    <div style={{ padding: '12px' }}>
                      <h4 style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {movie.title}
                      </h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#aaa' }}>
                        <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
                        <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

    </div>
  );
}
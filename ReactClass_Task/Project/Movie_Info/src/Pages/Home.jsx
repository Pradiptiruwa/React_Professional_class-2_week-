import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Home() {
  const [heroMovies, setHeroMovies] = useState([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [toxicMovie, setToxicMovie] = useState(null); // State for the Toxic movie
  const [customFavorites, setCustomFavorites] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // List of movie IDs for the Hero slider
  const heroMovieIds = [
    1235877, // Jana Nayagan
    949229,  // Leo
    872906,  // Jawan
    579974   // RRR
  ];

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
    1213243,
    587412
  ];

  // 1. Load Saved Watchlist
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorite_movies') || '[]');
    setFavorites(saved);
  }, []);

  // 2. Fetch Home Data, Multiple Hero Movies, and Toxic Movie (ID: 1213243)
  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        const heroPromises = heroMovieIds.map((id) =>
          fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`).then((res) => res.json())
        );
        const heroResults = await Promise.all(heroPromises);
        setHeroMovies(heroResults.filter((m) => m && m.id));

        // Fetch Toxic movie data specifically for the hover effect
        const toxicRes = await fetch(`https://api.themoviedb.org/3/movie/1213243?api_key=${API_KEY}`);
        const toxicData = await toxicRes.json();
        setToxicMovie(toxicData);

        const moviePromises = customMovieIds.map((id) =>
          fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`).then((res) =>
            res.json()
          )
        );
        const customResults = await Promise.all(moviePromises);
        setCustomFavorites(customResults.filter((m) => m && m.id));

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

  const handleNextHero = () => {
    if (heroMovies.length > 0) {
      setCurrentHeroIndex((prev) => (prev + 1) % heroMovies.length);
    }
  };

  const handlePrevHero = () => {
    if (heroMovies.length > 0) {
      setCurrentHeroIndex((prev) => (prev - 1 + heroMovies.length) % heroMovies.length);
    }
  };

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

  const currentHero = heroMovies[currentHeroIndex];

  // Determine background image: if hovered and Toxic data exists, show Toxic's backdrop/poster. Otherwise show current hero image.
  const bannerImage = isHeroHovered && toxicMovie 
    ? (toxicMovie.backdrop_path || toxicMovie.poster_path)
    : (currentHero?.backdrop_path || currentHero?.poster_path);

  return (
    <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '20px 40px', fontFamily: 'sans-serif' }}>
      
      {/* Animations & Hover Card Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0.3; transform: scale(0.99); }
          to { opacity: 1; transform: scale(1); }
        }
        .hero-banner-animate {
          animation: fadeIn 0.4s ease-in-out forwards;
        }
        .hero-nav-btn {
          background: rgba(0, 0, 0, 0.6);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.2);
          width: 45px;
          height: 45px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: background 0.2s, border-color 0.2s;
          backdrop-filter: blur(4px);
        }
        .hero-nav-btn:hover {
          background: #8b5cf6;
          border-color: #8b5cf6;
        }

        .movie-card-wrapper {
          position: relative;
          transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), z-index 0.3s;
          cursor: pointer;
          border-radius: 12px;
        }
        .movie-hover-details {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #181824;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          padding: 14px;
          box-shadow: 0 15px 25px rgba(0,0,0,0.8);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          border: 1px solid #2a2a3d;
          border-top: none;
          z-index: 99;
        }
        .movie-card-wrapper:hover {
          transform: scale(1.15);
          z-index: 100;
        }
        .movie-card-wrapper:hover .movie-hover-details {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .movie-card-wrapper:hover .movie-poster {
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 0;
        }
      `}</style>

      {/* Hero Banner Section with Hover Swap to Toxic Movie */}
      {currentHero && (
        <div
          key={currentHero.id}
          className="hero-banner-animate"
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => setIsHeroHovered(false)}
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            height: '520px',
            marginBottom: '50px',
            backgroundImage: `linear-gradient(to right, rgba(11,11,14,0.95) 30%, rgba(11,11,14,0.5) 65%, rgba(11,11,14,0.1) 100%), url(https://image.tmdb.org/t/p/original${bannerImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
            backgroundRepeat: 'no-repeat',
            display: 'flex',
            alignItems: 'center',
            padding: '0 60px',
            border: '1px solid #1f1f2e',
            transition: 'background-image 0.5s ease-in-out'
          }}
        >
          <div style={{ maxWidth: '600px', zIndex: 2 }}>
            <span style={{ background: '#8b5cf6', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {isHeroHovered && toxicMovie ? 'Featured Preview: Toxic' : `Featured Cinema #${currentHeroIndex + 1}`}
            </span>
            <h1 style={{ fontSize: '48px', fontWeight: '800', margin: '16px 0 12px', lineHeight: '1.15' }}>
              {isHeroHovered && toxicMovie ? (toxicMovie.title || toxicMovie.name) : (currentHero.title || currentHero.name)}
            </h1>
            <p style={{ color: '#ccc', fontSize: '15px', margin: '0 0 28px', lineHeight: '1.6' }}>
              {isHeroHovered && toxicMovie 
                ? (toxicMovie.overview ? toxicMovie.overview.slice(0, 200) + '...' : 'An upcoming cinematic masterpiece.')
                : (currentHero.overview ? currentHero.overview.slice(0, 200) + '...' : 'An epic action thriller featuring high-octane drama.')}
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={() => navigate(`/movie/${isHeroHovered && toxicMovie ? toxicMovie.id : currentHero.id}`)}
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
              
              <button
                onClick={(e) => toggleFavorite(e, isHeroHovered && toxicMovie ? toxicMovie : currentHero)}
                style={{
                  padding: '14px 24px',
                  background: favorites.includes(isHeroHovered && toxicMovie ? toxicMovie?.id : currentHero.id) ? '#22c55e' : 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '15px',
                  backdropFilter: 'blur(4px)'
                }}
              >
                {favorites.includes(isHeroHovered && toxicMovie ? toxicMovie?.id : currentHero.id) ? '✓ Added to Watchlist' : '❤️ Add to Watchlist'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', position: 'absolute', bottom: '30px', right: '50px', zIndex: 3 }}>
            <button className="hero-nav-btn" onClick={handlePrevHero} title="Previous Movie">
              ❮
            </button>
            <button className="hero-nav-btn" onClick={handleNextHero} title="Next Movie">
              ❯
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p style={{ color: '#aaa' }}>Loading curated collections...</p>
      ) : (
        <>
          {/* Blockbuster Handpicked Hits */}
          <div style={{ marginBottom: '50px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>🔥 Blockbuster Handpicked Hits</h3>
              <span onClick={() => navigate('/movies')} style={{ color: '#8b5cf6', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                View All →
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '45px 18px' }}>
              {customFavorites.map((movie) => {
                const isFav = favorites.includes(movie.id);
                return (
                  <div key={movie.id} className="movie-card-wrapper">
                    <div
                      onClick={() => navigate(`/movie/${movie.id}`)}
                      style={{
                        background: '#16161e',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid #22222e',
                        position: 'relative'
                      }}
                    >
                      <img
                        className="movie-poster"
                        src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/200x300'}
                        alt={movie.title}
                        style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block', transition: 'border-radius 0.3s' }}
                      />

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
                          zIndex: 2
                        }}
                      >
                        {isFav ? '❤️' : '🤍'}
                      </button>
                    </div>

                    <div className="movie-hover-details">
                      <h4 style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {movie.title}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#aaa', marginBottom: '12px' }}>
                        <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
                        <span>•</span>
                        <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => navigate(`/movie/${movie.id}`)}
                          style={{
                            flex: 1,
                            padding: '6px 0',
                            background: '#fff',
                            color: '#000',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            fontSize: '11px',
                            cursor: 'pointer'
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
                            fontSize: '11px'
                          }}
                        >
                          {isFav ? '✓' : '+'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top South Indian Cinema */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>⚡ Top South Indian Cinema</h3>
              <span onClick={() => navigate('/movies')} style={{ color: '#8b5cf6', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                View All →
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '45px 18px' }}>
              {trendingNow.map((movie) => {
                const isFav = favorites.includes(movie.id);
                return (
                  <div key={movie.id} className="movie-card-wrapper">
                    <div
                      onClick={() => navigate(`/movie/${movie.id}`)}
                      style={{
                        background: '#16161e',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid #22222e',
                        position: 'relative'
                      }}
                    >
                      <img
                        className="movie-poster"
                        src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/200x300'}
                        alt={movie.title}
                        style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block', transition: 'border-radius 0.3s' }}
                      />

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
                          zIndex: 2
                        }}
                      >
                        {isFav ? '❤️' : '🤍'}
                      </button>
                    </div>

                    <div className="movie-hover-details">
                      <h4 style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {movie.title}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#aaa', marginBottom: '12px' }}>
                        <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
                        <span>•</span>
                        <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => navigate(`/movie/${movie.id}`)}
                          style={{
                            flex: 1,
                            padding: '6px 0',
                            background: '#fff',
                            color: '#000',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            fontSize: '11px',
                            cursor: 'pointer'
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
                            fontSize: '11px'
                          }}
                        >
                          {isFav ? '✓' : '+'}
                        </button>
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
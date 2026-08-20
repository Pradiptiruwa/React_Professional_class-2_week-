import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // Toast Notifications Import

export default function MoviesPage() {
  const navigate = useNavigate();

  // Main Category State: 'bollywood' | 'hollywood' | 'south'
  const [mainCategory, setMainCategory] = useState('bollywood');
  
  // Sub Category for South Indian Movies: 'all' | 'te' (Telugu) | 'ta' (Tamil)
  const [southLanguage, setSouthLanguage] = useState('all');

  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // 1. Load Saved Watchlist
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorite_movies') || '[]');
    setFavorites(saved);
  }, []);

  // 2. Fetch Movies based on Category & Filters
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      let page1Url = '';
      let page2Url = '';

      if (searchTerm.trim() !== '') {
        // Search Filter
        page1Url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
          searchTerm
        )}&page=1`;
        page2Url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
          searchTerm
        )}&page=2`;
      } else {
        // Categorywise Filter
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

        const combined = [...(data1.results || []), ...(data2.results || [])];
        setMovies(combined);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMovies, 300);
    return () => clearTimeout(timer);
  }, [mainCategory, southLanguage, searchTerm, API_KEY]);

  // 3. Direct Route Navigation
  const handleCardClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  // 4. Watchlist Toggle Function WITH English Toast Notifications
  const toggleFavorite = (e, movie) => {
    e.stopPropagation();
    const isFav = favorites.includes(movie.id);

    let updated = [];
    if (isFav) {
      // Remove from Watchlist
      updated = favorites.filter((id) => id !== movie.id);
      toast.info(`"${movie.title}" removed from Watchlist! 🗑️`);
    } else {
      // Add to Watchlist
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
      {/* Search Header */}
      <div
        style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          marginBottom: '25px',
          flexWrap: 'wrap',
          gap: '15px',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>🎬 Explore Movies</h1>

        {/* Live Search Input */}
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
          onClick={() => {
            setMainCategory('bollywood');
            setSearchTerm('');
          }}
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
          onClick={() => {
            setMainCategory('hollywood');
            setSearchTerm('');
          }}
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
          onClick={() => {
            setMainCategory('south');
            setSearchTerm('');
          }}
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

      {/* Movie Cards Grid */}
      {loading ? (
        <p style={{ color: '#aaa' }}>Fetching movies...</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '20px',
          }}
        >
          {movies.map((movie) => {
            const isFav = favorites.includes(movie.id);
            return (
              <div
                key={movie.id}
                onClick={() => handleCardClick(movie.id)}
                style={{
                  background: '#16161e',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid #22222e',
                  transition: 'transform 0.2s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                {/* Poster Image */}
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

                {/* Watchlist Heart Button */}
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
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  {isFav ? '❤️' : '🤍'}
                </button>

                {/* Card Information */}
                <div style={{ padding: '12px' }}>
                  <h4
                    style={{
                      margin: '0 0 6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {movie.title}
                  </h4>
                  <div
                    style={{
                      display: 'flex',
                      justify: 'space-between',
                      fontSize: '12px',
                      color: '#aaa',
                    }}
                  >
                    <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>
                      ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                    </span>
                    <span>{movie.release_date?.substring(0, 4) || 'N/A'}</span>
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
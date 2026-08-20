import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WatchListPage() {
  const [activeTab, setActiveTab] = useState('movies');
  const [movieDetailsList, setMovieDetailsList] = useState([]);
  const [seriesDetailsList, setSeriesDetailsList] = useState([]);
  const [favoriteMusicIds, setFavoriteMusicIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // Music Tracks Static Data
  const allTracks = [
    { id: 1, title: 'Vikram Title Track & BGM', movie: 'Vikram (2022)', youtubeId: 'OKBMCL-frPU' },
    { id: 2, title: 'Hukum - Badass BGM', movie: 'Jailer (2023)', youtubeId: 'szszvShX45k' },
    { id: 3, title: 'Badass Theme', movie: 'Leo (2023)', youtubeId: 'IqwIOlhfCak' },
    { id: 4, title: 'Vaathi Coming / Master BGM', movie: 'Master (2021)', youtubeId: 'v3smjiDu3-8' },
    { id: 5, title: 'The Real OG OST | The Greatest Of All Time', movie: 'The Greatest of all Time (2025)', youtubeId: 's4Ccxw29S9s' },
    { id: 6, title: 'Kaththi Theme / Sword BGM', movie: 'Kaththi (2014)', youtubeId: '8uLTNdCQ3fg' },
    { id: 7, title: 'Powerhouse - Official Lyric Video', movie: 'Coolie', youtubeId: 'OXHTlMPbX7o' },
    { id: 8, title: 'Leo - Ordinary Person Video', movie: 'LEO', youtubeId: 'q6e_b0NERCA' },
    { id: 9, title: 'Beast Mode - Official Lyric Video', movie: 'BEAST Movie, 2022', youtubeId: 'KOwDgUzijCI' },
    { id: 10, title: 'Dahaa Theme (From "Coolie")', movie: 'Coolie Movie, 2025', youtubeId: '18d9RNwknkY' },
    { id: 11, title: 'Raga of Revenge (From "DC")', movie: 'DC the bloody valentime, 2026-new release', youtubeId: 'NAkQVL61BRI' },
    { id: 12, title: 'Rolex Theme Video - Vikram', movie: 'Vikram Movie, 2022', youtubeId: 'rBLCjz8as0E' },
    { id: 13, title: 'JAILER - Hukum Lyric Video', movie: 'Jailer, 2023', youtubeId: '1F3hm6MfR1k' },
    { id: 14, title: 'JD Intro (Background Score)', movie: 'Master Movie, 2021', youtubeId: 'J25jHfjGa_A' },
  ];

  useEffect(() => {
    const fetchFavoriteDetails = async () => {
      setLoading(true);
      try {
        const rawMovies = JSON.parse(localStorage.getItem('favorite_movies') || '[]');
        const rawSeries = JSON.parse(localStorage.getItem('favorite_series') || '[]');
        const favMus = JSON.parse(localStorage.getItem('favorite_music') || '[]');

        setFavoriteMusicIds(Array.isArray(favMus) ? favMus : []);

        if (Array.isArray(rawMovies) && rawMovies.length > 0) {
          const moviePromises = rawMovies.map(async (item) => {
            if (typeof item === 'object' && item.title && item.poster_path) return item;
            const id = typeof item === 'object' ? item.id : item;
            const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);
            return await res.json();
          });
          const resolvedMovies = await Promise.all(moviePromises);
          setMovieDetailsList(resolvedMovies.filter((m) => m && m.id));
        } else {
          setMovieDetailsList([]);
        }

        if (Array.isArray(rawSeries) && rawSeries.length > 0) {
          const seriesPromises = rawSeries.map(async (item) => {
            if (typeof item === 'object' && item.name && item.poster_path) return item;
            const id = typeof item === 'object' ? item.id : item;
            const res = await fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`);
            return await res.json();
          });
          const resolvedSeries = await Promise.all(seriesPromises);
          setSeriesDetailsList(resolvedSeries.filter((s) => s && s.id));
        } else {
          setSeriesDetailsList([]);
        }
      } catch (err) {
        console.error('Error fetching favorite details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteDetails();
  }, [API_KEY]);

  const removeMovie = (e, id) => {
    e.stopPropagation();
    const updated = movieDetailsList.filter((item) => item.id !== id);
    setMovieDetailsList(updated);
    localStorage.setItem('favorite_movies', JSON.stringify(updated.map((m) => m.id)));
  };

  const removeSeries = (e, id) => {
    e.stopPropagation();
    const updated = seriesDetailsList.filter((item) => item.id !== id);
    setSeriesDetailsList(updated);
    localStorage.setItem('favorite_series', JSON.stringify(updated.map((s) => s.id)));
  };

  const removeMusic = (id) => {
    const updated = favoriteMusicIds.filter((favId) => favId !== id);
    setFavoriteMusicIds(updated);
    localStorage.setItem('favorite_music', JSON.stringify(updated));
  };

  const favoriteTracks = allTracks.filter((track) => favoriteMusicIds.includes(track.id));

  return (
    <div style={{ padding: '30px 50px', background: '#0b0b0e', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif' }}>
      
      {/* Dynamic Zee5 Hover & Pop Animation Styles */}
      <style>{`
        /* Card Outer Wrapper */
        .watchlist-card-container {
          position: relative;
          z-index: 1;
        }

        /* Scale & Elevation Wrapper */
        .watchlist-card-wrapper {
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
        .watchlist-card-container:hover .watchlist-card-wrapper {
          transform: scale(1.18);
          z-index: 100;
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.85);
          border-color: #3b3b52;
        }

        .watchlist-card-container:hover {
          z-index: 100;
        }

        /* Dropdown Detail Box Reveal */
        .watchlist-hover-details {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          background: #181824;
          transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
          padding: 0 12px;
        }

        .watchlist-card-container:hover .watchlist-hover-details {
          max-height: 120px;
          opacity: 1;
          padding: 10px 12px 14px 12px;
        }
      `}</style>

      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '20px' }}>❤️ My Favorites List</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '35px' }}>
        <button
          onClick={() => setActiveTab('movies')}
          style={{
            background: activeTab === 'movies' ? '#8b5cf6' : '#18181c',
            color: '#fff',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '13px',
          }}
        >
          Movies ({movieDetailsList.length})
        </button>

        <button
          onClick={() => setActiveTab('series')}
          style={{
            background: activeTab === 'series' ? '#8b5cf6' : '#18181c',
            color: '#fff',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '13px',
          }}
        >
          TV Series ({seriesDetailsList.length})
        </button>

        <button
          onClick={() => setActiveTab('music')}
          style={{
            background: activeTab === 'music' ? '#8b5cf6' : '#18181c',
            color: '#fff',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '13px',
          }}
        >
          Music Tracks ({favoriteTracks.length})
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#aaa' }}>Loading favorites...</p>
      ) : (
        <>
          {/* Movies Section */}
          {activeTab === 'movies' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '28px' }}>
              {movieDetailsList.length > 0 ? (
                movieDetailsList.map((movie) => (
                  <div key={movie.id} className="watchlist-card-container">
                    <div
                      className="watchlist-card-wrapper"
                      onClick={() => navigate(`/movie/${movie.id}`)}
                    >
                      <div style={{ position: 'relative' }}>
                        <img
                          src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/150'}
                          alt={movie.title || 'Movie'}
                          style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                        />
                        <button
                          onClick={(e) => removeMovie(e, movie.id)}
                          title="Remove"
                          style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            background: 'rgba(0,0,0,0.7)',
                            border: 'none',
                            color: '#ff4d4d',
                            borderRadius: '50%',
                            width: '26px',
                            height: '26px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            zIndex: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          ✕
                        </button>
                      </div>

                      <div style={{ padding: '10px 12px 6px' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {movie.title || 'Untitled'}
                        </h4>
                      </div>

                      {/* Expandable Hover Details */}
                      <div className="watchlist-hover-details">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#aaa', marginBottom: '10px' }}>
                          <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>
                            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                          </span>
                          <span>{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/movie/${movie.id}`);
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
                            onClick={(e) => removeMovie(e, movie.id)}
                            style={{
                              padding: '6px 10px',
                              background: 'rgba(239, 68, 68, 0.2)',
                              color: '#ef4444',
                              border: '1px solid rgba(239, 68, 68, 0.4)',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '11px',
                            }}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: '#888' }}>Kunai pani favorite movie thapiyeko chhaina.</p>
              )}
            </div>
          )}

          {/* TV Series Section */}
          {activeTab === 'series' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '28px' }}>
              {seriesDetailsList.length > 0 ? (
                seriesDetailsList.map((item) => (
                  <div key={item.id} className="watchlist-card-container">
                    <div
                      className="watchlist-card-wrapper"
                      onClick={() => navigate(`/series/${item.id}`)}
                    >
                      <div style={{ position: 'relative' }}>
                        <img
                          src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/150'}
                          alt={item.name || 'Series'}
                          style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                        />
                        <button
                          onClick={(e) => removeSeries(e, item.id)}
                          title="Remove"
                          style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            background: 'rgba(0,0,0,0.7)',
                            border: 'none',
                            color: '#ff4d4d',
                            borderRadius: '50%',
                            width: '26px',
                            height: '26px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            zIndex: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          ✕
                        </button>
                      </div>

                      <div style={{ padding: '10px 12px 6px' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.name || 'Untitled'}
                        </h4>
                      </div>

                      {/* Expandable Hover Details */}
                      <div className="watchlist-hover-details">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#aaa', marginBottom: '10px' }}>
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
                            onClick={(e) => removeSeries(e, item.id)}
                            style={{
                              padding: '6px 10px',
                              background: 'rgba(239, 68, 68, 0.2)',
                              color: '#ef4444',
                              border: '1px solid rgba(239, 68, 68, 0.4)',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '11px',
                            }}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: '#888' }}>Kunai pani favorite series thapiyeko chhaina.</p>
              )}
            </div>
          )}

          {/* Music Section */}
          {activeTab === 'music' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {favoriteTracks.length > 0 ? (
                favoriteTracks.map((track) => (
                  <div key={track.id} style={{ background: '#18181c', borderRadius: '10px', padding: '12px', border: '1px solid #25252a', position: 'relative' }}>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${track.youtubeId}`}
                        title={track.title}
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                        allowFullScreen
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 'bold' }}>{track.title}</h4>
                        <p style={{ color: '#888', fontSize: '12px', margin: 0 }}>{track.movie}</p>
                      </div>
                      <button
                        onClick={() => removeMusic(track.id)}
                        style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none', color: '#ff4d4d', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: '#888' }}>Kunai pani favorite music track thapiyeko chhaina.</p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
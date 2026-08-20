import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Declared ONCE at the top
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export default function MovieRow({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (!fetchUrl) return;

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []))
      .catch((err) => console.error(`Error fetching ${title}:`, err));
  }, [fetchUrl, title]);

  return (
    <div style={{ marginBottom: '35px' }}>
      {/* Row Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
          {title}
        </h3>
        <span style={{ color: '#aaa', fontSize: '13px', cursor: 'pointer', fontWeight: 'bold' }}>
          More &gt;
        </span>
      </div>

      {/* Horizontal Scrollable Row */}
      <div
        style={{
          display: 'flex',
          gap: '15px',
          overflowX: 'auto',
          paddingBottom: '15px',
          scrollBehavior: 'smooth',
        }}
      >
        {movies.map((movie) => {
          const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster';

          return (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              style={{
                textDecoration: 'none',
                minWidth: '180px',
                width: '180px',
                flexShrink: 0,
                borderRadius: '8px',
                overflow: 'hidden',
                background: '#18181c',
              }}
            >
              <img
                src={poster}
                alt={movie.title || movie.name}
                style={{
                  width: '100%',
                  height: '260px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  display: 'block',
                }}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
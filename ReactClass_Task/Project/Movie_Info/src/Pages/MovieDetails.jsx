import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    // 1. Fetch main movie details
    const fetchDetails = fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json());

    // 2. Fetch movie videos/trailers
    const fetchVideos = fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`)
      .then((res) => res.json());

    Promise.all([fetchDetails, fetchVideos])
      .then(([detailsData, videosData]) => {
        setMovie(detailsData);

        // Find official YouTube trailer from results array
        const officialTrailer = videosData.results?.find(
          (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
        );

        if (officialTrailer) {
          setTrailerKey(officialTrailer.key);
        } else if (videosData.results?.length > 0) {
          setTrailerKey(videosData.results[0].key);
        }

        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching details/trailer:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h3 style={{ color: '#fff', padding: '20px' }}>Loading Details & Trailer...</h3>;
  if (!movie) return <h3 style={{ color: '#fff', padding: '20px' }}>Movie not found!</h3>;

  return (
    <div style={{ padding: '30px', color: '#fff', maxWidth: '900px', margin: '0 auto' }}>
      <Link to="/" style={{ color: '#8230c6', textDecoration: 'none', fontWeight: 'bold' }}>
        ← Back to Catalog
      </Link>

      <div style={{ display: 'flex', gap: '30px', marginTop: '20px', flexWrap: 'wrap' }}>
        <img
          src={
            movie.poster_path 
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750'}
          alt={movie.title}
          style={{ width: '280px', borderRadius: '8px', objectFit: 'cover' }}
        />

        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '32px', margin: '0 0 10px 0' }}>{movie.title}</h1>
          <p style={{ color: '#ffc107', fontSize: '18px' }}>⭐ {movie.vote_average?.toFixed(1)} / 10</p>
          <p><strong>Release Date:</strong> {movie.release_date || 'N/A'}</p>
          <p><strong>Runtime:</strong> {movie.runtime ? `${movie.runtime} mins` : 'N/A'}</p>
          <p style={{ lineHeight: '1.6', color: '#ccc' }}><strong>Overview:</strong> {movie.overview}</p>
        </div>
      </div>

      {/* Embedded YouTube Trailer Player */}
      {trailerKey && (
        <div style={{ marginTop: '40px' }}>
          <h3 style={{ borderLeft: '4px solid #8230c6', paddingLeft: '10px', marginBottom: '16px' }}>
            Official Trailer
          </h3>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px' }}>
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}`}
              title={`${movie.title} Trailer`}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
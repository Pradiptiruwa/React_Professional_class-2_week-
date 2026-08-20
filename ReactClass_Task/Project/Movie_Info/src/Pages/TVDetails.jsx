import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function TVDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [details, setDetails] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchTVDetails = async () => {
      setLoading(true);
      try {
        // Fetch show details and videos concurrently
        const [detailsRes, videosRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`),
          fetch(`https://api.themoviedb.org/3/tv/${id}/videos?api_key=${API_KEY}`)
        ]);

        const detailsData = await detailsRes.json();
        const videosData = await videosRes.json();

        setDetails(detailsData);

        // Find official trailer or teaser video from YouTube
        const trailer = videosData.results?.find(
          (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
        );

        if (trailer) {
          setTrailerKey(trailer.key);
        }
      } catch (err) {
        console.error('Error fetching TV details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTVDetails();
  }, [id, API_KEY]);

  if (loading) {
    return <div style={{ color: '#fff', padding: '40px', backgroundColor: '#0b0b0e', minHeight: '100vh' }}>Loading show details...</div>;
  }

  if (!details) {
    return <div style={{ color: '#fff', padding: '40px', backgroundColor: '#0b0b0e', minHeight: '100vh' }}>Show details not found.</div>;
  }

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
      <button
        onClick={() => navigate(-1)}
        style={{
          background: '#1a1a22',
          color: '#fff',
          border: '1px solid #2a2a35',
          padding: '8px 16px',
          borderRadius: '8px',
          cursor: 'pointer',
          marginBottom: '20px',
        }}
      >
        ← Back
      </button>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        {/* Poster */}
        <img
          src={
            details.poster_path
              ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
              : 'https://via.placeholder.com/300x450?text=No+Poster'
          }
          alt={details.name}
          style={{ width: '280px', borderRadius: '12px', objectFit: 'cover' }}
        />

        {/* Content */}
        <div style={{ flex: 1, minWidth: '280px' }}>
          <h1 style={{ fontSize: '32px', margin: '0 0 10px 0' }}>{details.name}</h1>

          <div style={{ display: 'flex', gap: '15px', color: '#aaa', marginBottom: '15px', fontSize: '14px' }}>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>
              ⭐ {details.vote_average ? details.vote_average.toFixed(1) : 'N/A'}
            </span>
            <span>{details.first_air_date?.substring(0, 4)}</span>
            <span>{details.number_of_seasons} Season(s)</span>
            <span>{details.number_of_episodes} Episode(s)</span>
          </div>

          <p style={{ lineHeight: '1.6', color: '#ccc', maxWidth: '800px' }}>
            {details.overview || 'No description available.'}
          </p>

          {/* Genres */}
          <div style={{ display: 'flex', gap: '8px', margin: '20px 0', flexWrap: 'wrap' }}>
            {details.genres?.map((genre) => (
              <span
                key={genre.id}
                style={{
                  background: '#181824',
                  border: '1px solid #2a2a38',
                  padding: '4px 12px',
                  borderRadius: '15px',
                  fontSize: '12px',
                }}
              >
                {genre.name}
              </span>
            ))}
          </div>

          {/* YouTube Trailer Player */}
          {trailerKey ? (
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ marginBottom: '15px' }}>🎬 Official Trailer</h3>
              <iframe
                width="100%"
                height="400"
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title="TV Show Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: '12px', maxWidth: '720px' }}
              ></iframe>
            </div>
          ) : (
            <p style={{ color: '#888', marginTop: '20px' }}>No trailer available for this show.</p>
          )}
        </div>
      </div>
    </div>
  );
}
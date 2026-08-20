import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function SeriesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [series, setSeries] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchSeriesDetail = async () => {
      setLoading(true);
      try {
        const resDetail = await fetch(
          `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`
        );
        const dataDetail = await resDetail.json();
        setSeries(dataDetail);

        const resVideos = await fetch(
          `https://api.themoviedb.org/3/tv/${id}/videos?api_key=${API_KEY}`
        );
        const dataVideos = await resVideos.json();
        const results = dataVideos.results || [];

        const trailer =
          results.find((v) => v.type === 'Trailer' && v.site === 'YouTube') ||
          results.find((v) => v.type === 'Teaser' && v.site === 'YouTube') ||
          results.find((v) => v.site === 'YouTube');

        setTrailerKey(trailer ? trailer.key : null);
      } catch (err) {
        console.error('Error fetching series details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSeriesDetail();
  }, [id, API_KEY]);

  if (loading) {
    return (
      <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '40px' }}>
        <p style={{ color: '#aaa' }}>Loading series details...</p>
      </div>
    );
  }

  if (!series) {
    return (
      <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '40px' }}>
        <p style={{ color: '#ef4444' }}>Series details not found.</p>
        <button onClick={() => navigate(-1)} style={{ color: '#8b5cf6', background: 'none', border: 'none', cursor: 'pointer' }}>
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: '#0b0b0e', minHeight: '100vh', color: '#fff', padding: '30px 50px', fontFamily: 'sans-serif' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: '#8b5cf6', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px' }}
      >
        ← Back to Series
      </button>

      <div style={{ display: 'flex', gap: '35px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <img
          src={series.poster_path ? `https://image.tmdb.org/t/p/w500${series.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Poster'}
          alt={series.name}
          style={{ width: '280px', borderRadius: '14px', border: '1px solid #22222e', objectFit: 'cover' }}
        />

        <div style={{ flex: 1, maxWidth: '650px' }}>
          <h1 style={{ fontSize: '36px', margin: '0 0 10px', fontWeight: '800' }}>{series.name}</h1>
          <div style={{ color: '#f59e0b', fontWeight: 'bold', marginBottom: '15px' }}>⭐ {series.vote_average?.toFixed(1) || 'N/A'} / 10</div>
          <p style={{ color: '#aaa', fontSize: '14px', margin: '0 0 8px' }}><strong>First Air Date:</strong> {series.first_air_date || 'N/A'}</p>
          <p style={{ color: '#aaa', fontSize: '14px', margin: '0 0 8px' }}><strong>Seasons:</strong> {series.number_of_seasons || 'N/A'} | <strong>Episodes:</strong> {series.number_of_episodes || 'N/A'}</p>
          <h3 style={{ fontSize: '16px', margin: '15px 0 8px', color: '#eee' }}>Overview</h3>
          <p style={{ color: '#ccc', lineHeight: '1.6', fontSize: '14px', margin: 0 }}>{series.overview || 'No overview description available.'}</p>
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '15px', borderLeft: '4px solid #8b5cf6', paddingLeft: '10px' }}>Official Trailer</h2>
        {trailerKey ? (
          <div style={{ position: 'relative', maxWidth: '800px', width: '100%', paddingBottom: '45%', height: 0, borderRadius: '12px', overflow: 'hidden', border: '1px solid #22222e' }}>
            <iframe src={`https://www.youtube.com/embed/${trailerKey}`} title="Trailer" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }} allowFullScreen />
          </div>
        ) : (
          <p style={{ color: '#aaa' }}>Trailer not available.</p>
        )}
      </div>
    </div>
  );
}
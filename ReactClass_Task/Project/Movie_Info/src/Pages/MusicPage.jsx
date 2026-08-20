import React, { useState, useEffect } from 'react';

export default function MusicPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'favorites'

  // Safe LocalStorage Read
  useEffect(() => {
    try {
      const savedFavorites = JSON.parse(localStorage.getItem('favorite_music') || '[]');
      setFavorites(Array.isArray(savedFavorites) ? savedFavorites : []);
    } catch (e) {
      setFavorites([]);
    }
  }, []);

  // Toggle favorite function
  const toggleFavorite = (trackId) => {
    let updatedFavs;
    if (favorites.includes(trackId)) {
      updatedFavs = favorites.filter((id) => id !== trackId);
    } else {
      updatedFavs = [...favorites, trackId];
    }
    setFavorites(updatedFavs);
    localStorage.setItem('favorite_music', JSON.stringify(updatedFavs));
  };

  // Tracks list
  const tracks = [
    { id: 1, title: 'Vikram Title Track & BGM', movie: 'Vikram (2022)', youtubeId: 'OKBMCL-frPU' },
    { id: 2, title: 'Hukum - Badass BGM', movie: 'Jailer (2023)', youtubeId: 'szszvShX45k' },
    { id: 3, title: 'Badass Theme', movie: 'Leo (2023)', youtubeId: 'IqwIOlhfCak' },
    { id: 4, title: 'Vaathi Coming / Master BGM', movie: 'Master (2021)', youtubeId: 'v3smjiDu3-8' },
    { id: 5, title: 'The Real OG OST | The Greatest Of All Time | Thalapathy Vijay', movie: 'The Greatest of all Time (2025)', youtubeId: 's4Ccxw29S9s' },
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

  // Filtering Logic: Search Term + Active Tab
  const filteredTracks = tracks.filter((track) => {
    const matchesSearch =
      track.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      track.movie.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeTab === 'favorites') {
      return matchesSearch && favorites.includes(track.id);
    }
    return matchesSearch;
  });

  return (
    <div style={{ padding: '30px 50px', background: '#0f0f12', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif' }}>
      {/* Featured Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '25px',
          background: 'linear-gradient(135deg, #2b1055 0%, #101015 100%)',
          padding: '25px 30px',
          borderRadius: '12px',
          marginBottom: '30px',
          border: '1px solid #331f5c',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80"
          alt="Artist Profile"
          style={{
            width: '110px',
            height: '110px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid #a855f7',
            flexShrink: 0,
          }}
        />
        <div>
          <span
            style={{
              color: '#a855f7',
              fontWeight: 'bold',
              fontSize: '12px',
              letterSpacing: '1px',
              display: 'block',
              marginBottom: '4px',
            }}
          >
            FEATURED COMPOSER
          </span>
          <h1 style={{ fontSize: '32px', margin: '0 0 6px 0', fontWeight: '800', color: '#fff' }}>
            Anirudh Ravichander
          </h1>
          <p style={{ color: '#aaa', fontSize: '14px', margin: 0 }}>
            High-octane BGMs, Mass Elevation Tracks, and Blockbuster Soundtracks.
          </p>
        </div>
      </div>

      {/* Control Bar: Section Title + Filter Tabs + Search Bar */}
      <div
        style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px',
          marginBottom: '25px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <h2 style={{ fontSize: '22px', margin: 0, fontWeight: '700' }}>🔥 Anirudh BGM Hits</h2>

          {/* Filter Buttons */}
          <div style={{ display: 'flex', gap: '8px', background: '#18181c', padding: '4px', borderRadius: '20px', border: '1px solid #25252a' }}>
            <button
              onClick={() => setActiveTab('all')}
              style={{
                background: activeTab === 'all' ? '#a855f7' : 'transparent',
                color: '#fff',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '16px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              All Tracks
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              style={{
                background: activeTab === 'favorites' ? '#a855f7' : 'transparent',
                color: '#fff',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '16px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              Favorites ({favorites.length}) ❤️
            </button>
          </div>
        </div>

        {/* Search Bar Input */}
        <input
          type="text"
          placeholder="Search track or movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '10px 18px',
            borderRadius: '25px',
            border: '1px solid #333',
            background: '#18181c',
            color: '#fff',
            outline: 'none',
            fontSize: '14px',
            width: '280px',
          }}
        />
      </div>

      {/* Grid of YouTube Players */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '25px',
        }}
      >
        {filteredTracks.length > 0 ? (
          filteredTracks.map((track) => {
            const isFav = favorites.includes(track.id);
            return (
              <div
                key={track.id}
                style={{
                  background: '#18181c',
                  borderRadius: '10px',
                  padding: '15px',
                  border: '1px solid #25252a',
                  position: 'relative',
                }}
              >
                {/* Embedded YouTube Player */}
                <div
                  style={{
                    position: 'relative',
                    paddingBottom: '56.25%',
                    height: 0,
                    borderRadius: '8px',
                    overflow: 'hidden',
                    marginBottom: '12px',
                  }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${track.youtubeId}`}
                    title={track.title}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none',
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Track Details & Favorite Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', margin: '0 0 4px 0', fontWeight: 'bold' }}>
                      {track.title}
                    </h3>
                    <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>{track.movie}</p>
                  </div>

                  {/* Like / Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(track.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '20px',
                      padding: '0 0 0 10px',
                      outline: 'none',
                    }}
                    title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFav ? '❤️' : '🤍'}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p style={{ color: '#888', gridColumn: '1 / -1' }}>
            {activeTab === 'favorites'
              ? 'Kunai pani favorite track thapiyeko chhaina ❤️'
              : 'No matching tracks found.'}
          </p>
        )}
      </div>
    </div>
  );
}
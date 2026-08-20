import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './Components/Navbar';
import LandingPage from './Pages/LandingPage';
import Home from './Pages/Home';
import MovieDetails from './Pages/MovieDetails';
import WatchListPage from './Pages/WatchListPage';
import LoginPage from './Pages/LoginPage';
import RegistrationPage from './Pages/RegistrationPage';
import MoviesPage from './Pages/MoviesPage';
import SeriesPage from './Pages/SeriesPage';
import SeriesDetail from './Pages/SeriesDetail';
import MusicPage from './Pages/MusicPage';
import Footer from './Components/Footer'; 

export default function App() {
  const location = useLocation();

  // Hide site Navbar and Footer ONLY on initial Landing Page screen ("/")
  const isLandingPage = location.pathname === '/';

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      background: '#121214', 
      fontFamily: 'sans-serif', 
      color: '#fff' 
    }}>
      {/* Navbar shows on /home, /movies, /series, /watchlist, etc. */}
      {!isLandingPage && <Navbar />}

      <main style={{ flex: 1 }}>
        <Routes>
          {/* 1. Initial screen when app opens */}
          <Route path="/" element={<LandingPage />} />

          {/* 2. Main Dashboard showing your untouched Home component */}
          <Route path="/home" element={<Home />} />

          {/* Additional Routes */}
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/series/:id" element={<SeriesDetail />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<WatchListPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
        </Routes>
      </main>

      <ToastContainer position="bottom-right" autoClose={3000} theme="dark" />

      {!isLandingPage && <Footer />}
    </div>
  );
}
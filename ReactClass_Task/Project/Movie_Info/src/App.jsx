import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Toast Notification Import (Must import ToastContainer)
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components & Pages Import (Exact folder name match garnuhos)
import Navbar from './Components/Navbar';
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
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      background: '#121214', 
      fontFamily: 'sans-serif', 
      color: '#fff' 
    }}>
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area: flex: 1 le Footer lai sadhai bottom ma rakhtarachha */}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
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

      {/* Toast Notification */}
      <ToastContainer 
        position="bottom-right" 
        autoClose={3000} 
        theme="dark" 
      />

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
}
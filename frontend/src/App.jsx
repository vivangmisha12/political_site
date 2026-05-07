import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import SplashScreen from './components/SplashScreen';
import './styles/Global.css';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Leaders from './pages/Leaders';
import News from './pages/News';
import PressReleases from './pages/PressReleases';
import Interviews from './pages/Interviews';
import Speeches from './pages/Speeches';
import PhotoGallery from './pages/PhotoGallery';
import VideoGallery from './pages/VideoGallery';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Join from './pages/Join';
import PartyHistory from './pages/PartyHistory';
import PartyIdeology from './pages/PartyIdeology';
import PartyPresident from './pages/PartyPresident';

function App() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [showSplash, setShowSplash] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2200);

    return () => clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    const controlNavbar = () => {
      if (window.scrollY > 50) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="App">
      {!isAdminPage && (
        <div className={`nav-wrapper ${showNavbar ? 'active' : 'hidden'}`}>
          <Navbar />
        </div>
      )}

      <div 
        className="main-content" 
        style={{ 
          paddingTop: isAdminPage ? '0' : '104px', 
          background: 'white',
          minHeight: '100vh'
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/leaders" element={<Leaders />} />
          <Route path="/news" element={<News />} />
          <Route path="/press-releases" element={<PressReleases />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/photo-gallery" element={<PhotoGallery />} />
          <Route path="/video-gallery" element={<VideoGallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/join" element={<Join />} />
          <Route path="/party-history" element={<PartyHistory />} />
          <Route path="/party-ideology" element={<PartyIdeology />} />
          <Route path="/party-president" element={<PartyPresident />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>

      {!isAdminPage && <Footer />}
    </div>
  );
}

export default App;

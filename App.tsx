import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

// Simple scroll to top on route change component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const About: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center px-6">
    <div className="max-w-2xl text-center">
      <h1 className="text-4xl md:text-6xl font-black mb-8">ABOUT US</h1>
      <p className="text-lg md:text-xl font-serif italic leading-relaxed">
        We are a multidisciplinary design practice based in the void between digital and physical. We believe in structure, typography, and the emotional resonance of silence.
      </p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
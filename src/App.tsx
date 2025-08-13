import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PopupForm from './components/PopupForm';
import './App.css';
import './styles/Hero.css';
import './styles/animations.css';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after 2 seconds on first visit
    const timer = setTimeout(() => {
      const hasVisited = localStorage.getItem('powerCafeVisited');
      if (!hasVisited) {
        setShowPopup(true);
        localStorage.setItem('powerCafeVisited', 'true');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <AnimatePresence>
          {showPopup && (
            <PopupForm onClose={() => setShowPopup(false)} />
          )}
        </AnimatePresence>
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer onShowForm={() => setShowPopup(true)} />
      </div>
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OurSchool from './pages/OurSchool';
import Academics from './pages/Academics';
import PopupForm from './components/PopupForm';
import './App.css';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup immediately when website loads
    setShowPopup(true);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <Router>
      <div className={`App ${showPopup ? 'blur-background' : ''}`}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home onOpenPopup={() => setShowPopup(true)} />} />
          <Route path="/our-school" element={<OurSchool />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/events" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Events</h2></div>} />
          <Route path="/circulars" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Circulars</h2></div>} />
          <Route path="/newsletter" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Newsletter</h2></div>} />
          <Route path="/achievements" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Achievements</h2></div>} />
          <Route path="/academic-calendar" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Academic Calendar</h2></div>} />
          <Route path="/co-curricular" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Co-Curricular Activities</h2></div>} />
          <Route path="/club-activities" element={<div style={{padding: '50px', textAlign: 'center'}}><h2>Club Activities</h2></div>} />
        </Routes>
      </div>
      
      {showPopup && <PopupForm closePopup={closePopup} />}
    </Router>
  );
}

export default App;

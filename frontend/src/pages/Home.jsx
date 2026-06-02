import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { FaCalendarAlt, FaBullhorn, FaNewspaper, FaTrophy, FaCalendarCheck, FaRunning, FaUsers } from 'react-icons/fa';

const quickLinks = [
  { id: 1, title: 'Events', icon: <FaCalendarAlt />, path: '/events' },
  { id: 2, title: 'Circulars', icon: <FaBullhorn />, path: '/circulars' },
  { id: 3, title: 'Newsletter', icon: <FaNewspaper />, path: '/newsletter' },
  { id: 4, title: 'Achievements', icon: <FaTrophy />, path: '/achievements' },
  { id: 5, title: 'Academic Calendar', icon: <FaCalendarCheck />, path: '/academic-calendar' },
  { id: 6, title: 'Co-Curricular Activities', icon: <FaRunning />, path: '/co-curricular' },
  { id: 7, title: 'Club Activities', icon: <FaUsers />, path: '/club-activities' },
];

const Home = ({ onOpenPopup }) => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* FULL SCREEN HERO SECTION */}
      <div className="hero-section fade-in">
        <div className="book-overlay">
          <div className="book-pages-container">
            
            <div className="left-page-text">
              <h2 className="welcome-heading">Welcome</h2>
            </div>
            
            <div className="right-page-text">
              <h1 className="school-heading-btn" onClick={onOpenPopup} title="Click to open Registration Form">
                Archery Montessori School
              </h1>
              <h2 className="admissions-subheading">
                ADMISSIONS OPEN FOR 2026-2027
              </h2>
            </div>
            
          </div>
        </div>
      </div>

      {/* QUICK LINKS SECTION */}
      <div className="quick-links-section">
        <h2 className="section-heading">Quick Links</h2>
        <div className="quick-links-grid">
          {quickLinks.map(link => (
            <button key={link.id} className="quick-link-btn" onClick={() => navigate(link.path)}>
              <span className="quick-link-icon">{link.icon}</span>
              <span className="quick-link-title">{link.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

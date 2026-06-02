import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={scrollToTop}>
          Archery Montessori
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink to="/" onClick={scrollToTop} className={({ isActive }) => "nav-links" + (isActive ? " active" : "")}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/our-school" className={({ isActive }) => "nav-links" + (isActive ? " active" : "")}>
              Our School
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/academics" className={({ isActive }) => "nav-links" + (isActive ? " active" : "")}>
              Academics
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

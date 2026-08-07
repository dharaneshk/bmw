import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  // Smooth Scroll on Home Page OR Navigate to dedicated page
  const handleSectionNav = (e, targetPath, sectionId) => {
    closeMenu();
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(targetPath);
    }
  };

  return (
    <header className={`aesthetic-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-wrapper">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="bmw-emblem">
            <div className="quad top-left"></div>
            <div className="quad top-right"></div>
            <div className="quad bottom-left"></div>
            <div className="quad bottom-right"></div>
          </div>
          <div className="brand-text">
            <span className="title">BMW</span>
            <span className="subtitle">LUXURY MOTORS</span>
          </div>
        </Link>

        <nav className={`nav-links-container ${mobileOpen ? 'open' : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? 'aesthetic-link active' : 'aesthetic-link')}
            onClick={closeMenu}
            end
          >
            Home
          </NavLink>

          <NavLink 
            to="/models" 
            className={({ isActive }) => (isActive ? 'aesthetic-link active' : 'aesthetic-link')}
            onClick={(e) => handleSectionNav(e, '/models', 'models-section')}
          >
            Models
          </NavLink>

          <NavLink 
            to="/electric" 
            className={({ isActive }) => (isActive ? 'aesthetic-link active' : 'aesthetic-link')}
            onClick={(e) => handleSectionNav(e, '/electric', 'electric-section')}
          >
            <span className="badge-electric">i</span> Electric
          </NavLink>

          <NavLink 
            to="/configurator" 
            className={({ isActive }) => (isActive ? 'aesthetic-link active' : 'aesthetic-link')}
            onClick={(e) => handleSectionNav(e, '/configurator', 'configurator-section')}
          >
            Configurator
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/configurator" className="action-btn" onClick={closeMenu}>
            <span>BUILD YOURS</span>
          </Link>
          <button className={`mobile-burger ${mobileOpen ? 'active' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
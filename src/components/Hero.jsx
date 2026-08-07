import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="bmw-hero">
      <div className="hero-content">
        
        <h2>M PERFORMANCE</h2>
        <h1>THE ALL NEW BMW i7.</h1>
        <p>Experience the all-electric luxury sedan with unmatched comfort and innovation.</p>
        
        <div className="hero-buttons">
          {/* CarWale External Link Button */}
          <a 
            href="https://www.carwale.com/bmw-cars/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            Discover More
          </a>

          {/* Configurator Page Router Button */}
          <button 
            className="btn-secondary" 
            onClick={() => navigate('/configurator')}
          >
            Configure & Price
          </button>
        </div>
      </div>
    </div>
  );
}
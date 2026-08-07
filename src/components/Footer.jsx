import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="bmw-footer">
      <div className="footer-top">
        <div>
          <h4>Contact</h4>
          <p>Find a Dealer</p>
          <p>Request a Test Drive</p>
        </div>
        <div>
          <h4>About BMW</h4>
          <p>BMW Group</p>
          <p>Careers</p>
          <p>Sustainability</p>
        </div>
        <div>
          <h4>Experience</h4>
          <p>Connected Drive</p>
          <p>BMW Financial Services</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 BMW Clone. Built with React.js.</p>
      </div>
    </footer>
  );
}
import React, { useState } from 'react';
import './InquiryModal.css';

const PAINTS = [
  { name: 'Alpine White', hex: '#ffffff' },
  { name: 'Black Sapphire', hex: '#111111' },
  { name: 'Portimao Blue', hex: '#1c64d9' },
  { name: 'San Remo Green', hex: '#1d4d38' }
];

export default function InquiryModal({ car, isOpen, onClose }) {
  const [selectedColor, setSelectedColor] = useState(PAINTS[2]);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  if (!isOpen || !car) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>&times;</button>

        {!submitted ? (
          <div className="modal-content">
            <header className="modal-header">
              <span className="modal-badge">BMW RESERVATION INQUIRY</span>
              <h2>{car.name}</h2>
            </header>

            {/* Customization Options */}
            <div className="customization-section">
              <h4>1. CHOOSE COLOR VARIANT</h4>
              <p className="color-name">Selected: <span>{selectedColor.name}</span></p>
              <div className="color-swatches">
                {PAINTS.map((color) => (
                  <button
                    key={color.name}
                    className={`swatch ${selectedColor.name === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="inquiry-form">
              <h4>2. YOUR CONTACT DETAILS</h4>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <button type="submit" className="submit-inquiry-btn">
                CONFIRM RESERVATION INQUIRY
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h2>INQUIRY RECEIVED</h2>
            <p>Thank you, <strong>{formData.name}</strong>. Our BMW Sales Representative will contact you shortly regarding your <strong>{car.name}</strong> ({selectedColor.name} variant) reservation.</p>
            <button className="submit-inquiry-btn" onClick={handleReset}>CLOSE</button>
          </div>
        )}
      </div>
    </div>
  );
}
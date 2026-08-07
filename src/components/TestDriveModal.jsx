import React, { useState } from 'react';
import './TestDriveModal.css';

export default function TestDriveModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    vehicle: 'BMW 5 Series LWB',
    showroom: 'BMW KUN Exclusive - Coimbatore',
    date: '',
    timeSlot: '10:00 AM - 12:00 PM',
    name: '',
    phone: '',
    email: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  // Helper function to trigger date picker programmatically on click/focus
  const handleDateFocus = (e) => {
    try {
      e.target.showPicker();
    } catch (err) {
      // Fallback for older browsers
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content test-drive-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>

        <span className="modal-badge">BMW EXPERIENCE DRIVE</span>
        <h2>BOOK A TEST DRIVE</h2>
        <p className="modal-subtitle">Feel the pure driving pleasure at your nearest BMW dealership.</p>

        {submitted ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Test Drive Scheduled!</h3>
            <p>Our executive will contact you shortly to confirm your slot on <strong>{formData.date}</strong>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="test-drive-form">
            <div className="form-row">
              <div className="form-group">
                <label>1. SELECT VEHICLE & VARIANT</label>
                <select name="vehicle" value={formData.vehicle} onChange={handleChange}>
                  <option value="BMW 3 Series Gran Limousine">BMW 3 Series Gran Limousine</option>
                  <option value="BMW M340i xDrive">BMW M340i xDrive</option>
                  <option value="BMW 5 Series LWB">BMW 5 Series LWB</option>
                  <option value="BMW i5 M60 xDrive">BMW i5 M60 xDrive</option>
                  <option value="BMW 7 Series Sedan">BMW 7 Series Sedan</option>
                  <option value="BMW i7 M70 xDrive">BMW i7 M70 xDrive</option>
                </select>
              </div>

              <div className="form-group">
                <label>2. PREFERRED SHOWROOM</label>
                <select name="showroom" value={formData.showroom} onChange={handleChange}>
                  <option value="BMW KUN Exclusive - Coimbatore">BMW KUN Exclusive - Coimbatore</option>
                  <option value="BMW KUN Exclusive - Chennai">BMW KUN Exclusive - Chennai</option>
                  <option value="BMW Navnit Motors - Bengaluru">BMW Navnit Motors - Bengaluru</option>
                  <option value="BMW Infinity Cars - Mumbai">BMW Infinity Cars - Mumbai</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>3. PREFERRED DATE</label>
                <div className="date-input-container">
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    onClick={handleDateFocus}
                    onFocus={handleDateFocus}
                    className="custom-date-picker"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>4. TIME SLOT</label>
                <select name="timeSlot" value={formData.timeSlot} onChange={handleChange}>
                  <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                  <option value="12:00 PM - 02:00 PM">12:00 PM - 02:00 PM</option>
                  <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                  <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>5. YOUR CONTACT DETAILS</label>
              <div className="contact-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="submit-drive-btn">
              SCHEDULE TEST DRIVE
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
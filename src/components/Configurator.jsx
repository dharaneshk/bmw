import React, { useState } from 'react';
import './Configurator.css';

const PAINTS = [
  { name: 'Alpine White', hex: '#ffffff', price: 0 },
  { name: 'Black Sapphire', hex: '#111111', price: 650 },
  { name: 'Portimao Blue', hex: '#1c64d9', price: 650 },
  { name: 'San Remo Green', hex: '#1d4d38', price: 850 },
  { name: 'Dravit Grey', hex: '#4a4d52', price: 1500 }
];

const WHEELS = [
  { id: '18in', name: '18" V-Spoke Alloy Wheels', price: 0 },
  { id: '19in', name: '19" M Double-Spoke Bicolour', price: 1200 },
  { id: '20in', name: '20" M Aerodynamic Wheels', price: 2100 }
];

const PACKAGES = [
  { id: 'm-sport', name: 'M Sport Package', price: 3100 },
  { id: 'executive', name: 'Executive Premium Package', price: 2400 },
  { id: 'shadowline', name: 'Extended Shadowline Trim', price: 400 }
];

export default function Configurator() {
  const basePrice = 52000;
  const [selectedPaint, setSelectedPaint] = useState(PAINTS[2]); // Default Blue
  const [selectedWheels, setSelectedWheels] = useState(WHEELS[0]);
  const [selectedPackages, setSelectedPackages] = useState([]);

  // Toggle package checkbox selection
  const togglePackage = (pkg) => {
    if (selectedPackages.find((p) => p.id === pkg.id)) {
      setSelectedPackages(selectedPackages.filter((p) => p.id !== pkg.id));
    } else {
      setSelectedPackages([...selectedPackages, pkg]);
    }
  };

  // Calculate total dynamic price
  const packagesTotal = selectedPackages.reduce((sum, pkg) => sum + pkg.price, 0);
  const totalPrice = basePrice + selectedPaint.price + selectedWheels.price + packagesTotal;

  return (
    <div className="configurator-page">
      <header className="config-header">
        <h1>BUILD YOUR BMW 3 SERIES</h1>
        <p>Customize paints, wheels, and performance options in real-time.</p>
      </header>

      <div className="config-container">
        {/* Left Column: Dynamic Visualizer */}
        <div className="preview-section">
          <div className="car-stage" style={{ borderColor: selectedPaint.hex }}>
            <img 
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80" 
              alt="BMW Configurator Preview"
              className="car-preview-img"
            />
            <div className="paint-overlay" style={{ backgroundColor: selectedPaint.hex, opacity: 0.15 }}></div>
          </div>

          {/* Dynamic Summary Footer Box */}
          <div className="summary-box">
            <span className="summary-label">ESTIMATED TOTAL MSRP</span>
            <h2 className="total-price">${totalPrice.toLocaleString()}</h2>
            <button className="order-btn">ORDER YOUR SPEC</button>
          </div>
        </div>

        {/* Right Column: Customization Panel */}
        <div className="options-panel">
          {/* Paint Selector */}
          <section className="option-group">
            <h3>1. EXTERIOR COLOR</h3>
            <p className="selected-text">{selectedPaint.name} (+${selectedPaint.price})</p>
            <div className="paint-swatches">
              {PAINTS.map((paint) => (
                <button
                  key={paint.name}
                  className={`swatch-btn ${selectedPaint.name === paint.name ? 'active' : ''}`}
                  style={{ backgroundColor: paint.hex }}
                  onClick={() => setSelectedPaint(paint)}
                />
              ))}
            </div>
          </section>

          {/* Wheel Selector */}
          <section className="option-group">
            <h3>2. WHEELS & RIMS</h3>
            <div className="radio-list">
              {WHEELS.map((wheel) => (
                <div 
                  key={wheel.id}
                  className={`radio-card ${selectedWheels.id === wheel.id ? 'active' : ''}`}
                  onClick={() => setSelectedWheels(wheel)}
                >
                  <span>{wheel.name}</span>
                  <span className="price-tag">+{wheel.price === 0 ? 'Included' : `$${wheel.price}`}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Package Selector */}
          <section className="option-group">
            <h3>3. PACKAGES & TRIMS</h3>
            <div className="checkbox-list">
              {PACKAGES.map((pkg) => {
                const isChecked = !!selectedPackages.find((p) => p.id === pkg.id);
                return (
                  <div
                    key={pkg.id}
                    className={`checkbox-card ${isChecked ? 'active' : ''}`}
                    onClick={() => togglePackage(pkg)}
                  >
                    <span>{pkg.name}</span>
                    <span className="price-tag">+${pkg.price}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
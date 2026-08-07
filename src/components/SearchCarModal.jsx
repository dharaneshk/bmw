import React, { useState } from 'react';
import './SearchCarModal.css';

const ALL_CARS = [
  {
    id: '330li',
    series: '3 Series',
    name: 'BMW 330Li M Sport',
    price: '₹62,70,000',
    engine: '2.0L TwinPower Turbo Petrol',
    power: '258 hp | 400 Nm',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/198567/3-series-exterior-left-front-three-quarter.jpeg?isig=0&q=80'
  },
  {
    id: '320ld',
    series: '3 Series',
    name: 'BMW 320Ld M Sport',
    price: '₹64,20,000',
    engine: '2.0L TwinPower Turbo Diesel',
    power: '190 hp | 400 Nm',
    image: 'https://imgd.aeplcdn.com/600x337/n/rpqv7fb_1823391.jpg?q=80'
  },
  {
    id: 'm340i',
    series: '3 Series',
    name: 'BMW M340i xDrive',
    price: '₹74,90,000',
    engine: '3.0L Straight-6 Turbo Petrol',
    power: '374 hp | 500 Nm',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/135697/m340i-exterior-right-front-three-quarter-5.png?isig=0&q=80'
  },
  {
    id: '530li',
    series: '5 Series',
    name: 'BMW 530Li M Sport (LWB)',
    price: '₹72,90,000',
    engine: '2.0L Turbo Petrol + 48V Hybrid',
    power: '258 hp | 400 Nm',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/175183/5-series-exterior-right-front-three-quarter-95.png?isig=0&q=80'
  },
  {
    id: 'i5',
    series: '5 Series',
    name: 'BMW i5 M60 xDrive',
    price: '₹1,19,50,000',
    engine: '100% Electric (Dual Motor)',
    power: '601 hp | 820 Nm',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/174353/i5-exterior-right-front-three-quarter-6.png?isig=0&q=80'
  },
  {
    id: '740i',
    series: '7 Series',
    name: 'BMW 740i M Sport',
    price: '₹1,81,00,000',
    engine: '3.0L Inline-6 Turbo Petrol',
    power: '380 hp | 520 Nm',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/132513/7-series-exterior-right-front-three-quarter-4.png?isig=0&q=80'
  },
  {
    id: 'i7',
    series: '7 Series',
    name: 'BMW i7 M70 xDrive',
    price: '₹2,50,00,000',
    engine: '100% All-Electric AWD',
    power: '650 hp | 1015 Nm',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRph9Vaf1AA8pArDp_RoRWnJ1sPVJHDiYgLJYPVC8w2tQ&s=10'
  }
];

export default function SearchCarModal({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredCars = ALL_CARS.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.series.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.engine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-modal-overlay">
      <div className="search-modal-container">
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <h2>FIND YOUR BMW</h2>
        <p className="subtitle">Type model name, series, or fuel type to view variants & pricing.</p>

        {/* Search Input */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Type model (e.g. 3 Series, M340i, 740i, i7)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm('')}>Clear</button>
          )}
        </div>

        {/* Dynamic Variants Grid Result */}
        <div className="search-results-grid">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <div key={car.id} className="search-car-card">
                <img src={car.image} alt={car.name} className="search-car-img" />
                <div className="search-car-info">
                  <span className="series-tag">{car.series}</span>
                  <h3>{car.name}</h3>
                  <p className="specs-text">{car.engine} • {car.power}</p>
                  <p className="price-text">{car.price}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No BMW models match your search term "{searchTerm}".</p>
          )}
        </div>
      </div>
    </div>
  );
}
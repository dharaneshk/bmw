import React, { useState } from 'react';
import './Model.css';
import InquiryModal from './InquiryModal';
import TestDriveModal from './TestDriveModal';

const SERIES_DATA = {
  '3-series': {
    title: 'BMW 3 SERIES',
    subtitle: 'The Definitive Sports Sedan',
    models: [
      {
        id: '330li',
        name: 'BMW 330Li M Sport (Gran Limousine)',
        engine: '2.0L TwinPower Turbo Petrol',
        power: '258 hp | 400 Nm',
        price: '₹62,70,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/198567/3-series-exterior-left-front-three-quarter.jpeg?isig=0&q=80',
        description: 'Long wheelbase luxury combined with signature M Sport dynamic agility.'
      },
      {
        id: '320ld',
        name: 'BMW 320Ld M Sport (Gran Limousine)',
        engine: '2.0L TwinPower Turbo Diesel',
        power: '190 hp | 400 Nm',
        price: '₹64,20,000',
        image: 'https://imgd.aeplcdn.com/600x337/n/rpqv7fb_1823391.jpg?q=80',
        description: 'Torque-rich diesel efficiency packed with ultra-spacious rear executive comfort.'
      },
      {
        id: 'm340i',
        name: 'BMW M340i xDrive',
        engine: '3.0L Straight-6 Turbo Petrol',
        power: '374 hp | 500 Nm',
        price: '₹74,90,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/135697/m340i-exterior-right-front-three-quarter-5.png?isig=0&q=80',
        description: 'Pure M performance, Intelligent AWD, and 0-100 km/h in just 4.4 seconds.'
      }
    ]
  },
  '5-series': {
    title: 'BMW 5 SERIES',
    subtitle: 'The Business Express Redefined',
    models: [
      {
        id: '530li',
        name: 'BMW 530Li M Sport (LWB)',
        engine: '2.0L Turbo Petrol + 48V Mild Hybrid',
        power: '258 hp | 400 Nm',
        price: '₹72,90,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/175183/5-series-exterior-right-front-three-quarter-95.png?isig=0&q=80',
        description: 'First-ever Long Wheelbase 5 Series in India featuring BMW Curved Display & Interaction Bar.'
      },
      {
        id: 'i5',
        name: 'BMW i5 M60 xDrive',
        engine: '100% Electric (Dual Motor)',
        power: '601 hp | 820 Nm',
        price: '₹1,19,50,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/174353/i5-exterior-right-front-three-quarter-6.png?isig=0&q=80',
        description: 'All-electric executive power beast accelerating 0-100 km/h in 3.8 seconds.'
      },
      {
        id: 'bmw 520d',
        name: 'BMW 520d Luxury Line',
        engine: '2.0L TwinPower Turbo Diesel',
        power: '190 hp | 400 Nm',
        price: '₹68,90,000',
        image: 'https://imgd.aeplcdn.com/370x208/n/e1qiceb_1758021.jpg?q=80',
        description: 'Refined executive diesel sedan offering supreme comfort and long-distance driving dynamics.'
      }
    ]
  },
  '7-series': {
    title: 'BMW 7 SERIES',
    subtitle: 'The Pinnacle of Pure Luxury',
    models: [
      {
        id: '740i',
        name: 'BMW 740i M Sport',
        engine: '3.0L Inline-6 Turbo Petrol',
        power: '380 hp | 520 Nm',
        price: '₹1,81,00,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/132513/7-series-exterior-right-front-three-quarter-4.png?isig=0&q=80',
        description: 'Iconic illuminated Kidney Grille, Executive Lounge Seating, and 31-inch 8K Theatre Screen.'
      },
      {
        id: '740d',
        name: 'BMW 740d M Sport',
        engine: '3.0L Inline-6 Diesel',
        power: '286 hp | 650 Nm',
        price: '₹1,84,00,000',
        image: 'https://imgd.aeplcdn.com/272x153/n/cw/ec/137875/i7-exterior-right-front-three-quarter-9.png?isig=0&q=80',
        description: 'Unmatched long-distance cruising refinement with massive 650Nm pull.'
      },
      {
        id: 'i7-m70',
        name: 'BMW i7 M70 xDrive',
        engine: '100% All-Electric AWD',
        power: '650 hp | 1015 Nm',
        price: '₹2,50,00,000',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRph9Vaf1AA8pArDp_RoRWnJ1sPVJHDiYgLJYPVC8w2tQ&s=10',
        description: 'The most powerful electric BMW sedan ever made.'
      }
    ]
  },
  'm-series': { // Key changed to lowercase 'm-series'
    title: 'M PERFORMANCE',
    subtitle: 'Born on the Racetrack, Built for the Road',
    models: [
      {
        id: 'M2',
        name: 'BMW M2 Coupe',
        engine: '3.0L TwinPower Turbo Inline-6',
        power: '460 hp | 550 Nm',
        price: '₹99,90,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/150125/m2-exterior-right-front-three-quarter-3.png?isig=0&q=80',
        description: 'Compact high-performance sports car with classic rear-wheel drive agility.'
      },
      {
        id: 'M4',
        name: 'BMW M4 Competition xDrive',
        engine: '3.0L TwinPower Turbo Petrol',
        power: '510 hp | 650 Nm',
        price: '₹1,53,00,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/176129/m4-exterior-right-front-three-quarter-4.png?isig=0&q=80',
        description: 'Unmatched track capability, aggressive styling, and intelligent AWD precision.'
      },
      {
        id: 'M5',
        name: 'BMW M5 Competition',
        engine: '4.4L Twin-Turbo V8',
        power: '625 hp | 750 Nm',
        price: '₹1,99,00,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/192747/m5-exterior-right-front-three-quarter-11.png?isig=0&q=80',
        description: 'The ultimate high-performance executive sedan delivering extreme V8 power.'
      },
      {
        id: 'M440i',
        name: 'BMW M440i Gran Coupe',
        engine: '3.0L Turbo Petrol + mild hybrid',
        power: '374 hp | 500 Nm',
        price: '₹78,50,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/221188/m440i-exterior-right-front-three-quarter-17.jpeg?isig=0&q=80',
        description: 'Sleek 4-door coupe styling paired with M performance driving dynamics.'
      },
      {
        id: 'M8',
        name: 'BMW M8 Competition Coupe',
        engine: '4.4L Twin-Turbo V8',
        power: '625 hp | 750 Nm',
        price: '₹2,44,00,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/47278/m8-exterior-right-front-three-quarter-3.png?isig=0&q=80',
        description: 'The flagship luxury grand tourer with supercar performance.'
      }
    ]
  }
};

export default function Model() {
  const [activeSeries, setActiveSeries] = useState('3-series');
  const [selectedCarForInquiry, setSelectedCarForInquiry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);

  const currentSeries = SERIES_DATA[activeSeries];

  const handleInquireClick = (car) => {
    setSelectedCarForInquiry(car);
    setIsModalOpen(true);
  };

  return (
    <div className="models-page">
      
      {/* ================= PROMINENT TEST DRIVE SECTION ================= */}
      <section className="find-your-bmw-section">
        <h2 className="section-title">Find your BMW.</h2>
        
        <div className="single-testdrive-container">
          <div className="testdrive-action-card" onClick={() => setIsTestDriveOpen(true)}>
            <div className="bmw-icon-wrapper">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 12 10s-6.7.6-8.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <circle cx="17" cy="17" r="2" />
                <path d="M5 10l1.5-4.5C6.8 4.6 7.6 4 8.5 4h7c.9 0 1.7.6 2 1.5L19 10" />
                <circle cx="18" cy="6" r="3" strokeWidth="1.4"/>
                <path d="M20 8l2.5 2.5" strokeWidth="1.4"/>
              </svg>
            </div>
            <h3>Book a test drive.</h3>
            <button className="bmw-outline-btn">Request a test drive</button>
          </div>
        </div>
      </section>

      <hr className="bmw-divider" />

      {/* ================= EXPLORE THE RANGE SECTION ================= */}
      <header className="models-header">
        <span className="section-badge">BMW MODEL FLEET</span>
        <h1>EXPLORE THE RANGE</h1>
        <p>Select a series to discover variants, performance specs, and pricing.</p>
      </header>

      {/* Series Selector Buttons - Added M SERIES Button Here! */}
      <div className="series-tabs">
        <button
          className={`tab-btn ${activeSeries === '3-series' ? 'active' : ''}`}
          onClick={() => setActiveSeries('3-series')}
        >
          3 SERIES
        </button>
        <button
          className={`tab-btn ${activeSeries === '5-series' ? 'active' : ''}`}
          onClick={() => setActiveSeries('5-series')}
        >
          5 SERIES
        </button>
        <button
          className={`tab-btn ${activeSeries === '7-series' ? 'active' : ''}`}
          onClick={() => setActiveSeries('7-series')}
        >
          7 SERIES
        </button>
        <button
          className={`tab-btn ${activeSeries === 'm-series' ? 'active' : ''}`}
          onClick={() => setActiveSeries('m-series')}
        >
          M SERIES
        </button>
      </div>

      {/* Current Series Title */}
      <div className="series-title-container">
        <h2>{currentSeries.title}</h2>
        <p>{currentSeries.subtitle}</p>
      </div>

      {/* Variants Grid List */}
      <div className="variants-grid">
        {currentSeries.models.map((car) => (
          <div key={car.id} className="variant-card">
            <div className="card-image-box">
              <img src={car.image} alt={car.name} className="variant-img" />
              <span className="price-badge">Starting {car.price}</span>
            </div>

            <div className="card-body">
              <h3>{car.name}</h3>
              <p className="description">{car.description}</p>

              <div className="specs-list">
                <div className="spec-item">
                  <span className="label">ENGINE:</span>
                  <span className="val">{car.engine}</span>
                </div>
                <div className="spec-item">
                  <span className="label">OUTPUT:</span>
                  <span className="val">{car.power}</span>
                </div>
              </div>

              <button 
                className="inquire-btn"
                onClick={() => handleInquireClick(car)}
              >
                INQUIRE FOR RESERVATION
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reservation & Color Customization Modal */}
      <InquiryModal
        car={selectedCarForInquiry}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Test Drive Reservation Modal */}
      <TestDriveModal
        isOpen={isTestDriveOpen}
        onClose={() => setIsTestDriveOpen(false)}
      />
    </div>
  );
}
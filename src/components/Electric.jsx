import React, { useState } from 'react';
import './Electric.css';
import InquiryModal from './InquiryModal';

const ELECTRIC_SERIES_DATA = {
  'i4-series': {
    title: 'BMW i4 SERIES',
    subtitle: 'All-Electric Gran Coupé Dynamics',
    models: [
      {
        id: 'i4-edrive40',
        name: 'BMW i4 eDrive40 M Sport',
        range: '590 km',
        acceleration: '5.7s (0-100 km/h)',
        power: '340 hp | 430 Nm',
        price: '₹72,50,000',
        image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/109123/i4-exterior-right-front-three-quarter-2.png?isig=0&q=80',
        description: 'Aerodynamic Gran Coupé elegance paired with long-range electric efficiency.'
      },
      {
        id: 'i4-m50',
        name: 'BMW i4 M50 xDrive',
        range: '521 km',
        acceleration: '3.9s (0-100 km/h)',
        power: '544 hp | 795 Nm',
        price: '₹89,90,000',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDTHYxBIoGRHSXXhQiFOm4tY2xwYQs08ND-qS9WBBKcA&s=10',
        description: 'First-ever purely electric performance car from BMW M GmbH with dual-motor AWD.'
      }
    ]
  },
  'ix-series': {
    title: 'BMW iX SERIES',
    subtitle: 'Pioneering Electric Luxury SAV',
    models: [
      {
        id: 'ix-xdrive40',
        name: 'BMW iX xDrive40',
        range: '425 km',
        acceleration: '6.1s (0-100 km/h)',
        power: '326 hp | 630 Nm',
        price: '₹1,21,00,000',
        image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/iX/11610/1784196869746/front-left-side-47.jpg?tr=w-664',
        description: 'Monolithic design, Shy Tech innovations, and luxury lounge interior.'
      },
      {
        id: 'ix-xdrive50',
        name: 'BMW iX xDrive50',
        range: '635 km',
        acceleration: '4.6s (0-100 km/h)',
        power: '523 hp | 765 Nm',
        price: '₹1,40,00,000',
        image: 'https://stimg.cardekho.com/images/car-images/930x620/BMW/iX1/12364/1737969550240/223_SKYSCRAPER-GREY-METALLIC_4f5858.jpg',
        description: 'Ultra-long range electric SAV engineered for seamless intercity touring.'
      }
    ]
  },
  'i7-series': {
    title: 'BMW i7 SERIES',
    subtitle: 'The Pinnacle of Electric Luxury Mobility',
    models: [
      {
        id: 'i7-xdrive60',
        name: 'BMW i7 xDrive60 Excellence',
        range: '625 km',
        acceleration: '4.7s (0-100 km/h)',
        power: '544 hp | 745 Nm',
        price: '₹2,13,00,000',
        image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/i7/11281/1762777364233/front-left-side-47.jpg?impolicy=resize&imwidth=360',
        description: 'Featuring 31-inch 8K BMW Theatre Screen, Executive Lounge Seating, and crystal headlights.'
      },
      {
        id: 'iX1',
        name: 'BMW iX1',
        range: '560 km',
        acceleration: '3.7s (0-100 km/h)',
        power: '650 hp | 1015 Nm',
        price: '₹2,50,00,000',
        image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/iX1/12364/1762778048040/front-left-side-47.jpg?impolicy=resize&imwidth=360',
        description: 'The most powerful flagship electric BMW luxury sedan ever built.'
      }
    ]
  }
};

export default function Electric() {
  const [activeEvSeries, setActiveEvSeries] = useState('i4-series');
  const [selectedEvForInquiry, setSelectedEvForInquiry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentEvSeries = ELECTRIC_SERIES_DATA[activeEvSeries];

  const handleInquireClick = (car) => {
    setSelectedEvForInquiry(car);
    setIsModalOpen(true);
  };

  return (
    <div className="electric-page">
      <header className="electric-hero">
        <span className="electric-badge">BMW i ELECTRIC FLEET</span>
        <h1>THE FUTURE IS ELECTRIC</h1>
        <p>Zero emissions. Pure electric performance. Unrivaled luxury.</p>
      </header>

      {/* EV Series Tabs */}
      <div className="ev-tabs">
        <button
          className={`ev-tab-btn ${activeEvSeries === 'i4-series' ? 'active' : ''}`}
          onClick={() => setActiveEvSeries('i4-series')}
        >
          BMW i4
        </button>
        <button
          className={`ev-tab-btn ${activeEvSeries === 'ix-series' ? 'active' : ''}`}
          onClick={() => setActiveEvSeries('ix-series')}
        >
          BMW iX
        </button>
        <button
          className={`ev-tab-btn ${activeEvSeries === 'i7-series' ? 'active' : ''}`}
          onClick={() => setActiveEvSeries('i7-series')}
        >
          BMW i7
        </button>
      </div>

      {/* Series Title Banner */}
      <div className="ev-series-title">
        <h2>{currentEvSeries.title}</h2>
        <p>{currentEvSeries.subtitle}</p>
      </div>

      {/* EV Variants Cards */}
      <div className="ev-grid">
        {currentEvSeries.models.map((car) => (
          <div key={car.id} className="ev-card">
            <div className="ev-card-image">
              <img src={car.image} alt={car.name} />
              <span className="price-tag">Starting {car.price}</span>
            </div>

            <div className="ev-card-content">
              <h3>{car.name}</h3>
              <p className="ev-desc">{car.description}</p>

              <div className="ev-specs-grid">
                <div className="spec-box">
                  <span className="label">WLTP RANGE</span>
                  <span className="value">{car.range}</span>
                </div>
                <div className="spec-box">
                  <span className="label">ACCELERATION</span>
                  <span className="value">{car.acceleration}</span>
                </div>
                <div className="spec-box">
                  <span className="label">OUTPUT</span>
                  <span className="value">{car.power}</span>
                </div>
              </div>

              <button 
                className="ev-inquire-btn"
                onClick={() => handleInquireClick(car)}
              >
                INQUIRE FOR RESERVATION
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Color Variant & Reservation Popup */}
      <InquiryModal
        car={selectedEvForInquiry}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
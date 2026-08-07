import React, { useState } from 'react';
import './BMWShowcase.css';

const bmwFleetData = {
  Petrol: [
    {
      id: 'p1',
      name: 'BMW 2 Series Gran Coupe',
      tagline: 'Compact Luxury & Sportiness',
      description: 'The BMW 2 Series Gran Coupe combines frameless doors, dynamic exterior proportions, and low-slung agility. Powered by BMW TwinPower Turbo petrol technology, it delivers quick throttle response, tight urban cornering, and modern digital connectivity.',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo I4', power: '178 HP', acceleration: '0-100 in 7.1s', topSpeed: '233 km/h' },
      variants: ['220i M Sport', '220i M Sport Pro']
    },
    {
      id: 'p2',
      name: 'BMW 3 Series Gran Limousine',
      tagline: 'Iconic Executive Sports Sedan',
      description: 'Engineered with an extended wheelbase for increased rear legroom, the 3 Series Gran Limousine blends class-leading rear-wheel-drive dynamics with a dual curved glass display and executive interior ambient lighting.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L / 3.0L Turbo', power: '258 - 374 HP', acceleration: '0-100 in 4.4s', topSpeed: '250 km/h' },
      variants: ['330Li M Sport', '330Li Iconic Edition', 'M340i xDrive']
    },
    {
      id: 'p3',
      name: 'BMW 5 Series LWB',
      tagline: 'The Ultimate Business Class Sedan',
      description: 'Featuring the signature BMW Interaction Bar, long-wheelbase rear lounge proportions, and a 48V mild-hybrid turbocharged petrol engine, the 5 Series offers executive ride comfort with next-gen automated driving assist.',
      image: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo I4 Mild-Hybrid', power: '258 HP', acceleration: '0-100 in 6.5s', topSpeed: '250 km/h' },
      variants: ['530Li M Sport']
    },
    {
      id: 'p4',
      name: 'BMW X5 xDrive40i',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark among Sports Activity Vehicles, featuring two-axle adaptive air suspension, intelligent xDrive AWD, and an illuminated kidney grille driven by a smooth mild-hybrid six-cylinder inline petrol engine.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Turbo Inline-6', power: '381 HP', acceleration: '0-100 in 5.4s', topSpeed: '243 km/h' },
      variants: ['xDrive40i xLine', 'xDrive40i M Sport']
    },
    {
      id: 'p5',
      name: 'BMW M5 Sedan',
      tagline: 'High-Performance Hybrid Motorsport',
      description: 'The pinnacle of BMW M track capability. Pairing a high-revving 4.4L Twin-Turbo V8 with an electric motor drive system, the M5 delivers hyper-car acceleration alongside refined four-door comfort.',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '4.4L V8 Plug-in Hybrid', power: '727 HP', acceleration: '0-100 in 3.5s', topSpeed: '305 km/h' },
      variants: ['M5 Standard', 'M5 Competition Package']
    }
  ],
  Diesel: [
    {
      id: 'd1',
      name: 'BMW X1 sDrive18d',
      tagline: 'Versatile Compact Luxury SAV',
      description: 'Delivering exceptional long-distance fuel efficiency and linear high-torque performance, the BMW X1 Diesel is tailored for urban agility, high seating position, and weekend road trips.',
      image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo Diesel', power: '150 HP', acceleration: '0-100 in 8.9s', topSpeed: '210 km/h' },
      variants: ['sDrive18d M Sport']
    },
    {
      id: 'd2',
      name: 'BMW 320Ld Gran Limousine',
      tagline: 'Long-Distance Chauffeured Sedan',
      description: 'Merges high cruising efficiency with long-wheelbase legroom, acoustic glass insulation, Harman Kardon surround audio system, and refined BMW turbodiesel highway performance.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo Diesel', power: '190 HP', acceleration: '0-100 in 7.6s', topSpeed: '235 km/h' },
      variants: ['320Ld M Sport', '320Ld M Sport Pro']
    },
    {
      id: 'd3',
      name: 'BMW X3 xDrive20d',
      tagline: 'Mid-Size Luxury All-Rounder',
      description: 'An all-wheel-drive luxury SUV designed for continuous long-range diesel cruising, featuring Vernasca leather seats, panoramic glass roof, and versatile rear cargo space.',
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo Diesel', power: '190 HP', acceleration: '0-100 in 7.9s', topSpeed: '213 km/h' },
      variants: ['xDrive20d M Sport', 'xDrive20d Luxury Line']
    },
    {
      id: 'd4',
      name: 'BMW X7 xDrive40d',
      tagline: 'Flagship 7-Seater Luxury SAV',
      description: 'The ultimate 3-row luxury flagship SAV. Features commanding presence, Sky Lounge panoramic roof, two-axle air suspension, and effortless six-cylinder diesel torque for heavy towing and cruising.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Inline-6 Diesel', power: '340 HP', acceleration: '0-100 in 6.1s', topSpeed: '245 km/h' },
      variants: ['xDrive40d M Sport', 'xDrive40d DPE Signature']
    },
    {
      id: 'd5',
      name: 'BMW 7 Series 740d xDrive',
      tagline: 'Pinnacle of Diesel Luxury',
      description: 'Highlighted by Swarovski crystal headlights, Executive Lounge seating, and an optional 31.3-inch 8K BMW Theatre Screen, the 740d offers whisper-quiet long-range touring.',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Inline-6 Diesel', power: '313 HP', acceleration: '0-100 in 5.8s', topSpeed: '250 km/h' },
      variants: ['740d M Sport', '740d Design Pure Excellence']
    }
  ],
  Electric: [
    {
      id: 'e1',
      name: 'BMW iX1 xDrive30',
      tagline: 'Compact Electric SAV',
      description: 'A fully electric SUV equipped with dual electric motor AWD, instant acceleration torque, and up to 440 km range on a single charge. Supports high-power DC fast charging up to 130 kW.',
      image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80',
      specs: { powertrain: 'Dual Electric Motors', power: '313 HP', range: 'up to 440 km', fastCharge: '10-80% in 29m' },
      variants: ['iX1 xDrive30 M Sport']
    },
    {
      id: 'e2',
      name: 'BMW i4 Gran Coupe',
      tagline: 'All-Electric Four-Door Gran Coupe',
      description: 'Delivering classic rear-wheel drive handling with zero local emissions. Features smooth aerodynamic lines, low center-of-gravity cornering, and up to 590 km range.',
      image: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=1000&q=80',
      specs: { powertrain: 'Single / Dual Motor', power: '286 - 544 HP', range: '483 - 590 km', fastCharge: '10-80% in 31m' },
      variants: ['i4 eDrive35', 'i4 eDrive40 M Sport', 'i4 M50 xDrive']
    },
    {
      id: 'e3',
      name: 'BMW iX SAV',
      tagline: 'Next-Gen Electric Visionary',
      description: 'Constructed around a Carbon Cage spaceframe with self-healing front grille panels, eco-friendly interior craftsmanship, and up to 630 km zero-emission driving range.',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
      specs: { powertrain: 'Dual Electric Motors', power: '326 - 619 HP', range: 'up to 630 km', fastCharge: '10-80% in 35m' },
      variants: ['iX xDrive40', 'iX xDrive50 Sport', 'iX M60']
    },
    {
      id: 'e4',
      name: 'BMW i7 Luxury Sedan',
      tagline: 'Flagship All-Electric Luxury',
      description: 'Representing BMW’s ultimate vision for electric mobility. Combines automatic doors, rear executive lounge seats, multi-sensory BMW IconicSounds, and a 31.3-inch 8K Theatre Screen.',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
      specs: { powertrain: 'Single / Dual Motor', power: '449 - 650 HP', range: '560 - 625 km', fastCharge: '10-80% in 34m' },
      variants: ['i7 eDrive50', 'i7 xDrive60 M Sport', 'i7 M70 xDrive']
    }
  ]
};

export default function BMWShowcase() {
  const [selectedFuel, setSelectedFuel] = useState('Petrol');
  const activeCarsList = bmwFleetData[selectedFuel];

  return (
    <div className="bmw-app-wrapper">
      <header className="bmw-header">
        <span className="brand-subtitle">SHEER DRIVING PLEASURE</span>
        <h1 className="brand-title">BMW FLEET SHOWCASE</h1>
        <p className="category-counter">Showing all {activeCarsList.length} {selectedFuel} models</p>
      </header>

      {/* Powertrain Filter Nav Tabs */}
      <nav className="fuel-nav">
        {Object.keys(bmwFleetData).map((fuel) => (
          <button
            key={fuel}
            onClick={() => setSelectedFuel(fuel)}
            className={`fuel-btn ${selectedFuel === fuel ? 'active' : ''}`}
          >
            {fuel.toUpperCase()} CARS ({bmwFleetData[fuel].length})
          </button>
        ))}
      </nav>

      {/* Renders ALL cars in the selected Fuel Category */}
      <div className="cars-vertical-list">
        {activeCarsList.map((car) => (
          <div key={car.id} className="car-split-card">
            
            {/* LEFT SIDE: Image Frame */}
            <div className="card-left-image">
              <img src={car.image} alt={car.name} className="car-img" />
              <div className="image-vignette" />
              <span className="fuel-tag">{selectedFuel}</span>
            </div>

            {/* RIGHT SIDE: Model Paragraph & Specs */}
            <div className="card-right-details">
              <span className="car-tagline">{car.tagline}</span>
              <h2 className="car-title">{car.name}</h2>

              {/* Generated Paragraph */}
              <div className="para-box">
                <span className="box-heading">MODEL OVERVIEW</span>
                <p className="car-description">{car.description}</p>
              </div>

              {/* Key Specs */}
              <div className="specs-grid">
                {Object.entries(car.specs).map(([key, val]) => (
                  <div key={key} className="spec-box">
                    <span className="spec-key">{key.toUpperCase()}</span>
                    <span className="spec-val">{val}</span>
                  </div>
                ))}
              </div>

              {/* Variants Badges */}
              <div className="variants-box">
                <span className="box-heading">AVAILABLE VARIANTS</span>
                <div className="variants-row">
                  {car.variants.map((variant, idx) => (
                    <span key={idx} className="variant-pill">
                      <span className="pill-dot" />
                      {variant}
                    </span>
                  ))}
                </div>
              </div>

              <button className="build-btn">EXPLORE & CONFIGURE {car.name.toUpperCase()}</button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
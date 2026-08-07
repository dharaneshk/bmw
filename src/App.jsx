import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Model from './components/Model';
import Electric from './components/Electric';
import Configurator from './components/Configurator';
import Footer from './components/Footer';
import './App.css';

// Full Single-Page Scroll View (Home Page)
const ScrollableHomePage = () => (
  <>
    <section id="hero-section"><Hero /></section>
    <section id="models-section"><Model /></section>
    <section id="electric-section"><Electric /></section>
    <section id="configurator-section"><Configurator /></section>
  </>
);

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <main className="main-content">
          <Routes>
            {/* Home Page: Ellam stacked-a irukum (Scroll panni paakalam) */}
            <Route path="/" element={<ScrollableHomePage />} />

            {/* Separate Pages (Direct Click Routing) */}
            <Route path="/models" element={<Model />} />
            <Route path="/electric" element={<Electric />} />
            <Route path="/configurator" element={<Configurator />} />
            <Route path="/visit-online" element={<ScrollableHomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
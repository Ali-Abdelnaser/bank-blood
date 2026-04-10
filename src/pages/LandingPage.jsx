import React from 'react';
import heroImg from '../assets/hero.png';

const LandingPage = ({ onLoginClick, onAboutClick }) => {
  return (
    <div className="fade-in">
      <nav className="navbar glass-card">
        <div className="logo">
          <span className="dot"></span>
          Bank<span>Blood</span>
        </div>
        <div className="nav-links">
          <button className="btn-primary" onClick={onLoginClick}>Admin Portal</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1>Smart IoT Blood <span>Fridge</span> System</h1>
          <p>The future of critical blood storage. Integrated with ESP32 sensors for real-time safety and intelligent inventory management.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onLoginClick}>Admin Dashboard</button>
            <button className="btn-secondary" onClick={onAboutClick}>About Us</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="image-wrapper glass-card">
            <img src={heroImg} alt="Smart Fridge" />
          </div>
        </div>
      </main>

      <section id="features" className="features-grid">
        <div className="feature-card glass-card">
          <div className="feat-icon">🌐</div>
          <h3>IoT Telemetry</h3>
          <p>Continuous monitoring of temperature stability and door security via smart hardware integration.</p>
        </div>
        <div className="feature-card glass-card">
          <div className="feat-icon">🧬</div>
          <h3>Life Tracking</h3>
          <p>Intelligent expiration engine ensuring every blood bag is stored within its 42-day viability window.</p>
        </div>
        <div className="feature-card glass-card">
          <div className="feat-icon">🛡️</div>
          <h3>Admin Security</h3>
          <p>Encrypted portal for authorized medical personnel to manage inventory and monitor health vitals.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

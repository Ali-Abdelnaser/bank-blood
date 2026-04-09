import React from 'react';
import heroImg from '../assets/hero.png';

const LandingPage = ({ onLoginClick }) => {
  return (
    <div className="fade-in">
      <nav className="navbar glass-card">
        <div className="logo">
          <span className="dot"></span>
          Bank<span>Blood</span>
        </div>
        <div className="nav-links">
          <a href="#features">Technology</a>
          <a href="#about">Safety</a>
          <button className="btn-primary" onClick={onLoginClick}>Admin Portal</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1>Smart IoT Blood <span>Fridge</span> System</h1>
          <p>Real-time monitoring and management for critical blood storage. Ensure safety with IoT telemetric data and smart inventory tracking.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onLoginClick}>Start Dashboard</button>
            <button className="btn-secondary">Technical Specs</button>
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
          <h3>Real-time IoT</h3>
          <p>Live temperature and door status monitoring from ESP32 hardware.</p>
        </div>
        <div className="feature-card glass-card">
          <h3>Smart Inventory</h3>
          <p>Automated expiration tracking and donor management system.</p>
        </div>
        <div className="feature-card glass-card">
          <h3>Safety Alerts</h3>
          <p>Instant visual and auditory alarms for critical storage conditions.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

import React from 'react';

const AboutPage = ({ onBack }) => {
  return (
    <div className="about-container fade-in">
      <nav className="navbar glass-card">
        <div className="logo">
          <span className="dot"></span>
          Bank<span>Blood</span>
        </div>
        <button className="back-btn-about" onClick={onBack}>← Back to Home</button>
      </nav>

      <main className="about-hero">
        <div className="about-header-text">
          <h1>Pioneering <span>Safe</span> Storage</h1>
          <p>The Smart Blood Fridge project was born from a vision to eliminate storage-based blood loss using cutting-edge IoT technology.</p>
        </div>

        <div className="about-grid">
          <div className="about-card glass-card">
            <h2>The Mission 🎯</h2>
            <p>Our core mission is to provide medical facilities with 100% visibility into their blood storage conditions. Every degree of temperature matters when it comes to saving lives.</p>
          </div>
          <div className="about-card glass-card">
            <h2>IoT Innovation ⚡</h2>
            <p>Using ESP32 microcontrollers and advanced sensors, we've created a proactive system that doesn't just record data, but actively alerts admins to any security or stability breach.</p>
          </div>
          <div className="about-card glass-card">
            <h2>Inventory Intelligence 🧠</h2>
            <p>Beyond cooling, our system tracks the biological lifespan of each unit. With our 42-day automated logic, we ensure that expired blood never reaches a patient.</p>
          </div>
        </div>

        <div className="about-values glass-card">
          <div className="value-item">
            <h3>Reliability</h3>
            <p>24/7 continuous monitoring with cloud backup.</p>
          </div>
          <div className="value-item">
            <h3>Precision</h3>
            <p>Accurate donor data and expiration tracking.</p>
          </div>
          <div className="value-item">
            <h3>Security</h3>
            <p>Advanced authentication for data protection.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;

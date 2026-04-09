import React from 'react';

export const GlassCard = ({ children, className = "" }) => (
  <div className={`glass-card ${className}`}>
    {children}
  </div>
);

export const SensorCard = ({ title, value, unit, icon, status, statusText, type, extra, alarm }) => (
  <GlassCard className={`sensor-card ${type} ${alarm ? 'alarm-blink' : ''}`}>
    <div className="sensor-header">
      <span className="icon">{icon}</span>
      <h3>{title}</h3>
    </div>
    <div className={unit ? "sensor-value" : "sensor-value-small"}>
      {value}{unit && <span>{unit}</span>}
    </div>
    <div className="sensor-status">
      {statusText}
    </div>
    {extra && <div className="temp-range">{extra}</div>}
  </GlassCard>
);

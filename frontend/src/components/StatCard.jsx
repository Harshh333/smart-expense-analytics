import React from 'react';
import './StatCard.css';

/**
 * A single metric tile, e.g. "Total Spent" or "This Month".
 * trend: optional number (percent change). Positive = red (spending up),
 * negative = green (spending down) — framed from a "is this good for my wallet" lens.
 */
const StatCard = ({ label, value, trend, suffix = '' }) => {
  const hasTrend = typeof trend === 'number' && Number.isFinite(trend);
  const trendIsBad = trend > 0; // spending increased

  return (
    <div className="stat-card">
      <span className="stat-card-label">{label}</span>
      <div className="stat-card-value-row">
        <span className="stat-card-value mono">{value}</span>
        {suffix && <span className="stat-card-suffix">{suffix}</span>}
      </div>
      {hasTrend && (
        <span className={`stat-card-trend ${trendIsBad ? 'trend-bad' : 'trend-good'}`}>
          {trend > 0 ? '▲' : trend < 0 ? '▼' : '–'} {Math.abs(trend)}% vs last month
        </span>
      )}
    </div>
  );
};

export default StatCard;

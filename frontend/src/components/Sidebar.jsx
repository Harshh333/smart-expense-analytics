import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { to: '/', label: 'Dashboard', icon: 'grid' },
  { to: '/expenses', label: 'All Entries', icon: 'list' },
  { to: '/add', label: 'New Entry', icon: 'plus' },
];

const Icon = ({ name }) => {
  switch (name) {
    case 'grid':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'list':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <line x1="3" y1="4.5" x2="15" y2="4.5" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3" y1="13.5" x2="15" y2="13.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'plus':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <line x1="9" y1="3" x2="9" y2="15" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return null;
  }
};

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">$</span>
        <div className="sidebar-brand-text">
          <h1>Ledger</h1>
          <span>Expense Analytics</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="sidebar-footer-label">Built with</span>
        <span className="sidebar-footer-stack">React · Express · MongoDB</span>
      </div>
    </aside>
  );
};

export default Sidebar;

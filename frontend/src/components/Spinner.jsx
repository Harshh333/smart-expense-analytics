import React from 'react';
import './Spinner.css';

const Spinner = ({ label = 'Loading…' }) => (
  <div className="spinner-wrap">
    <div className="spinner" />
    {label && <span className="spinner-label">{label}</span>}
  </div>
);

export default Spinner;

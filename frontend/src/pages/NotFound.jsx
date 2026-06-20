import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => (
  <div className="not-found">
    <span className="not-found-code mono">404</span>
    <h1>Page not found</h1>
    <p>This entry doesn't exist in the ledger.</p>
    <Link to="/" className="btn-primary">
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;

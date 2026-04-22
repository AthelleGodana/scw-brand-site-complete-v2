import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <h1 className="bebas not-found-title">404</h1>
          <h2 className="bebas mb-4">Page Not Found</h2>
          <p className="text-muted mb-4">
            Sorry, the page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

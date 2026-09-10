import React from 'react';
import { Link } from 'react-router-dom';

export const PlaceholderPage = ({ title, description }) => (
  <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
    <h1 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{title}</h1>
    <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', color: 'var(--text-body)' }}>{description}</p>
    <Link to="/" className="btn btn-primary">Return to Home</Link>
  </div>
);

import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
    <h1 style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '1rem' }}>404</h1>
    <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
    <p style={{ marginBottom: '2rem', color: 'var(--text-body)' }}>The page you are looking for does not exist or has been moved.</p>
    <Link to="/" className="btn btn-primary">Return to Homepage</Link>
  </div>
);
export default NotFoundPage;

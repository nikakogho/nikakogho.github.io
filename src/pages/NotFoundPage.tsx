import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div style={{ padding: '56px 5vw', maxWidth: '720px', margin: '0 auto' }}>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', marginBottom: '14px' }}>404 — Page Not Found</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '10px' }}>Oops! It seems the page you're looking for doesn't exist or has been moved.</p>
            <p>
                You can return to the <Link to="/" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Home</Link> page or navigate using the header above.
            </p>
        </div>
    );
};

export default NotFoundPage;
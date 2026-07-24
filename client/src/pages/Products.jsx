import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get('/api/products');
        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else {
          setError('Unexpected response from server');
          setProducts([]);
        }
      } catch (e) {
        setError('Failed to load products, please try again later.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <>
      <section className="hero" aria-label="Products Hero">
        <div className="container">
          <span className="eyebrow">Our Collection</span>
          <h1>
            Discover <span className="gradient-text">Precision</span> Built Field Hockey Sticks
          </h1>
          <p className="hero-subtitle">
            Engineered for power, control, and durability — each AMI stick propels your game forward.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Featured Hockey Sticks">
        <div className="container">
          <h2 className="section-head">Featured Sticks</h2>
          {loading && (
            <p role="status" aria-live="polite" className="muted-text">
              Loading products…
            </p>
          )}
          {error && (
            <p role="alert" className="muted-text" style={{ color: 'var(--accent)' }}>
              {error}
            </p>
          )}
          {!loading && !error && products?.length === 0 && (
            <p role="alert" className="muted-text">
              No sticks available at the moment. Please check back soon.
            </p>
          )}
          {!loading && !error && products?.length > 0 && (
            <div className="grid grid-3" style={{ gap: '32px' }}>
              {products.map((prod) => (
                <article key={prod._id} className="card" tabIndex={0} aria-label={`${prod.name} hockey stick`}>
                  <img
                    src={prod.imageUrl || ''}
                    alt={prod.name || 'Hockey stick image'}
                    width="600"
                    height="400"
                    style={{ objectFit: 'cover', borderRadius: '12px 12px 0 0' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ marginBottom: '8px', fontWeight: '700', fontFamily: "'Unbounded', sans-serif", fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', color: 'var(--text)' }}>
                      {prod.name || 'Unnamed Stick'}
                    </h3>
                    <p style={{ marginBottom: '16px', color: 'var(--muted)', fontFamily: "'Work Sans', sans-serif", fontSize: 'clamp(1rem, 1.5vw, 1.13rem)', fontWeight: '400', lineHeight: '1.6' }}>
                      {(prod.description || '').slice(0, 130)}
                      {(prod.description?.length ?? 0) > 130 ? '…' : ''}
                    </p>
                    <p className="stat-value" style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem' }}>
                      ${typeof prod.price === 'number' ? prod.price.toFixed(2) : '-'}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" aria-label="Technology Highlights">
        <div className="container">
          <h2 className="section-head">Innovative Technology</h2>
          <div className="grid grid-3" style={{ gap: '32px' }}>
            <article className="feature-card" tabIndex={0}>
              <svg
                className="feature-icon"
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M6 40L42 8"
                  stroke="var(--secondary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 44L46 12"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Precision Engineering</h3>
              <p>
                Every AMI stick is crafted using CNC machining for exact weight distribution and superior handling.
              </p>
            </article>

            <article className="feature-card" tabIndex={0}>
              <svg
                className="feature-icon"
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="24" cy="24" r="22" stroke="var(--secondary)" strokeWidth="2" />
                <path
                  d="M14 32L34 16"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Durable Materials</h3>
              <p>
                High-grade carbon fiber composites combined with reinforced resin deliver unmatched durability and feel.
              </p>
            </article>

            <article className="feature-card" tabIndex={0}>
              <svg
                className="feature-icon"
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="10" y="10" width="28" height="28" stroke="var(--secondary)" strokeWidth="2" rx="6" />
                <path
                  d="M24 14V34"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Optimized Grip</h3>
              <p>
                Custom-designed grip patterns enhance control without compromising comfort in all weather conditions.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Call To Action">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-head">Ready to Elevate Your Game?</h2>
          <p style={{ maxWidth: 600, margin: '0 auto 24px', color: 'var(--muted)' }}>
            Explore our collection and find the perfect AMI stick that suits your style and boosts your performance.
          </p>
          <a href="/contact" className="btn btn-primary" role="button">
            Contact Sales
          </a>
        </div>
      </section>
    </>
  );
}
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

function useRevealOnScroll() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cb = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    };
    const observer = new IntersectionObserver(cb, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function Home() {
  // State for featured products
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState(null);

  // State for testimonials
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [testimonialsError, setTestimonialsError] = useState(null);

  // Newsletter form state
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle'); // idle | sending | success | error
  const [newsletterMessage, setNewsletterMessage] = useState('');

  // Fetch featured products (3 products)
  useEffect(() => {
    let mounted = true;
    setProductsLoading(true);
    setProductsError(null);
    axios.get('/api/products')
      .then(res => {
        if (mounted) {
          setProducts(res.data.slice(0, 3));
          setProductsLoading(false);
        }
      })
      .catch(err => {
        if (mounted) {
          setProductsError('Failed to load products.');
          setProductsLoading(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  // Fetch testimonials (4 testimonials)
  useEffect(() => {
    let mounted = true;
    setTestimonialsLoading(true);
    setTestimonialsError(null);
    axios.get('/api/testimonials')
      .then(res => {
        if (mounted) {
          setTestimonials(res.data.slice(0, 4));
          setTestimonialsLoading(false);
        }
      })
      .catch(err => {
        if (mounted) {
          setTestimonialsError('Failed to load testimonials.');
          setTestimonialsLoading(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  // Newsletter form submission handler (mocked)
  async function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!email.trim()) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please enter a valid email address.');
      return;
    }
    setNewsletterStatus('sending');
    setNewsletterMessage('');
    try {
      // Simulate API call delay
      await new Promise(r => setTimeout(r, 1000));
      // In a real app, call API here:
      // await axios.post('/api/newsletter', { email });
      setNewsletterStatus('success');
      setNewsletterMessage('Thanks for subscribing to our newsletter!');
      setEmail('');
    } catch {
      setNewsletterStatus('error');
      setNewsletterMessage('Subscription failed. Please try again later.');
    }
  }

  // Scroll reveal refs
  const featuresRef = useRevealOnScroll();
  const stepsRef = useRevealOnScroll();
  const statsRef = useRevealOnScroll();
  const galleryRef = useRevealOnScroll();
  const testimonialsRef = useRevealOnScroll();
  const newsletterRef = useRevealOnScroll();

  return (
    <>
      <section className="hero" aria-label="Welcome to AMI field hockey sticks">
        <div className="container" style={{ position: 'relative' }}>
          <span className="eyebrow" aria-label="Brand tagline">Precision. Performance. Passion.</span>
          <h1>
            Elevate Your <span className="gradient-text">Game</span> with AMI
          </h1>
          <p className="hero-subtitle">
            Engineered for the elite athlete striving for perfection on turf and ice. AMI's field hockey sticks blend innovation and craftsmanship for unrivaled control and power.
          </p>
          <div className="hero-actions">
            <a href="/products" className="btn btn-primary" aria-label="Shop AMI hockey sticks">Shop Sticks</a>
            <a href="#technology" className="btn btn-secondary" aria-label="Learn about AMI technology">Our Technology</a>
          </div>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: 12,
              background: 'linear-gradient(45deg, var(--accent) 20%, transparent 20%, transparent 80%, var(--accent) 80%)',
              clipPath: 'polygon(0 100%, 5% 60%, 20% 100%, 35% 65%, 50% 100%, 65% 60%, 80% 100%, 95% 60%, 100% 100%)',
              opacity: 0.4,
            }}
          />
        </div>
      </section>

      <section className="section" ref={featuresRef} tabIndex={-1} aria-labelledby="features-head">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Features</span>
            <h2 id="features-head">Featured AMI Hockey Sticks</h2>
            <p>Unrivaled design meets elite craftsmanship. Discover our most popular models, crafted to enhance technique and power.</p>
          </header>
          {productsLoading ? (
            <p>Loading featured products...</p>
          ) : productsError ? (
            <p role="alert" style={{ color: 'var(--accent)' }}>{productsError}</p>
          ) : products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="grid grid-3" aria-live="polite" aria-atomic="true">
              {products.map(({ _id, name, description, price, imageUrl }) => (
                <article key={_id} className="feature-card" tabIndex={0} aria-label={`${name} hockey stick`}>
                  <div className="feature-icon" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <img
                      src={imageUrl ?? `https://loremflickr.com/600/400/hockey-stick,field?lock=${_id.length + name.length}`}
                      alt={`${name} hockey stick product`}
                      width={600}
                      height={400}
                      style={{ borderRadius: 12, objectFit: 'cover', width: '100%', maxHeight: 240 }}
                      loading="lazy"
                    />
                  </div>
                  <h3>{name ?? 'Unnamed Stick'}</h3>
                  <p>{(description ?? '').slice(0, 120)}</p>
                  <p><strong>${typeof price === 'number' ? price.toFixed(2) : '-'}</strong></p>
                  <a href="/products" className="btn btn-ghost" aria-label={`View details for ${name}`}>
                    View More
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="technology"
        className="section"
        ref={stepsRef}
        tabIndex={-1}
        aria-labelledby="tech-head"
      >
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Innovation</span>
            <h2 id="tech-head">Technology That Transforms Performance</h2>
            <p>The science and sport converge. Every step in AMI’s design refines your edge on turf.</p>
          </header>
          <div className="grid grid-3" aria-label="Steps explaining AMI technology">
            <div className="step" tabIndex={0} aria-describedby="step1-desc">
              <div className="step-num">01</div>
              <h3>Precision Weight Balance</h3>
              <p id="step1-desc">Our sticks are expertly weighted to maximize control without sacrificing power, calibrated through athlete feedback and biomechanical analysis.</p>
            </div>
            <div className="step" tabIndex={0} aria-describedby="step2-desc">
              <div className="step-num">02</div>
              <h3>Advanced Composite Layers</h3>
              <p id="step2-desc">Cutting-edge fiber blends ensure vibration dampening and durability, letting you strike hard and stay connected to the puck.</p>
            </div>
            <div className="step" tabIndex={0} aria-describedby="step3-desc">
              <div className="step-num">03</div>
              <h3>Ergonomic Grip Design</h3>
              <p id="step3-desc">Optimized for comfort and control, our grips reduce fatigue, letting your hands stay ready for every play.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" ref={statsRef} tabIndex={-1} aria-label="AMI impact statistics">
        <div className="container">
          <div className="stats" style={{ justifyContent: 'space-around' }}>
            <div>
              <p className="stat-value" aria-live="polite" aria-atomic="true">98%</p>
              <p className="stat-label">Athletes Reporting Improved Performance</p>
            </div>
            <div>
              <p className="stat-value" aria-live="polite" aria-atomic="true">15</p>
              <p className="stat-label">Product Development Iterations</p>
            </div>
            <div>
              <p className="stat-value" aria-live="polite" aria-atomic="true">7</p>
              <p className="stat-label">Years Crafting Premium Sticks</p>
            </div>
            <div>
              <p className="stat-value" aria-live="polite" aria-atomic="true">4</p>
              <p className="stat-label">Sport Science Collaborations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" ref={galleryRef} tabIndex={-1} aria-label="Gallery showcasing AMI field hockey sticks">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Gallery</span>
            <h2>In Action: AMI on Turf and Ice</h2>
            <p>See AMI sticks empower athletes in every moment of play, capturing technique and passion in vivid detail.</p>
          </header>
          <div className="grid grid-4" aria-live="polite">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <figure key={i} className="card" tabIndex={0}>
                <img
                  src={`https://loremflickr.com/600/400/field-hockey,athlete?lock=${i}`}
                  alt={`AMI field hockey stick in action photo ${i}`}
                  width={600}
                  height={400}
                  style={{ borderRadius: 12, objectFit: 'cover', width: '100%', height: 'auto' }}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" ref={testimonialsRef} tabIndex={-1} aria-labelledby="testimonials-head">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Testimonials</span>
            <h2 id="testimonials-head">Trusted by Top Athletes Worldwide</h2>
            <p>Hear from those who rely on AMI sticks to push their limits and capture victory.</p>
          </header>
          {testimonialsLoading ? (
            <p>Loading testimonials...</p>
          ) : testimonialsError ? (
            <p role="alert" style={{ color: 'var(--accent)' }}>{testimonialsError}</p>
          ) : testimonials.length === 0 ? (
            <p>No testimonials available.</p>
          ) : (
            <div className="grid grid-4" aria-live="polite" aria-atomic="true">
              {testimonials.map(({ _id, author, content, avatarUrl }, i) => (
                <blockquote key={_id ?? i} className="testimonial-card" tabIndex={0} aria-label={`Testimonial by ${author || 'anonymous'}`}>
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      marginBottom: 16,
                      border: '2px solid var(--secondary)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    }}
                  >
                    <img
                      src={avatarUrl ?? `https://i.pravatar.cc/300?img=${(i % 70) + 1}`}
                      alt={`Avatar of ${author || 'testimonial author'}`}
                      width={72}
                      height={72}
                      style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      loading="lazy"
                    />
                  </div>
                  <p>"{content ?? 'A truly exceptional hockey stick that transformed my game.'}"</p>
                  <footer style={{ marginTop: 12, fontWeight: 700, color: 'var(--primary)' }}>
                    — {author || 'Anonymous Athlete'}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        className="section"
        ref={newsletterRef}
        tabIndex={-1}
        aria-labelledby="newsletter-head"
      >
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Stay Connected</span>
            <h2 id="newsletter-head">Subscribe to the AMI Newsletter</h2>
            <p>Get the latest product launches, behind-the-scenes insights, and exclusive offers straight to your inbox.</p>
          </header>
          <form
            onSubmit={handleNewsletterSubmit}
            style={{ maxWidth: 480, marginTop: 24 }}
            aria-describedby="newsletter-status"
          >
            <label htmlFor="newsletter-email" className="eyebrow" style={{ display: 'block', marginBottom: 8 }}>
              Email address
            </label>
            <input
              type="email"
              id="newsletter-email"
              name="email"
              placeholder="you@example.com"
              required
              aria-required="true"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={newsletterStatus === 'sending'}
              style={{
                fontSize: 'clamp(1rem,1.5vw,1.13rem)',
                padding: '0.8rem 1rem',
                width: '100%',
                borderRadius: 18,
                border: '2px solid var(--border)',
                marginBottom: 12,
                boxSizing: 'border-box',
              }}
              aria-invalid={newsletterStatus === 'error' ? 'true' : 'false'}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={newsletterStatus === 'sending'}
              aria-busy={newsletterStatus === 'sending'}
              style={{ width: '100%' }}
            >
              {newsletterStatus === 'sending' ? 'Sending...' : 'Subscribe'}
            </button>
            {newsletterMessage && (
              <p
                id="newsletter-status"
                role={newsletterStatus === 'error' ? 'alert' : 'status'}
                style={{
                  color:
                    newsletterStatus === 'error'
                      ? 'var(--accent)'
                      : 'var(--primary)',
                  marginTop: 8,
                  fontWeight: 500,
                }}
              >
                {newsletterMessage}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
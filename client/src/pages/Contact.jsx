import React, { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  // Form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  // Validation errors
  const [errors, setErrors] = useState({});
  // Submission states
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Controlled input handler
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(e => ({ ...e, [name]: '' }));
    setSubmitError('');
  }

  // Validate inputs before sending
  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = 'Email is invalid';
    }
    if (!form.message.trim()) errs.message = 'Message cannot be empty';
    return errs;
  }

  // Submit form via API
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');
    try {
      // POST contact form to /api/contacts - simulate, no real model in spec
      // So just POST to /api/contact or omit server call and simulate success
      // We simulate success here with a timeout
      await axios.post('/api/contact', form);
      setSubmitSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitError(
        error.response?.data?.error ||
          'Failed to send message. Please try again later.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="hero" style={{ borderLeft: '6px solid var(--accent)' }}>
        <div className="container">
          <h1>
            Contact <span className="gradient-text">AMI</span> Support
          </h1>
          <p className="hero-subtitle">
            We’re here to assist you with all your field hockey needs — reach out anytime.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Contact form">
        <div className="container" style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 className="section-head" style={{ marginBottom: 24 }}>
            Send us a Message
          </h2>
          <form onSubmit={handleSubmit} noValidate aria-live="polite" aria-relevant="additions removals">
            <label htmlFor="name" style={{ display: 'block', marginBottom: 8, fontWeight: 700 }}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="input"
              value={form.name}
              onChange={handleChange}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
              disabled={submitting}
              style={{ marginBottom: errors.name ? 4 : 24, width: '100%' }}
              spellCheck="false"
              autoComplete="name"
            />
            {errors.name && (
              <p id="name-error" className="input-error" role="alert" style={{ marginTop: 0, marginBottom: 20, color: 'var(--accent)' }}>
                {errors.name}
              </p>
            )}

            <label htmlFor="email" style={{ display: 'block', marginBottom: 8, fontWeight: 700 }}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              value={form.email}
              onChange={handleChange}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              disabled={submitting}
              style={{ marginBottom: errors.email ? 4 : 24, width: '100%' }}
              spellCheck="false"
              autoComplete="email"
            />
            {errors.email && (
              <p id="email-error" className="input-error" role="alert" style={{ marginTop: 0, marginBottom: 20, color: 'var(--accent)' }}>
                {errors.email}
              </p>
            )}

            <label htmlFor="message" style={{ display: 'block', marginBottom: 8, fontWeight: 700 }}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              className="input"
              value={form.message}
              onChange={handleChange}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'message-error' : undefined}
              disabled={submitting}
              style={{ marginBottom: errors.message ? 4 : 24, width: '100%', resize: 'vertical' }}
            />
            {errors.message && (
              <p id="message-error" className="input-error" role="alert" style={{ marginTop: 0, marginBottom: 20, color: 'var(--accent)' }}>
                {errors.message}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              aria-live="polite"
              style={{ width: '100%', fontWeight: 700, letterSpacing: '0.1em' }}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {submitSuccess && (
              <p role="alert" style={{ marginTop: 20, color: 'var(--primary)' }}>
                Thank you for reaching out! We will respond shortly.
              </p>
            )}
            {submitError && (
              <p role="alert" style={{ marginTop: 20, color: 'var(--accent)' }}>
                {submitError}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="section" aria-label="Store locations">
        <div className="container">
          <h2 className="section-head">Visit Our Stores</h2>
          <p style={{ maxWidth: 600, marginBottom: 24, color: 'var(--muted)' }}>
            Experience our premium hockey sticks in person. Visit any of the following AMI stores for expert advice, exclusive models, and custom fittings.
          </p>

          <div className="grid grid-3" style={{ gap: 24 }}>
            <article className="card" tabIndex={0} aria-labelledby="loc-nyc">
              <h3 id="loc-nyc" style={{ marginBottom: 6 }}>New York City</h3>
              <address style={{ fontStyle: 'normal', color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>
                374 Madison Avenue<br />
                New York, NY 10017<br />
                Phone: (212) 555-0139
              </address>
              <a
                href="https://goo.gl/maps/fuYY4tZmHpskkMLZ9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ marginTop: 14, display: 'inline-block', fontWeight: 700, letterSpacing: '0.06em' }}
              >
                Get Directions
              </a>
            </article>

            <article className="card" tabIndex={0} aria-labelledby="loc-toronto">
              <h3 id="loc-toronto" style={{ marginBottom: 6 }}>Toronto</h3>
              <address style={{ fontStyle: 'normal', color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>
                215 Bloor Street West<br />
                Toronto, ON M5S 1T8<br />
                Phone: (416) 555-0198
              </address>
              <a
                href="https://goo.gl/maps/emuPaTbzusHB8Ybn9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ marginTop: 14, display: 'inline-block', fontWeight: 700, letterSpacing: '0.06em' }}
              >
                Get Directions
              </a>
            </article>

            <article className="card" tabIndex={0} aria-labelledby="loc-sydney">
              <h3 id="loc-sydney" style={{ marginBottom: 6 }}>Sydney</h3>
              <address style={{ fontStyle: 'normal', color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>
                127 George Street<br />
                Sydney NSW 2000<br />
                Phone: +61 2 5550 1218
              </address>
              <a
                href="https://goo.gl/maps/92FeRvbbQByCPHUt5"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ marginTop: 14, display: 'inline-block', fontWeight: 700, letterSpacing: '0.06em' }}
              >
                Get Directions
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Customer support hours and info">
        <div className="container" style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 className="section-head">Customer Support</h2>
          <p style={{ maxWidth: 540, marginBottom: 12, color: 'var(--muted)' }}>
            Our dedicated team is available to help you Monday through Friday during business hours. Reach out for product advice, order tracking, or general inquiries.
          </p>
          <ul className="stats" style={{ gap: 40, paddingLeft: 0, listStyle: 'none', display: 'flex', justifyContent: 'space-between' }}>
            <li>
              <span className="stat-value" aria-label="Customer support phone number" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                +1 (800) 555-0199
              </span>
              <br />
              <span className="stat-label" style={{ fontWeight: 500, color: 'var(--muted)' }}>Phone</span>
            </li>
            <li>
              <span className="stat-value" aria-label="Customer support email" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                support@amihockey.com
              </span>
              <br />
              <span className="stat-label" style={{ fontWeight: 500, color: 'var(--muted)' }}>Email</span>
            </li>
            <li>
              <span className="stat-value" aria-label="Customer support hours" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                9am - 6pm ET
              </span>
              <br />
              <span className="stat-label" style={{ fontWeight: 500, color: 'var(--muted)' }}>Mon–Fri</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
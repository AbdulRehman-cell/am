import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  return (
    <>
      <header className="sticky-nav" style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(246, 244, 239, 0.82)' }}>
        <div className="container header-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0' }}>
          <NavLink to="/" className="brand" aria-label="AMI Home">
            am
          </NavLink>
          <nav>
            <ul className="nav-list" style={{ listStyle: 'none', display: 'flex', gap: '1.5rem', margin: 0, padding: 0 }}>
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
                  end
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/products"
                  className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
                >
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer-links" style={{ marginTop: '4rem', padding: '3rem 0', backgroundColor: 'var(--surface-2)', borderTop: '1.5px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem' }}>
          <section aria-label="Company">
            <h3 className="gradient-text">am</h3>
            <p style={{ maxWidth: 320, color: 'var(--muted)' }}>
              AMI Field Hockey Sticks — precision-crafted for athletic performance, every stick telling a story on turf and ice.
            </p>
          </section>

          <section aria-label="Site Links">
            <h3>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--muted)' }}>
              <li><NavLink to="/" className="footer-link">Home</NavLink></li>
              <li><NavLink to="/products" className="footer-link">Products</NavLink></li>
              <li><NavLink to="/about" className="footer-link">About</NavLink></li>
              <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
            </ul>
          </section>

          <section aria-label="Legal">
            <h3>Legal</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--muted)' }}>
              <li><a href="/privacy" className="footer-link" tabIndex={-1}>Privacy Policy</a></li>
              <li><a href="/terms" className="footer-link" tabIndex={-1}>Terms of Service</a></li>
            </ul>
          </section>

          <section aria-label="Contact">
            <h3>Contact</h3>
            <address style={{ color: 'var(--muted)', fontStyle: 'normal', maxWidth: 240 }}>
              AMI HQ<br />
              1244 Hockey St.<br />
              Toronto, ON M5V 2N8<br />
              <a href="tel:+14165550123" className="footer-link">+1 (416) 555-0123</a><br />
              <a href="mailto:info@amfieldhockey.com" className="footer-link">info@amfieldhockey.com</a>
            </address>
          </section>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--muted)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} AMI Field Hockey. All rights reserved.
        </div>
      </footer>
    </>
  );
}
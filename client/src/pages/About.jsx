import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function About() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTeam() {
      try {
        setLoading(true);
        const res = await axios.get('/api/testimonials');
        setTeam(res.data || []);
      } catch (err) {
        setError('Failed to load team info. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchTeam();
  }, []);

  return (
    <div className="container" style={{ paddingTop: 64, paddingBottom: 64 }}>
      <section className="section" style={{ paddingTop: 64, paddingBottom: 32 }}>
        <div className="section-head" style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <h1>
            Our <span className="gradient-text">Mission</span>
          </h1>
          <p style={{ fontWeight: 500, color: 'var(--muted)' }}>
            Forging hockey sticks that unite tradition, innovation, and precision for champions on turf and ice.
          </p>
        </div>
      </section>

      <section className="section" style={{ maxWidth: 920, margin: '0 auto' }}>
        <h2 style={{ marginBottom: 24, textAlign: 'center' }}>About AMI: Crafting Excellence</h2>
        <p style={{ maxWidth: 760, margin: '0 auto 1.25rem', color: 'var(--text)', lineHeight: 1.6 }}>
          At AMI, we blend decades of hockey heritage with cutting-edge design and materials technology to create field hockey sticks that empower athletes to perform at their peak. Every stick is precision-engineered with balance, control, and strength in mind — crafted by experts who live and breathe the sport.
        </p>
        <p style={{ maxWidth: 760, margin: '0 auto', color: 'var(--text)', lineHeight: 1.6 }}>
          Our commitment extends beyond products: We build a community of athletes who value authenticity, discipline, and style on the field. AMI is more than a brand—it’s a movement towards the perfect strike, flick, and drive.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 64, maxWidth: 1040, margin: '0 auto' }}>
        <div className="section-head" style={{ marginBottom: 48, textAlign: 'center' }}>
          <h2>Meet The Team</h2>
          <p style={{ color: 'var(--muted)', maxWidth: 520, margin: '0 auto' }}>
            A passionate group of players, engineers, and visionaries dedicated to pushing hockey stick innovation further.
          </p>
        </div>

        {loading && (
          <p style={{ textAlign: 'center', color: 'var(--muted)' }}>Loading team info...</p>
        )}

        {error && (
          <p role="alert" style={{ textAlign: 'center', color: 'var(--accent)' }}>
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-3" style={{ gap: 20 }}>
            {team.length === 0 && (
              <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)' }}>
                No team testimonials available currently.
              </p>
            )}
            {team.map((member) => (
              <article
                key={member._id || member.author + member.content.slice(0,10)}
                className="testimonial-card"
                style={{ borderColor: 'var(--border)' }}
                aria-label={`Testimonial by ${member.author || 'team member'}`}
              >
                <img
                  src={member.avatarUrl || `https://i.pravatar.cc/300?img=5`}
                  alt={`Photo of ${member.author || 'team member'}`}
                  width={96}
                  height={96}
                  style={{ borderRadius: '50%', objectFit: 'cover', marginBottom: 16 }}
                  loading="lazy"
                />
                <p style={{ fontStyle: 'italic', color: 'var(--text)', minHeight: 96, lineHeight: 1.5 }}>
                  {member.content ?? ''}
                </p>
                <p style={{ fontWeight: '700', marginTop: 8, color: 'var(--primary)' }}>
                  {member.author ?? 'Anonymous'}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section" style={{ paddingTop: 64, paddingBottom: 88, maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <h2>Connect With Us</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
          We’re always eager to hear from players, coaches, and partners passionate about elevating hockey gear and experience.
        </p>
        <a href="/contact" className="btn btn-primary" style={{ letterSpacing: '0.07em' }}>
          Get in Touch
        </a>
      </section>
    </div>
  );
}
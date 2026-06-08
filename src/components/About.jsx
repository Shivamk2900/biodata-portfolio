import React from 'react';
import { Calendar, User2, Globe2, Compass, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { bio, dob, gender, location, languages, hobbies } = portfolioData.personalInfo;

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A brief overview of my profile, personal details, and interests.</p>

        <div className="about-grid">
          {/* Bio Card */}
          <div className="glass-card about-info-card">
            <h3 className="about-heading">My Biography</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '24px' }}>
              {bio}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              I love design and code. My goal is to build web solutions that not only work flawlessly under the hood, but also offer an outstanding user experience.
            </p>
          </div>

          {/* Personal Details Card */}
          <div className="glass-card about-details-card">
            <h3 className="about-heading">Personal Details</h3>
            
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <Calendar size={14} style={{ color: 'var(--accent)' }} /> Birthdate
                  </span>
                </span>
                <span className="info-value">{dob}</span>
              </div>

              <div className="info-item">
                <span className="info-label">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <User2 size={14} style={{ color: 'var(--accent)' }} /> Gender
                  </span>
                </span>
                <span className="info-value">{gender}</span>
              </div>

              <div className="info-item">
                <span className="info-label">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <Compass size={14} style={{ color: 'var(--accent)' }} /> Location
                  </span>
                </span>
                <span className="info-value">{location}</span>
              </div>

              <div className="info-item">
                <span className="info-label">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <Globe2 size={14} style={{ color: 'var(--accent)' }} /> Languages
                  </span>
                </span>
                <span className="info-value">{languages.join(', ')}</span>
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <Heart size={14} style={{ color: 'var(--accent)' }} /> Hobbies & Interests
              </span>
              <div className="hobby-tags">
                {hobbies.map((hobby, index) => (
                  <span key={index} className="hobby-tag">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

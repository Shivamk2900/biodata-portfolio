import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { name, title, subtitle, bio, resumeUrl } = portfolioData.personalInfo;

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container hero-content">
        
        {/* Hero Text */}
        <div className="hero-text">
          <span className="hero-greeting">Welcome to my Portfolio</span>
          <h1 className="hero-name">{name}</h1>
          <h2 className="hero-title">{title}</h2>
          <p className="hero-bio">{bio}</p>
          
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={handleScrollToContact}>
              Hire Me <ArrowRight size={18} />
            </button>
            <a href={resumeUrl} className="btn btn-secondary">
              Download CV <Download size={18} />
            </a>
          </div>
        </div>

        {/* Hero Image Container */}
        <div className="hero-img-wrapper">
          <div className="hero-img-container">
            <div className="hero-img-bg"></div>
            <div className="hero-avatar">
              {/* Premium Custom SVG Avatar representation of a tech developer */}
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Circle */}
                <circle cx="100" cy="100" r="80" fill="var(--accent-light)" />
                {/* Developer Head */}
                <circle cx="100" cy="85" r="30" fill="#fbcfe8" /> {/* Skin Color */}
                <path d="M70 85C70 85 75 60 100 60C125 60 130 85 130 85V95H70V85Z" fill="#374151" /> {/* Hair */}
                {/* Glasses */}
                <rect x="78" y="80" width="18" height="10" rx="3" fill="#1f2937" />
                <rect x="104" y="80" width="18" height="10" rx="3" fill="#1f2937" />
                <line x1="96" y1="85" x2="104" y2="85" stroke="#1f2937" strokeWidth="2" />
                {/* Neck and Shoulders */}
                <path d="M90 115V125H110V115H90Z" fill="#fbcfe8" />
                <path d="M60 145C60 125 80 125 100 125C120 125 140 125 140 145V170H60V145Z" fill="var(--accent)" />
                {/* Computer details */}
                <rect x="75" y="150" width="50" height="25" rx="2" fill="#4b5563" />
                <rect x="80" y="153" width="40" height="19" rx="1" fill="#111827" />
                <circle cx="85" cy="158" r="2" fill="#10b981" />
                <circle cx="92" cy="158" r="2" fill="#3b82f6" />
                <circle cx="99" cy="158" r="2" fill="#ef4444" />
                {/* Headphones */}
                <path d="M63 85C63 55 137 55 137 85" stroke="#4b5563" strokeWidth="6" fill="none" />
                <rect x="60" y="77" width="8" height="20" rx="3" fill="#1f2937" />
                <rect x="132" y="77" width="8" height="20" rx="3" fill="#1f2937" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

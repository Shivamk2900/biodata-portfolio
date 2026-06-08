import React, { useState, useEffect } from 'react';
import { Award, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const [animate, setAnimate] = useState(false);
  const { technical, soft } = portfolioData.skills;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Proficiencies and qualifications gained through hands-on practice.</p>

        <div className="skills-grid">
          {/* Technical Skills */}
          <div className="glass-card skills-card">
            <h3 className="about-heading" style={{ marginBottom: '30px' }}>Technical Proficiencies</h3>
            <div className="skill-list">
              {technical.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                    <span style={{ color: 'var(--accent)' }}>{skill.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div 
                      className="skill-bar-fill"
                      style={{ width: animate ? `${skill.level}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass-card soft-skills-card">
            <h3 className="about-heading" style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={20} style={{ color: 'var(--accent)' }} /> Core Qualities
            </h3>
            <div className="soft-skills-grid">
              {soft.map((skill, index) => (
                <div key={index} className="soft-skill-tag">
                  <CheckCircle size={24} style={{ color: 'var(--accent)' }} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

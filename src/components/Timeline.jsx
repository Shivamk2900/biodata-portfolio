import React from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Timeline = () => {
  const { education, experience } = portfolioData;

  return (
    <section id="timeline" className="section">
      <div className="container">
        <h2 className="section-title">Education & Experience</h2>
        <p className="section-subtitle">My academic foundations and professional milestones.</p>

        <div className="timeline-section-grid">
          
          {/* Education Column */}
          <div className="timeline-column">
            <h3 className="timeline-column-title">
              <GraduationCap size={24} /> Education
            </h3>
            <div className="timeline-container">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-title">{edu.degree}</h4>
                      <span className="timeline-subtitle">{edu.institution}</span>
                    </div>
                    <span className="timeline-period">{edu.year}</span>
                  </div>
                  {edu.grade && <div className="timeline-grade">Grade: {edu.grade}</div>}
                  <p className="timeline-desc">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="timeline-column">
            <h3 className="timeline-column-title">
              <Briefcase size={24} /> Experience
            </h3>
            <div className="timeline-container">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-title">{exp.role}</h4>
                      <span className="timeline-subtitle">{exp.company}</span>
                    </div>
                    <span className="timeline-period">{exp.duration}</span>
                  </div>
                  <p className="timeline-desc">{exp.description}</p>
                  {exp.achievements && (
                    <ul className="timeline-achievements">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx}>{ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Timeline;

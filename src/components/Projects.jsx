import React from 'react';
import { ExternalLink, Laptop, Layout, CloudSun } from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  const { projects } = portfolioData;

  // Helper to render distinct vector icons for projects
  const getProjectIcon = (index) => {
    switch (index) {
      case 0:
        return <Laptop className="project-icon-placeholder" size={48} />;
      case 1:
        return <Layout className="project-icon-placeholder" size={48} />;
      case 2:
      default:
        return <CloudSun className="project-icon-placeholder" size={48} />;
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">A showcase of some recent web development applications I built.</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="glass-card project-card">
              {/* Custom SVG/Icon header to look premium instead of blank image */}
              <div className="project-media">
                {getProjectIcon(index)}
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-links">
                  <a href={project.demoUrl} className="project-link">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={project.githubUrl} className="project-link">
                    <Github size={16} /> Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

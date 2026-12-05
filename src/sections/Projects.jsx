import React from 'react';
import '../styles/Projects.css';
import { projects, profile } from '../data';

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`project-card accent-${project.accent}`} key={project.title}>
            <div className="project-banner">
              <span className="project-badge">{project.badge}</span>
              <h3>{project.title}</h3>
            </div>
            <div className="project-info">
              <p>{project.description}</p>
              {project.contribution && <p className="project-contribution">{project.contribution}</p>}
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.codeLink && (
                  <a href={project.codeLink} className="btn primary-btn" target="_blank" rel="noopener noreferrer">
                    View Code
                  </a>
                )}
                {project.liveLink && (
                  <a href={project.liveLink} className="btn secondary-btn" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
                {!project.codeLink && !project.liveLink && (
                  <span className="project-note">Code will be published when the first version is finished.</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="projects-more">
        More on <a href={profile.github} target="_blank" rel="noopener noreferrer">my GitHub</a>.
      </p>
    </section>
  );
}

export default Projects;

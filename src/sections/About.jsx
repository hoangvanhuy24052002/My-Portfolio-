import React from 'react';
import '../styles/About.css';
// File names are case-sensitive on Linux hosts such as Vercel and GitHub Pages, so keep this exactly as the file is named.
import image from '../image/profile.jpg';
import { profile } from '../data';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <div className="about-image">
            <img src={image} alt={`Portrait of ${profile.name}`} className="profile-image" />
          </div>
          <div className="about-text">
            <h2 className="section-title left">About Me</h2>
            <p>
              I'm an entry-level <span className="hightlight">Java Developer</span> who enjoys the backend side of
              web development: designing clean controller–service–repository layers, modelling data with JPA, and
              securing applications with Spring Security.
            </p>
            <p>
              I studied <span className="hightlight">Computer Science and Information Systems</span> at{' '}
              <span className="hightlight">Douglas College</span> in British Columbia, Canada (2021–2025), with
              courses in object-oriented programming, data structures and algorithms, databases, software
              engineering, web development and Android app development.
            </p>
            <p>
              Four years of studying and working in multicultural teams in Canada gave me fluent English and a habit of
              learning quickly from senior developers. I'm now looking for my first full-time Java role, where I can
              contribute to real products and keep growing.
            </p>
            <ul className="about-facts">
              <li><strong>Based in:</strong> Vietnam</li>
              <li><strong>Languages:</strong> Vietnamese (native), English (fluent)</li>
              <li><strong>Currently learning:</strong> cloud deployment and PostgreSQL in production</li>
            </ul>
            <div className="about-buttons">
              <a href="#contact" className="btn primary-btn">Get In Touch</a>
              <a href={profile.resume} className="btn secondary-btn" target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

import React from 'react';
import '../styles/Hero.css';
import { profile } from '../data';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="hero-eyebrow">Hello, I'm</p>
        <h1><span className="highlight">{profile.name}</span></h1>
        <h2>{profile.role} · Spring Boot · REST APIs</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">View My Projects</a>
          <a href={profile.resume} className="btn secondary-btn" target="_blank" rel="noopener noreferrer">
            Download Resume
          </a>
        </div>
        <div className="hero-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

import React, { useEffect, useRef } from 'react';
import '../styles/Hero.css';
import { profile } from '../data';

function Hero() {
  const contentRef = useRef(null);

  // As you scroll down, the hero text drifts up and fades out, so it feels like flying past it into space.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const progress = Math.min(1, window.scrollY / window.innerHeight);
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${progress * -80}px) scale(${1 - progress * 0.08})`;
          contentRef.current.style.opacity = String(1 - progress * 1.2);
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="hero-content" ref={contentRef}>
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
      <a href="#about" className="scroll-hint" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}

export default Hero;

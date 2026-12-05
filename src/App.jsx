import React from 'react';
import Header from './components/Header';
import StarField from './components/StarField';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import { profile } from './data';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* fixed 3D space background behind the whole site */}
      <StarField />
      <div className="space-glow" aria-hidden="true" />

      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with React and Vite ·{' '}
          <a href={profile.siteCode} target="_blank" rel="noopener noreferrer">View this site's code</a>
        </p>
      </footer>
    </div>
  );
}

export default App;

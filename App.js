import React, { useState, useEffect } from 'react';
import './index.css';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-portfolio-dark text-portfolio-text font-sans">

      {/* ── Navigation ── */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 border-b border-portfolio-border ${
          scrolled ? 'bg-portfolio-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-display text-lg text-portfolio-gold tracking-wide">
            D.B. Palangyos
          </span>
          <div className="flex gap-6">
            {['about', 'education', 'experience', 'skills', 'contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollTo(sec)}
                className="text-portfolio-muted hover:text-portfolio-gold text-xs uppercase tracking-widest transition-colors"
              >
                {sec}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <header className="hero-bg min-h-screen flex items-center px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-portfolio-gold" />
            <span className="text-portfolio-gold text-xs uppercase tracking-widest">Portfolio — 2025</span>
          </div>
          <h1 className="font-display text-6xl md:text-8xl font-black leading-none text-white mb-5">
            Dustin B.<br />
            <span className="text-portfolio-gold">Palangyos</span>
          </h1>
          <p className="text-portfolio-muted text-lg max-w-md leading-relaxed mb-8">
            Information Technology student passionate about web development,
            data mining, and building user-focused digital experiences.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => scrollTo('contact')}
              className="px-7 py-3 bg-portfolio-gold text-portfolio-dark text-xs font-semibold uppercase tracking-widest hover:opacity-80 transition-opacity rounded-sm"
            >
              Get in Touch
            </button>
            <button
              onClick={() => scrollTo('about')}
              className="px-7 py-3 border border-portfolio-border text-portfolio-muted text-xs uppercase tracking-widest hover:border-portfolio-gold hover:text-portfolio-gold transition-colors rounded-sm"
            >
              Learn More
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Sections ── */}
      <main className="divide-y divide-portfolio-border">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <footer className="text-center py-8 border-t border-portfolio-border text-portfolio-muted text-sm">
        © 2025 Dustin B. Palangyos · Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { TechBackground } from './components/TechBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';

export function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-text relative selection:bg-cyber-cyan selection:text-cyber-bg">
      {/* Background Interactive Particle Canvas */}
      <TechBackground />

      {/* Main Layout Container */}
      <div className="relative z-10">
        <Header onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* CLI Command Terminal Modal Overlay */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
}

export default App;

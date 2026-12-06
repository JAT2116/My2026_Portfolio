import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Cpu, ShieldCheck } from 'lucide-react';

export const Header = ({ onOpenCommandPalette }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Section scrollSpy
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3 shadow-lg shadow-cyber-cyan/5' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-lg bg-cyber-card border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan font-bold font-mono text-lg group-hover:border-cyber-cyan group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
            <span>JT</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-ping opacity-75" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyber-cyan" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-lg font-bold text-slate-100 tracking-wider flex items-center gap-1">
              JT<span className="text-cyber-cyan font-extrabold">.Tech</span>
            </span>
            <span className="text-[10px] text-cyber-muted tracking-widest font-mono flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> SYSTEM ONLINE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all relative ${
                  isActive
                    ? 'text-cyber-cyan bg-cyber-cyan/10 font-semibold'
                    : 'text-slate-300 hover:text-cyber-cyan hover:bg-cyber-card'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-cyber-cyan shadow-[0_0_8px_#06b6d4] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* CLI Terminal Trigger & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-card border border-cyber-cyan/30 text-xs text-cyber-cyan hover:bg-cyber-cyan/10 hover:border-cyber-cyan transition-all group focus:outline-none focus:ring-1 focus:ring-cyber-cyan"
            title="Open Interactive Command Terminal (Ctrl + K)"
          >
            <Terminal className="w-4 h-4 text-cyber-cyan group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline font-mono">CLI Term</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800/80 rounded border border-slate-700">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-cyber-cyan hover:bg-cyber-card border border-slate-800 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-t border-cyber-cyan/20 px-4 pt-3 pb-6 space-y-2 mt-3 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-all ${
                activeSection === link.id
                  ? 'bg-cyber-cyan/15 text-cyber-cyan border-l-4 border-cyber-cyan'
                  : 'text-slate-300 hover:bg-cyber-card hover:text-cyber-cyan'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

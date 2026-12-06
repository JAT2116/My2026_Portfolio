import React from 'react';
import { ChevronUp, ShieldCheck, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-cyber-cyan/15 bg-cyber-bg/90 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand & Status */}
          <div className="space-y-1 text-center md:text-left">
            <p className="text-sm font-bold text-white font-mono flex items-center justify-center md:justify-start gap-2">
              <span>JT</span><span className="text-cyber-cyan">.Tech</span>
              <span className="text-xs font-normal text-slate-500">• Version 2.0</span>
            </p>
            <p className="text-xs text-cyber-muted">
              © {currentYear} Jehiel Arpon Tuan. All Rights Reserved.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
            <a href="#home" className="hover:text-cyber-cyan transition-colors">Home</a>
            <a href="#about" className="hover:text-cyber-cyan transition-colors">About</a>
            <a href="#skills" className="hover:text-cyber-cyan transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyber-cyan transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyber-cyan transition-colors">Contact</a>
          </div>

          {/* System Status & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Status: Nominal</span>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all shadow-sm"
              title="Back to Top"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

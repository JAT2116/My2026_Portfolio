import React, { useState, useEffect } from 'react';
import { Download, ExternalLink, Mail, Phone, Code2, Sparkles, Check, Copy, ArrowRight, Shield } from 'lucide-react';

export const Hero = () => {
  const roles = [
    "Frontend & React Developer",
    "UI/UX Interface Designer",
    "Systems & Web Engineer",
    "Computer Science Scholar"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column - Hero Info */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Internships & Entry-Level Roles</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Jehiel Arpon <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-sky-400 to-indigo-400 cyber-glow-cyan">Tuan</span>
              </h1>
              <div className="h-8 flex items-center font-mono text-lg sm:text-xl text-cyber-cyan font-medium">
                <span className="text-slate-400 mr-2">&gt;</span>
                <span>{displayText}</span>
                <span className="w-2 h-5 bg-cyber-cyan ml-1 animate-pulse" />
              </div>
            </div>

            {/* Tagline Bio */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              Computer Science student building modern, scalable web applications and user-centered digital experiences. Specialized in frontend development, responsive interfaces, and practical software engineering.
            </p>

            {/* Quick Contact Chips with Copy Action */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono">
              <button
                onClick={() => copyToClipboard('jehieltuan@gmail.com', 'email')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-card/80 border border-slate-800 text-slate-300 hover:border-cyber-cyan hover:text-cyber-cyan transition-all group"
              >
                <Mail className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>jehieltuan@gmail.com</span>
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyber-cyan" />
                )}
              </button>

              <button
                onClick={() => copyToClipboard('09070762022', 'phone')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-card/80 border border-slate-800 text-slate-300 hover:border-cyber-cyan hover:text-cyber-cyan transition-all group"
              >
                <Phone className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>+63 907 076 2022</span>
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyber-cyan" />
                )}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyber-cyan/25 hover:shadow-cyber-cyan/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="MY_RESUME.pdf"
                download="Jehiel_Tuan_Resume.pdf"
                className="px-6 py-3 rounded-xl bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10 hover:border-cyber-cyan font-medium text-sm transition-all flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Mini Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
              <div>
                <p className="text-2xl font-extrabold text-white font-mono">BS CS</p>
                <p className="text-xs text-cyber-muted">Degree Candidate</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-cyber-cyan font-mono">5+</p>
                <p className="text-xs text-cyber-muted">Projects Built</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-indigo-400 font-mono">100%</p>
                <p className="text-xs text-cyber-muted">Clean Code Focus</p>
              </div>
            </div>

          </div>

          {/* Right Column - Avatar & Cyber Aura */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 sm:w-72 md:w-80 aspect-square">
              {/* Outer Cyber Glow Ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyber-cyan via-indigo-500 to-purple-500 opacity-30 blur-2xl animate-pulse-glow" />

              {/* Animated Corner Brackets */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-cyber-cyan" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-cyber-cyan" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-cyber-cyan" />

              {/* Main Avatar Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden glass-card p-2 border-2 border-cyber-cyan/30 group">
                <img
                  src="Jehiel.jpeg"
                  alt="Jehiel Arpon Tuan"
                  className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback visual avatar if image path fails
                    e.target.style.display = 'none';
                    e.target.parentNode.classList.add('bg-slate-900', 'flex', 'items-center', 'justify-center');
                  }}
                />

                {/* Tech Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyber-cyan/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyber-cyan" />
                    <span className="font-mono text-slate-200">Jehiel Tuan</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-cyber-cyan/20 text-cyber-cyan font-mono text-[10px]">
                    v2.0 ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { User, Calendar, MapPin, Globe, Award, Shield, UserCheck, Heart, Languages, Scale } from 'lucide-react';

export const About = () => {
  const personalDetails = [
    { label: 'Birthday', value: 'October 16, 1998', icon: Calendar },
    { label: 'Birthplace', value: 'San Juan, San Isidro, N. Samar', icon: MapPin },
    { label: 'Nationality', value: 'Filipino', icon: Globe },
    { label: 'Civil Status', value: 'Single', icon: UserCheck },
    { label: 'Languages', value: 'English, Tagalog, Cebuano, Waray', icon: Languages },
    { label: 'Height / Weight', value: '167.64 cm / 59 kg', icon: Scale },
    { label: 'Religion', value: 'Baptist', icon: Heart },
    { label: 'Academic Path', value: 'BS Computer Science', icon: Award },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <User className="w-3.5 h-3.5" />
            <span>DEV PROFILE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-cyber-cyan cyber-glow-cyan">Jehiel</span>
          </h2>
          <p className="text-cyber-muted text-base">
            Bridging technical functionality with human-centric visual design.
          </p>
        </div>

        {/* Top Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          <div className="glass-card rounded-2xl p-8 space-y-4 border-l-4 border-l-cyber-cyan">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-cyber-cyan font-mono">&lt;Vision /&gt;</span> Developer Journey
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Hi, I’m Jehiel — a Computer Science student passionate about solving real-world problems through reliable software engineering. I build practical, accessible web applications and hardware integrations ranging from student support platforms to IoT sensor networks.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              I value clean architecture, responsive layout systems, maintainability, and continuous learning. My goal is to contribute to forward-thinking tech teams where I can craft effortless interfaces and scalable backends.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 space-y-4 border-l-4 border-l-indigo-500">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-indigo-400 font-mono">&lt;Principles /&gt;</span> Core Values
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-mono text-xs text-cyber-cyan font-bold mb-1">01. UI/UX Clarity</p>
                <p className="text-xs text-slate-300">Interfaces built for effortless navigation & responsive aesthetic harmony.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-mono text-xs text-indigo-400 font-bold mb-1">02. Clean Code</p>
                <p className="text-xs text-slate-300">Modular, readable, and strictly typed component patterns.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-mono text-xs text-purple-400 font-bold mb-1">03. Systems Integration</p>
                <p className="text-xs text-slate-300">Connecting web dashboards with databases, APIs, and micro-controllers.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-mono text-xs text-emerald-400 font-bold mb-1">04. Rapid Iteration</p>
                <p className="text-xs text-slate-300">Constantly adopting modern toolchains, libraries, and frameworks.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Personal Details Specifications Grid */}
        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white font-mono mb-6 flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyber-cyan" />
            <span>TECHNICAL SPECIFICATIONS & PERSONAL DATA</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {personalDetails.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-cyber-bg/70 border border-cyber-border hover:border-cyber-cyan/40 transition-all flex items-start gap-3"
                >
                  <div className="p-2.5 rounded-lg bg-cyber-cyan/10 text-cyber-cyan shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-cyber-muted uppercase tracking-wider">{item.label}</p>
                    <p className="text-xs font-semibold text-slate-200 mt-0.5">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

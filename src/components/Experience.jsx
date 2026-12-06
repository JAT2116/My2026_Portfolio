import React from 'react';
import { GraduationCap, Briefcase, Cpu, CheckCircle } from 'lucide-react';

export const Experience = () => {
  const timelineData = [
    {
      year: '2026',
      title: 'BS in Computer Science',
      type: 'education',
      org: 'Academic Program',
      desc: 'Rigorous coursework and capstone engineering focused on web development, user interface design, database systems, and software architecture.',
      skills: ['Web Architecture', 'Database Management', 'UI/UX Prototypes', 'Data Structures']
    },
    {
      year: '2025',
      title: 'Hands-on Systems Development',
      type: 'work',
      org: 'Full-Stack Web Engineering',
      desc: 'Engineered practical real-world platforms including Student Support System and Fishing Boat Tracker, focusing on real-time data flow, security, and responsive layouts.',
      skills: ['JavaScript ES6', 'PHP & MySQL', 'REST APIs', 'Leaflet.js']
    },
    {
      year: '2025',
      title: 'Arduino & IoT Sensor Integrations',
      type: 'hardware',
      org: 'Embedded Hardware Prototyping',
      desc: 'Prototyped hardware-to-cloud alert systems and IoT atmospheric monitoring using microcontrollers, sensor arrays, and browser dashboards.',
      skills: ['Arduino C++', 'IoT Telemetry', 'Serial Communication', 'Dashboard Data Viz']
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <Briefcase className="w-3.5 h-3.5" />
            <span>MILESTONES & EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experience & <span className="text-cyber-cyan cyber-glow-cyan">Background</span>
          </h2>
          <p className="text-cyber-muted text-base">
            Academic foundation and hands-on systems development timeline.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-cyber-cyan/30 space-y-12">
          {timelineData.map((item, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Node Icon */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-10 h-10 rounded-xl bg-cyber-card border-2 border-cyber-cyan text-cyber-cyan flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-transform">
                {item.type === 'education' ? (
                  <GraduationCap className="w-5 h-5" />
                ) : item.type === 'hardware' ? (
                  <Cpu className="w-5 h-5" />
                ) : (
                  <Briefcase className="w-5 h-5" />
                )}
              </div>

              {/* Content Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 ml-2 border border-cyber-border hover:border-cyber-cyan/50 transition-all space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-0.5 rounded bg-cyber-cyan/10 text-cyber-cyan font-mono text-xs font-bold">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-cyber-muted">{item.org}</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Acquired Competencies */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                    >
                      <CheckCircle className="w-3 h-3 text-cyber-cyan" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

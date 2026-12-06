import React, { useState } from 'react';
import { FolderGit2, Search, ExternalLink, Github, Layers, Info, X, CheckCircle2, ShieldAlert } from 'lucide-react';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 'student-support',
      title: 'Student Support System',
      category: 'web',
      desc: 'A comprehensive web platform that streamlines student services, request tracking, academic support queues, and automated communication.',
      longDesc: 'Designed to replace manual paper request forms with a real-time web portal. Built with robust authentication, role-based access control (Admin, Student, Support Staff), and a dynamic status tracking timeline for requests.',
      features: [
        'Role-based dashboard for students and support staff',
        'Real-time document & query request tracking',
        'Email notifications upon ticket status changes',
        'Searchable archives & administrative analytics'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/jehieltuan/student-support-system',
      demo: '#'
    },
    {
      id: 'boat-tracker',
      title: 'Fishing Boat Tracker System',
      category: 'systems',
      desc: 'GPS-based maritime tracking dashboard for monitoring fishing boat coordinates, geofenced zones, and weather alerts in real time.',
      longDesc: 'Engineered for coastal safety and vessel monitoring. Incorporates dynamic interactive maps, route history playback, emergency SOS beacon alerts, and geofencing threshold warnings for maritime authorities.',
      features: [
        'Interactive Leaflet map visualization',
        'Real-time boat position polling & route telemetry',
        'Geofencing alerts for maritime boundary warnings',
        'Emergency SOS telemetry trigger listener'
      ],
      stack: ['JavaScript', 'Leaflet.js', 'Node.js', 'Express', 'MySQL'],
      github: 'https://github.com/jehieltuan/fishing-boat-tracker',
      demo: '#'
    },
    {
      id: 'env-monitor',
      title: 'Arduino-Based Environmental Monitor',
      category: 'iot',
      desc: 'IoT sensor station collecting ambient temperature, humidity, and air quality metrics rendered on a live web dashboard.',
      longDesc: 'Integrates micro-controller hardware sensors (DHT11/DHT22) with a custom serial data bridge. Pushes real-time atmospheric readings to a dynamic browser interface with threshold alerting.',
      features: [
        'Live multi-sensor metrics streaming',
        'Historical sensor chart analytics with Chart.js',
        'Custom high/low temperature hazard notifications',
        'Microcontroller firmware in C++ / Arduino IDE'
      ],
      stack: ['Arduino', 'C++', 'JavaScript', 'Chart.js', 'Bootstrap'],
      github: 'https://github.com/jehieltuan/arduino-env-monitor',
      demo: '#'
    },
    {
      id: 'sos-device',
      title: 'Smart SOS Emergency Alert Device',
      category: 'iot',
      desc: 'Hardware-enabled emergency SOS trigger sending instant web and SMS alerts with geo-coordinates to designated emergency contacts.',
      longDesc: 'Developed to enhance personal and coastal safety. Features a physical button matrix connected to an ESP/Arduino board that transmits immediate emergency payloads to a central server.',
      features: [
        'Instant physical hardware button emergency trigger',
        'Location coordinate payload generation',
        'Web dashboard priority alert modal popups',
        'MySQL database emergency log auditing'
      ],
      stack: ['Arduino', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/jehieltuan/sos-device',
      demo: '#'
    },
    {
      id: 'portfolio-v2',
      title: 'High-Tech Cyber Portfolio v2',
      category: 'web',
      desc: 'Modern, high-performance portfolio application built with React, Vite, and Tailwind CSS featuring interactive terminal CLI and smooth animations.',
      longDesc: 'A complete overhaul of the personal web portfolio designed to deliver an engaging high-tech experience for recruiters and tech enthusiasts. Features custom canvas particle networks, interactive command palette CLI, dynamic filtering, and modular design.',
      features: [
        'React + Vite modular architecture',
        'Interactive particle constellation canvas background',
        'Command palette CLI modal (Ctrl + K)',
        'Full responsiveness & high-tech cyber glassmorphism'
      ],
      stack: ['React', 'Tailwind CSS', 'Vite', 'JavaScript', 'PHP Backend'],
      github: 'https://github.com/jehieltuan/portfolio',
      demo: '#'
    }
  ];

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'systems', label: 'Systems & Tools' },
    { id: 'iot', label: 'IoT & Hardware' },
  ];

  const filteredProjects = projectsData.filter((project) => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.stack.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED WORKS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projects & <span className="text-cyber-cyan cyber-glow-cyan">Creations</span>
          </h2>
          <p className="text-cyber-muted text-base">
            Selected software platforms, systems development, and IoT hardware projects.
          </p>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeFilter === tab.id
                    ? 'bg-cyber-cyan text-slate-950 font-bold shadow-md shadow-cyber-cyan/30'
                    : 'bg-cyber-card border border-slate-800 text-slate-300 hover:border-cyber-cyan/40 hover:text-cyber-cyan'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tech stack or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-cyber-card border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-2xl border border-slate-800">
            <p className="text-cyber-muted font-mono text-sm">No projects matching your search filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="glass-card rounded-2xl p-6 border border-cyber-border hover:border-cyber-cyan/50 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Card Header & Category Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-[10px] font-mono uppercase tracking-wider">
                      {project.category}
                    </span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-cyber-cyan hover:bg-cyber-card transition-colors"
                      title="View Full Architecture Details"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-800/80">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-cyber-card border border-slate-800 text-slate-300 hover:border-cyber-cyan hover:text-cyber-cyan font-mono text-xs text-center flex items-center justify-center gap-2 transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 py-2 px-3 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan hover:text-slate-950 font-mono text-xs font-bold text-center flex items-center justify-center gap-2 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="glass-card max-w-2xl w-full rounded-2xl p-6 sm:p-8 border border-cyber-cyan/40 relative space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="px-2.5 py-1 rounded bg-cyber-cyan/10 text-cyber-cyan font-mono text-xs">
                  {selectedProject.category.toUpperCase()}
                </span>
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedProject.longDesc}
              </p>

              {/* Key Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyber-cyan uppercase tracking-wider font-bold">Key Architectural Features</h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyber-cyan uppercase tracking-wider font-bold">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-cyber-cyan font-mono text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs font-bold flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-mono hover:bg-slate-700 ml-auto"
                >
                  Close Preview
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

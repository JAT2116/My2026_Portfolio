import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft, Sparkles } from 'lucide-react';

export const CommandPalette = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { text: 'JT-TECH CLI OS v2.0 initialized.', type: 'system' },
    { text: 'Type "help" to list available terminal commands.', type: 'info' }
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { text: `guest@jt-tech:~$ ${cmd}`, type: 'user' }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          text: `AVAILABLE COMMANDS:
  help      - Show this command reference menu
  about     - Output developer summary bio
  skills    - List core programming languages & stacks
  projects  - List featured software & IoT projects
  contact   - Display email & mobile channels
  resume    - Trigger resume CV download link
  clear     - Clear the terminal screen output
  exit      - Close the CLI window overlay`,
          type: 'output'
        });
        break;

      case 'about':
        newHistory.push({
          text: 'Jehiel Arpon Tuan is a BS Computer Science student specializing in Web Development, Frontend Engineering, UI/UX Design, and IoT Systems Integration.',
          type: 'output'
        });
        break;

      case 'skills':
        newHistory.push({
          text: 'CORE STACK: HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS, Bootstrap, PHP, MySQL, C++ / Arduino, Git, Figma, VS Code.',
          type: 'output'
        });
        break;

      case 'projects':
        newHistory.push({
          text: `FEATURED PROJECTS:
  1. Student Support System (PHP/MySQL Web App)
  2. Fishing Boat Tracker System (Leaflet.js/Node.js GPS Dashboard)
  3. Arduino Environmental Monitor (Hardware/Chart.js)
  4. Smart SOS Alert Device (Microcontroller Hardware/Web)
  5. High-Tech Cyber Portfolio v2 (React/Vite)`,
          type: 'output'
        });
        break;

      case 'contact':
        newHistory.push({
          text: `CONTACT DIRECT:
  Email: jehieltuan@gmail.com
  Phone: +63 907 076 2022
  GitHub: github.com/jehieltuan`,
          type: 'output'
        });
        break;

      case 'resume':
        newHistory.push({
          text: 'CV document download link opened: MY_RESUME.pdf',
          type: 'output'
        });
        window.open('MY_RESUME.pdf', '_blank');
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        return;

      case '':
        break;

      default:
        newHistory.push({
          text: `Command not recognized: "${cmd}". Type "help" for a list of available commands.`,
          type: 'error'
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-2xl w-full rounded-2xl border border-cyber-cyan/40 shadow-2xl overflow-hidden flex flex-col h-[480px]">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-slate-950/90 border-b border-cyber-cyan/20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan">
            <TerminalIcon className="w-4 h-4" />
            <span>guest@jt-tech-terminal:~ (bash)</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Output */}
        <div className="p-4 flex-1 overflow-y-auto font-mono text-xs space-y-2 bg-slate-950/70">
          {history.map((item, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                item.type === 'user'
                  ? 'text-white font-bold'
                  : item.type === 'error'
                  ? 'text-rose-400'
                  : item.type === 'system'
                  ? 'text-cyber-cyan font-bold'
                  : 'text-slate-300'
              }`}
            >
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Command Input */}
        <form onSubmit={handleSubmit} className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
          <span className="text-cyber-cyan font-mono text-xs font-bold pl-2">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or command..."
            className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-cyber-cyan/20 text-cyber-cyan hover:bg-cyber-cyan hover:text-slate-950 transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>
    </div>
  );
};

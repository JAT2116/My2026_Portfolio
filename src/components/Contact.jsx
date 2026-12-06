import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check, AlertCircle, CheckCircle2, Globe, Github, Linkedin, Facebook, Instagram } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if running under file:// protocol
    if (window.location.protocol === 'file:') {
      setStatus({
        type: 'error',
        message: 'Direct file:// protocol detected. PHP email backend requires XAMPP Apache running at http://localhost/My-Portfolio-V2-main/. Alternatively, email directly to jehieltuan@gmail.com.'
      });
      return;
    }

    setStatus({ type: 'sending', message: 'Encrypting and transmitting message payload...' });

    // Determine endpoint based on URL location (root vs dist/ subfolder)
    const phpEndpoint = window.location.pathname.includes('/dist/')
      ? '../send_email.php'
      : 'send_email.php';

    try {
      const res = await fetch(phpEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        throw new Error('Server returned invalid non-JSON response. Please verify Apache PHP configuration.');
      }

      if (res.ok && data.status === 'success') {
        setStatus({
          type: 'success',
          message: 'Transmission successful! Thank you for reaching out. I will respond promptly.'
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Transmission failed. Please try again or email directly.');
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Network error occurred during message submission.'
      });
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let’s <span className="text-cyber-cyan cyber-glow-cyan">Connect</span>
          </h2>
          <p className="text-cyber-muted text-base">
            Open for internships, junior developer positions, capstone collaborations, and freelance projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-cyber-border">
              <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <span>&lt;Direct_Channels /&gt;</span>
              </h3>

              {/* Email Chip */}
              <div className="p-4 rounded-xl bg-cyber-bg/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-cyber-muted font-mono">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-cyber-cyan" /> Email</span>
                  <button
                    onClick={() => copyToClipboard('jehieltuan@gmail.com', 'email')}
                    className="text-cyber-cyan hover:underline flex items-center gap-1"
                  >
                    {copiedField === 'email' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-sm font-semibold text-white font-mono break-all">jehieltuan@gmail.com</p>
              </div>

              {/* Phone Chip */}
              <div className="p-4 rounded-xl bg-cyber-bg/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-cyber-muted font-mono">
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-cyber-cyan" /> Mobile</span>
                  <button
                    onClick={() => copyToClipboard('09070762022', 'phone')}
                    className="text-cyber-cyan hover:underline flex items-center gap-1"
                  >
                    {copiedField === 'phone' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-sm font-semibold text-white font-mono">+63 907 076 2022</p>
              </div>

              {/* Social Channels */}
              <div className="pt-2 space-y-3">
                <p className="text-xs font-mono text-cyber-muted uppercase tracking-wider">Social & Coding Profiles</p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://facebook.com/share/17r9CQNZcv/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-cyber-card border border-slate-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan transition-all"
                    title="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com/jehieltuan?igsh=bHk0NmsybGEyaDB5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-cyber-card border border-slate-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan transition-all"
                    title="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://github.com/jehieltuan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-cyber-card border border-slate-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan transition-all"
                    title="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-cyber-border space-y-6">
              <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <span>Send a Message</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-cyber-muted mb-1">
                    YOUR NAME
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Recruiter"
                    className="w-full px-4 py-3 rounded-xl bg-cyber-bg border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-cyber-muted mb-1">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-cyber-bg border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-cyber-muted mb-1">
                    MESSAGE PAYLOAD
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-cyber-bg border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
                  />
                </div>

                {/* Status Feedback Alerts */}
                {status.type !== 'idle' && (
                  <div
                    className={`p-4 rounded-xl border text-xs font-mono flex items-start gap-3 ${
                      status.type === 'sending'
                        ? 'bg-cyber-cyan/10 border-cyber-cyan/40 text-cyber-cyan'
                        : status.type === 'success'
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                        : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {status.type === 'sending' && <Send className="w-4 h-4 animate-spin shrink-0 mt-0.5" />}
                    {status.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                    {status.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === 'sending'}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-cyber-cyan/25 hover:shadow-cyber-cyan/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

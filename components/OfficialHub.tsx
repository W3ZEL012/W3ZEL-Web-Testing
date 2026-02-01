
import React, { useState, useEffect } from 'react';

interface OfficialHubProps {
  onReset: () => void;
}

const OfficialHub: React.FC<OfficialHubProps> = ({ onReset }) => {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col font-sans overflow-hidden">
      {/* Background Layer: Grid & Atmosphere */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* Top Header Navigation */}
      <header className="relative z-10 w-full p-8 md:p-12 flex justify-between items-center border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="flex items-center space-x-6 cursor-pointer group" onClick={onReset}>
          <div className="text-2xl font-black tracking-tighter border-2 border-white px-2 py-0.5 group-hover:bg-white group-hover:text-black transition-all">W</div>
          <div className="flex flex-col">
            <span className="text-sm font-black uppercase tracking-[0.3em]">Project Archive</span>
            <span className="text-[10px] text-white/30 uppercase tracking-[0.1em]">Access Level: Administrator</span>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/30">System Time</span>
            <span className="text-xs font-mono">{new Date().toLocaleTimeString()}</span>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-gold">Uplink Active</span>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <section className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-1 px-8 md:px-12 py-8">
        
        {/* Left Column: Server Status */}
        <div className="lg:col-span-4 flex flex-col space-y-1">
          <div className="bg-white/5 p-8 border border-white/5">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-6">Dev Server Cluster</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-white/5 border border-white/10">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest">Mainframe_01</span>
                  <span className="text-[10px] text-white/30 font-mono">Location: US-EAST-1</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]"></div>
                  <span className="text-[10px] font-black text-gold uppercase">Running</span>
                </div>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 border border-white/10 opacity-50">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest">Render_Node_Alpha</span>
                  <span className="text-[10px] text-white/30 font-mono">Standby Mode</span>
                </div>
                <span className="text-[10px] font-black uppercase">Idle</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 border border-white/5 flex-1 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-2">Build Telemetry</span>
            <div className="text-5xl font-rockstar tracking-tighter uppercase mb-2">12.4 TB/s</div>
            <span className="text-[10px] uppercase tracking-widest text-white/20">Real-time throughput</span>
          </div>
        </div>

        {/* Center: Hero/Visual Archive */}
        <div className="lg:col-span-5 relative overflow-hidden group border border-white/5">
          <img 
            alt="Hardware Blueprint" 
            className="w-full h-full object-cover grayscale opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-1000" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ11VKvykv4cUornLgcsaxhJkQIdDbmwKVKIfciXDjTiVh109w1uMr0fDNh9qaLF63F6wTqvq7Klz6bbpQN40TzoNA_SAzCvsug_PdbCHoHtWt-FxKPg1qG09pze9fayvfThw-nO40tXEJHpKoFXf_Xv_Nj4u5POLw-yrmu-jdn5rwQKpx4jfYSgdFbRCSv8LCh7g9iIgEgppncB6j0yFNU_9cGUptaN6q8HJXgQFzjaB5a5kkDpxvi50IEV8ivWk7iNg9uBpimK0q"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-24 h-[1px] bg-gold mb-8"></div>
            <h2 className="text-4xl md:text-6xl font-black font-rockstar uppercase tracking-tighter leading-none mb-4">
              Hardware<br/>Phase 04
            </h2>
            <p className="max-w-xs text-xs text-white/40 uppercase tracking-[0.2em] leading-relaxed">
              Consolidation of neural processing units and heat dissipation architecture complete.
            </p>
          </div>
        </div>

        {/* Right Column: Metrics */}
        <div className="lg:col-span-3 flex flex-col space-y-1">
          <div className="bg-white/5 p-8 border border-white/5 flex-1 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-4">Project Uptime</span>
            <div className="text-6xl font-mono tracking-tighter text-white font-bold">
              {formatUptime(uptime)}
            </div>
          </div>
          <div className="bg-white/5 p-8 border border-white/5">
             <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-6">Manifest Quicklink</h3>
             <ul className="space-y-4">
                {['System_Logs.log', 'Kernel_V4.patch', 'Asset_Bundle_09'].map((link) => (
                  <li key={link} className="flex items-center space-x-3 group cursor-pointer">
                    <span className="material-symbols-outlined text-sm text-white/20 group-hover:text-gold transition-colors">description</span>
                    <span className="text-[10px] font-mono text-white/40 group-hover:text-white transition-colors uppercase">{link}</span>
                  </li>
                ))}
             </ul>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="relative z-10 w-full p-8 md:p-12 flex flex-col md:flex-row justify-between items-center border-t border-white/5 bg-black/40">
        <div className="flex space-x-8 mb-8 md:mb-0">
          <a href="#" className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">Documentation</a>
          <a href="#" className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">Security Audit</a>
          <a href="#" className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">API Keys</a>
        </div>
        <div className="flex items-center space-x-4">
           <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20">Version 4.2.0-STABLE</span>
           <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
           <button 
            onClick={onReset}
            className="text-[9px] font-black uppercase tracking-[0.4em] px-6 py-2 border border-white/10 hover:bg-white hover:text-black transition-all"
           >
            Terminate Session
           </button>
        </div>
      </footer>
    </main>
  );
};

export default OfficialHub;

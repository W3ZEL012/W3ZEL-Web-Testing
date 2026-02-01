
import React from 'react';

interface LaunchWindowProps {
  onBack: () => void;
}

const LaunchWindow: React.FC<LaunchWindowProps> = ({ onBack }) => {
  const specs = [
    { label: "Architecture", value: "null" },
    { label: "GPU Power", value: "null" },
    { label: "Memory", value: "null" },
    { label: "Throughput", value: "null" },
  ];

  return (
    <main className="relative min-h-[120vh] bg-[#050505] flex flex-col items-center overflow-x-hidden pt-32 pb-64">
      {/* Cinematic Background */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.03]">
          <span className="watermark font-bebas transform -rotate-12 scale-150">WEBOX NEXT</span>
        </div>
        
        {/* Lens Flare Effect */}
        <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] opacity-20"></div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-90"></div>
      </div>

      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 md:px-12 py-10 backdrop-blur-md bg-black/20 border-b border-white/5">
        <div 
          className="flex items-center space-x-4 cursor-pointer hover:opacity-70 transition-opacity group"
          onClick={onBack}
        >
          <div className="text-2xl font-black tracking-tighter border-2 border-white px-2 py-0.5">W</div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black tracking-[0.3em] uppercase">Return to Node</span>
          </div>
        </div>
        <div className="text-[10px] font-black tracking-[0.5em] text-white/30 uppercase">Build Identity: WHITE_EDITION_2026</div>
      </nav>

      <div className="relative z-10 flex flex-col items-center text-center px-4 mt-20">
        <div className="mb-12">
          <div className="inline-block px-4 py-1 border border-white/10 bg-white/5 rounded-full mb-6">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gold">Production Confirmed</span>
          </div>
          <h2 className="text-xs md:text-sm font-black tracking-[1.5em] mb-4 text-white/40 uppercase pl-[1.5em]">
            Release Window
          </h2>
          <h1 className="font-cinematic text-[8rem] md:text-[14rem] lg:text-[18rem] leading-[0.85] uppercase tracking-tighter transition-transform hover:scale-[1.02] duration-700">
            2026
          </h1>
        </div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-20 max-w-5xl w-full px-8">
          {specs.map((spec) => (
            <div key={spec.label} className="flex flex-col items-center border-t border-white/5 pt-8 group">
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 mb-2 group-hover:text-gold transition-colors">{spec.label}</span>
              <span className="text-xl md:text-2xl font-rockstar uppercase tracking-tighter">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-32 flex flex-col items-center">
          <p className="max-w-md text-sm text-white/40 leading-relaxed font-light tracking-wide italic mb-12">
            "A seamless fusion of neural architecture and raw silicon power. The next evolution of the digital playground begins here."
          </p>
          
          <div className="flex items-center gap-12 opacity-40">
            <svg className="w-8 h-8 fill-white hover:fill-gold transition-colors" viewBox="0 0 24 24">
              <path d="M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M12,20C7.58,20 4,16.42 4,12C4,7.58 7.58,4 12,4C16.42,4 20,7.58 20,12C20,16.42 16.42,20 12,20M12,11L15,13L12,15L9,13L12,11Z"></path>
            </svg>
            <div className="h-8 w-px bg-white/10"></div>
            <svg className="w-8 h-8 fill-white hover:fill-gold transition-colors" viewBox="0 0 24 24">
              <path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="fixed bottom-12 left-0 right-0 flex flex-col items-center z-20 pointer-events-none group">
        <div className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>
        <div className="flex flex-col items-center gap-4 text-white/50 animate-pulse">
          <span className="text-[10px] font-bold tracking-[0.8em] uppercase pl-[0.8em] mb-2">Deep Dive</span>
          <span className="material-symbols-outlined text-lg animate-bounce">keyboard_double_arrow_down</span>
        </div>
      </div>
    </main>
  );
};

export default LaunchWindow;

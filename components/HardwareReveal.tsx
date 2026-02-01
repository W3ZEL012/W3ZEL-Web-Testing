
import React from 'react';

interface HardwareRevealProps {
  onInitiate: () => void;
}

const HardwareReveal: React.FC<HardwareRevealProps> = ({ onInitiate }) => {
  // Generate a few random particles for the energy flow effect
  const particles = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    left: 40 + Math.random() * 20,
  }));

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 overflow-x-hidden bg-black">
      <div className="absolute inset-0 vignette z-20 pointer-events-none"></div>
      
      {/* Dynamic Lighting Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[140%] h-[80%] bg-white/[0.03] blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-white/5 to-transparent opacity-20"></div>
      </div>

      <header className="absolute top-0 left-0 w-full p-8 md:p-12 flex justify-center items-center z-50">
        <div className="flex items-center space-x-4 animate-[flicker_5s_steps(1)_infinite]">
          <div className="text-3xl md:text-4xl font-black tracking-tighter uppercase font-rockstar border-4 border-white px-3 py-1">W</div>
          <span className="text-xl md:text-2xl font-bold tracking-[0.4em] uppercase hidden md:block">WEBOX</span>
        </div>
      </header>

      <div className="relative z-30 flex flex-col items-center justify-center w-full max-w-4xl px-8 mt-12">
        <div className="relative group">
          {/* Shadow/Glow base */}
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[150%] h-24 bg-white/10 blur-[80px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-1000"></div>
          
          {/* The Console Body */}
          <div className="relative w-56 md:w-72 h-[340px] md:h-[440px] bg-[#fdfdfd] rounded-sm animate-breathe shadow-[0_0_120px_rgba(255,255,255,0.08)] transform-gpu transition-all duration-1000 group-hover:scale-[1.05] group-hover:-translate-y-4 flex flex-col overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-black/5"></div>
            
            {/* Shimmering surface effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-[0.05] animate-pulse-glow pointer-events-none"></div>

            {/* Rear Ports/Details */}
            <div className="absolute bottom-16 right-8 flex flex-col items-end space-y-6 opacity-40">
              <div className="w-16 h-1 bg-black/20 rounded-full"></div>
              <div className="w-10 h-1 bg-black/10 rounded-full"></div>
            </div>

            {/* Central Focal Point (Glowing Core) with Particles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center w-full h-full justify-center">
              <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-black/10 to-transparent opacity-50"></div>
              
              {/* Particle Container */}
              <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                  <div 
                    key={p.id}
                    className="absolute w-1 h-1 bg-black/20 rounded-full animate-float"
                    style={{
                      left: `${p.left}%`,
                      bottom: '-10px',
                      animation: `float ${p.duration}s infinite linear`,
                      animationDelay: `${p.delay}s`,
                      opacity: 0.2
                    }}
                  />
                ))}
              </div>

              <div className="relative flex items-center justify-center my-6 z-10">
                <div className="absolute inset-0 bg-white blur-xl animate-ping opacity-20 scale-150"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_20px_white] animate-pulse"></div>
              </div>

              <div className="w-[1px] h-32 md:h-40 bg-gradient-to-b from-transparent via-black/20 to-transparent"></div>
            </div>

            {/* Front Power Indicator */}
            <div className="absolute top-16 left-10 w-4 h-4 border border-black/10 rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-black/10 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <div className="mt-16 md:mt-20 text-center z-40 w-full">
          <h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black font-rockstar tracking-tighter uppercase leading-[0.85] animate-[flicker_4s_steps(1)_infinite] opacity-90 mb-8">
            WEBOX
          </h1>
          
          <div className="flex flex-col items-center space-y-8">
            <button 
              onClick={onInitiate}
              className="relative min-w-[280px] md:min-w-[350px] px-10 py-6 md:py-8 bg-white text-black font-black uppercase tracking-[0.4em] text-lg md:text-xl hover:bg-gold transition-all duration-300 group shadow-[0_30px_60px_rgba(0,0,0,0.5)] active:scale-95 flex items-center justify-center overflow-hidden"
            >
              <span className="relative z-10">Initialize System</span>
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            </button>
            
            <div className="flex items-center space-x-6 opacity-40">
               <div className="w-12 h-px bg-white/30"></div>
               <span className="text-[10px] md:text-xs font-medium tracking-[1.2em] uppercase pl-4">Neural Sync Ready</span>
               <div className="w-12 h-px bg-white/30"></div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 0.4; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-300px); opacity: 0; }
        }
        .animate-float {
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </main>
  );
};

export default HardwareReveal;

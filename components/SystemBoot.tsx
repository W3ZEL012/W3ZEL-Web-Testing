
import React, { useState, useEffect, useRef } from 'react';

interface SystemBootProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "[OK] INITIALIZING WEBOX KERNEL V4.2.0",
  "[OK] CORE ALLOCATION: 120 TFLOPS IDENTIFIED",
  "[OK] V-RAM SYNC: 32GB GDDR7 SECURE",
  "[WAIT] CALIBRATING RAY TRACING ENGINE...",
  "[OK] RT CORES: ACTIVE",
  "[OK] NEURAL LINK: ESTABLISHED",
  "[OK] MEMORY MAPPING: COMPLETE",
  "[OK] GRAPHICS PIPELINE: VULKAN-NEXT READY",
  "[WAIT] BUILDING SHADER CACHE...",
  "[OK] SHADERS COMPILED (14,204 OBJECTS)",
  "[OK] LOADING ASSETS: 4K_TEX_001.PAK",
  "[OK] LOADING ASSETS: GEOM_ENV_PRO.PAK",
  "[OK] DECRYPTING USER INTERFACE PROTOCOLS",
  "[OK] SYSTEM INTEGRITY: 100%",
  "[SYSTEM] HANDOVER TO OS INITIATED...",
  "[SYSTEM] ONLINE"
];

const SystemBoot: React.FC<SystemBootProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < BOOT_LOGS.length) {
        const nextLog = BOOT_LOGS[currentLogIndex];
        if (nextLog) {
          setLogs(prev => [...prev, nextLog]);
        }
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
        setIsFinished(true);
        setTimeout(onComplete, 1200);
      }
    }, 120);

    const progInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    return () => {
      clearInterval(logInterval);
      clearInterval(progInterval);
    };
  }, [onComplete]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className={`fixed inset-0 bg-black z-[150] flex flex-col font-mono p-8 md:p-24 overflow-hidden transition-all duration-1000 ${isFinished ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}>
      <div className="flex-1 flex flex-col justify-end overflow-hidden">
        <div ref={scrollRef} className="overflow-y-auto space-y-1 text-white/60 text-[10px] md:text-xs pr-4 custom-scrollbar">
          {logs.map((log, i) => (
            <div key={i} className={`flex items-start space-x-4 ${(log && typeof log === 'string' && (log.includes('OK') || log.includes('ONLINE'))) ? 'text-white' : 'text-gold animate-pulse'}`}>
              <span className="opacity-30 whitespace-nowrap">
                [{new Date().toLocaleTimeString([], { hour12: false, fractionalSecondDigits: 3 } as any)}]
              </span>
              <span className={`${log.includes('ONLINE') ? 'text-xl md:text-2xl font-bold tracking-[0.2em] text-gold mt-4 mb-8 block' : ''}`}>{log}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex-shrink-0">
        <div className="flex justify-between items-end mb-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-1">System Status</span>
            <span className={`text-xl md:text-3xl text-white font-black tracking-tighter italic uppercase transition-all duration-300 ${progress === 100 ? 'text-gold' : ''}`}>
              {progress === 100 ? 'System Synchronized' : 'Building Environment'}
            </span>
          </div>
          <span className={`text-4xl md:text-6xl text-white font-black transition-all ${progress === 100 ? 'animate-pulse' : ''}`}>{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/10 overflow-hidden rounded-full">
          <div 
            className={`h-full bg-white shadow-[0_0_20px_white] transition-all duration-100 ease-out ${progress === 100 ? 'bg-gold shadow-[0_0_30px_#D4AF37]' : ''}`} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Futuristic scanning element */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="w-full h-full border-[20px] md:border-[50px] border-white/5 rounded-full animate-pulse scale-150"></div>
      </div>
    </div>
  );
};

export default SystemBoot;

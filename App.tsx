
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppScene } from './types';
import HardwareReveal from './components/HardwareReveal';
import SystemBoot from './components/SystemBoot';
import LaunchWindow from './components/LaunchWindow';
import OfficialHub from './components/OfficialHub';
import AIInterface from './components/AIInterface';

const App: React.FC = () => {
  const [scene, setScene] = useState<AppScene>('REVEAL');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const sceneTransitionTimeout = useRef<number | null>(null);

  const handleSceneChange = useCallback((newScene: AppScene) => {
    if (transitioning) return;
    
    setTransitioning(true);
    if (sceneTransitionTimeout.current) window.clearTimeout(sceneTransitionTimeout.current);
    
    sceneTransitionTimeout.current = window.setTimeout(() => {
      setScene(newScene);
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 800);
  }, [transitioning]);

  // Handle the scroll transition from Launch to Hub
  useEffect(() => {
    if (scene !== 'LAUNCH') return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Threshold for the "Wormhole" transition into the dashboard
      if (scrollY > windowHeight * 0.18) {
        handleSceneChange('HUB');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scene, handleSceneChange]);

  return (
    <div className="relative min-h-screen bg-background-dark overflow-x-hidden selection:bg-gold selection:text-black">
      {/* Global Overlays */}
      <div className="grain-overlay" />
      <div className="scanlines" />
      
      {/* Scene Transitions */}
      <div className={`min-h-screen transition-all duration-1000 ease-in-out ${transitioning ? 'opacity-0 scale-[1.02] blur-xl' : 'opacity-100 scale-100 blur-0'}`}>
        {scene === 'REVEAL' && (
          <HardwareReveal onInitiate={() => handleSceneChange('BOOTING')} />
        )}
        {scene === 'BOOTING' && (
          <SystemBoot onComplete={() => handleSceneChange('LAUNCH')} />
        )}
        {scene === 'LAUNCH' && (
          <LaunchWindow onBack={() => handleSceneChange('REVEAL')} />
        )}
        {scene === 'HUB' && (
          <OfficialHub onReset={() => handleSceneChange('REVEAL')} />
        )}
      </div>

      {/* AI Interface Overlay - High Z-Index */}
      <AIInterface isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />

      {/* Persistent AI Trigger */}
      <div className={`fixed top-24 right-8 md:right-12 z-[100] transition-all duration-700 ${transitioning ? 'translate-x-32 opacity-0' : 'translate-x-0 opacity-100'}`}>
        <button 
          onClick={() => setIsAiOpen(!isAiOpen)}
          className={`flex items-center space-x-3 bg-black/60 backdrop-blur-lg border border-white/10 px-6 py-3 transition-all duration-300 hover:bg-white hover:text-black group ${isAiOpen ? 'bg-white text-black' : ''} shadow-[0_10px_40px_rgba(0,0,0,0.8)]`}
        >
          <span className="text-[11px] font-black uppercase tracking-[0.3em]">
            {isAiOpen ? 'Disconnect' : 'Connect AI'}
          </span>
          <div className="relative flex items-center justify-center">
            <span className={`material-symbols-outlined text-sm ${isAiOpen ? 'animate-pulse' : ''}`}>
              sensors
            </span>
            {!isAiOpen && (
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-gold rounded-full animate-ping"></span>
            )}
          </div>
        </button>
      </div>

      {/* Warm Flicker Transition Overlay */}
      {transitioning && (
        <div className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center pointer-events-none">
          <div className="w-24 h-[1px] bg-white/80 animate-pulse mb-4"></div>
          <div className="text-[10px] font-black text-white/20 uppercase tracking-[1em] animate-pulse">Syncing...</div>
          <div className="absolute inset-0 bg-gold/5 animate-[flicker_0.15s_infinite]"></div>
        </div>
      )}
    </div>
  );
};

export default App;

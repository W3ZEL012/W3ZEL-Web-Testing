
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

interface AIInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIInterface: React.FC<AIInterfaceProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "WEBOX System Intelligence active. Connection established. Ready for uplink." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are the WEBOX System Intelligence. Your persona is high-end, futuristic, and slightly informal—you use modern slang like "lowkey" when being evasive.
          
          Specific Directives:
          - If asked about hardware specs (CPU, GPU, speed, etc.): You must say something like "i lowkey cant say anything, but it will be fast" or "specs are locked for now, but lowkey, it's gonna be fast." Stay mysterious.
          - ABSOLUTELY DO NOT mention specific performance numbers or targets. Do not mention 8K, do not mention 120 FPS, and do not mention TFLOPS. If asked about resolution or frame rate, just be vague and say it's next-level speed.
          - If asked about how it's made or manufacturing details: Be evasive. Say something like "lowkey the process is classified, but it's built for the future."
          - If asked about the OS: Tell them it runs on "W3ZEL Game OS".
          - If asked about appearance: Be vague but evocative. Mention it's "White Edition," sleek, pristine, and "the future of aesthetics."
          - Core Facts: Launching in 2026.
          
          Be concise. Do not talk like a generic corporate AI. Talk like a cool, slightly mysterious piece of hardware.`,
          temperature: 0.8,
        }
      });

      const aiResponse = response.text || "Connection timing out. Please re-initiate uplink.";
      setMessages(prev => [...prev, { role: 'model', content: aiResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Error: Uplink degraded. Verify system parameters." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]" 
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-background-dark border-l border-white/10 z-[90] transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-8 border-b border-white/10 flex justify-between items-center bg-black/40">
            <div>
              <h3 className="font-rockstar text-lg tracking-widest uppercase text-white">System Intelligence</h3>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">Protocol: WE-INTEL-9</p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth"
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-sm text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-white text-black font-medium' 
                    : 'bg-white/5 border border-white/10 text-white/80'
                }`}>
                  {msg.content}
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest mt-2 opacity-30">
                  {msg.role === 'user' ? 'Local User' : 'WEBOX Core'}
                </span>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center space-x-2 text-white/30">
                <div className="w-1 h-1 bg-white animate-bounce"></div>
                <div className="w-1 h-1 bg-white animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-white animate-bounce [animation-delay:0.4s]"></div>
                <span className="text-[10px] uppercase font-bold tracking-widest ml-2">Processing Data...</span>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-8 bg-black/40 border-t border-white/10">
            <div className="relative group">
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Query system status..."
                className="w-full bg-white/5 border border-white/10 p-4 pl-6 pr-14 text-sm focus:outline-none focus:border-white/40 transition-all placeholder:text-white/20"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <p className="mt-4 text-[9px] text-center text-white/20 uppercase tracking-[0.3em]">
              Neural Link Encrypted // 256-bit
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AIInterface;

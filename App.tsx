
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AIChatAssistant from './components/AIChatAssistant';
import { PORTFOLIO_DATA } from './constants';
import { ShieldCheck, Zap } from 'lucide-react';

const M = motion as any;

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      // Check if user has already authorized through the bridge
      if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setIsConnected(hasKey);
      } else {
        // Fallback for environments where aistudio might not be present or needed
        setIsConnected(true);
      }
    };
    checkConnection();
  }, []);

  const handleConnect = async () => {
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      try {
        await window.aistudio.openSelectKey();
        // As per protocol, assume success after triggering the selection dialog
        setIsConnected(true);
      } catch (err) {
        console.error("Failed to open key selection:", err);
      }
    }
  };

  if (isConnected === false) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 selection:bg-sky-500">
        <M.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-panel rounded-[2.5rem] p-10 text-center border-sky-500/20 shadow-2xl shadow-sky-500/10"
        >
          <div className="w-20 h-20 bg-sky-500/20 rounded-3xl flex items-center justify-center text-sky-400 mx-auto mb-8 border border-sky-500/30">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-outfit font-bold mb-4 text-white">Initialize AI Studio</h1>
          <p className="text-slate-400 mb-10 leading-relaxed">
            To enable Mohit's AI Assistant and interactive features, please connect using your secure AI Studio project.
          </p>
          <button 
            onClick={handleConnect}
            className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-sky-500/20 group"
          >
            <Zap size={20} className="group-hover:fill-current" />
            Connect to AI Studio
          </button>
          <p className="mt-6 text-xs text-slate-500">
            By connecting, you enable Gemini 2.5 Flash capabilities. <br />
            Learn about <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-sky-500 hover:underline">billing and documentation</a>.
          </p>
        </M.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-sky-500 selection:text-white bg-[#020617]">
      {/* Dynamic Background Noise/Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none -z-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>

      <Navbar />
      
      <AnimatePresence>
        {isConnected && (
          <main>
            <Hero />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
          </main>
        )}
      </AnimatePresence>
      
      <footer className="py-16 border-t border-white/5 text-slate-500 text-sm bg-slate-950/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-outfit font-bold gradient-text mb-2">MS.</h3>
              <p className="text-slate-400">Engineering future-ready web experiences.</p>
            </div>
            <div className="flex gap-8">
              {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map(link => (
                <M.a 
                  key={link}
                  href="#" 
                  whileHover={{ y: -5, color: "#38bdf8" }}
                  className="transition-colors font-medium"
                >
                  {link}
                </M.a>
              ))}
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600">
            <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with passion & AI.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <AIChatAssistant />
    </div>
  );
};

export default App;

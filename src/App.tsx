import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glitch Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 border border-neon-cyan/30 rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 border border-neon-magenta/30 rotate-45" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-neon-cyan/20" />
      </div>

      {/* Header */}
      <header className="z-10 mb-8 text-center">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-6xl font-pixel text-neon-cyan glitch mb-2"
          data-text="NEON_GLITCH.SYS"
        >
          NEON_GLITCH.SYS
        </motion.h1>
        <p className="font-mono text-[10px] md:text-xs text-neon-magenta tracking-[0.5em] uppercase">
          Snake Protocol // Audio Interface // v2.0.4
        </p>
      </header>

      {/* Main Content */}
      <main className="z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-6xl">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="order-2 lg:order-1"
        >
          <MusicPlayer />
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="order-1 lg:order-2"
        >
          <SnakeGame />
        </motion.div>

        {/* System Status Sidebar (Desktop) */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="hidden xl:flex flex-col gap-4 order-3"
        >
          <div className="p-4 neon-border bg-black/50 w-48">
            <h4 className="font-pixel text-[10px] text-neon-cyan mb-2">SYSTEM_LOG</h4>
            <div className="font-mono text-[8px] text-white/40 space-y-1">
              <p>{">"} INITIALIZING_SNAKE_CORE...</p>
              <p>{">"} LOADING_AUDIO_BUFFERS...</p>
              <p className="text-neon-magenta">{">"} WARNING: GLITCH_DETECTED</p>
              <p>{">"} STABILIZING_NEON_GRID...</p>
              <p>{">"} READY_FOR_INPUT</p>
            </div>
          </div>
          <div className="p-4 neon-border-magenta bg-black/50 w-48">
            <h4 className="font-pixel text-[10px] text-neon-magenta mb-2">HARDWARE_STATS</h4>
            <div className="space-y-2">
              <div className="h-1 bg-white/10 w-full">
                <motion.div 
                  animate={{ width: ['20%', '80%', '40%'] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="h-full bg-neon-magenta" 
                />
              </div>
              <div className="h-1 bg-white/10 w-full">
                <motion.div 
                  animate={{ width: ['60%', '30%', '90%'] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="h-full bg-neon-cyan" 
                />
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer Decoration */}
      <footer className="z-10 mt-12 w-full max-w-4xl border-t border-white/10 pt-4 flex justify-between items-center font-mono text-[8px] text-white/20 uppercase tracking-widest">
        <span>© 2026 NEON_VOID_INDUSTRIES</span>
        <div className="flex gap-4">
          <span>LATENCY: 14MS</span>
          <span>FPS: 60</span>
          <span className="text-neon-cyan">ENCRYPTED</span>
        </div>
      </footer>
    </div>
  );
}

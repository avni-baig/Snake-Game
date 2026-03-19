import React from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 243, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.2) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }} 
      />
      <div className="scanline" />

      <header className="relative z-10 mb-16 text-center">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-7xl font-black italic uppercase tracking-tighter text-white mb-2"
        >
          NEON <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-magenta">ARCADE</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.5em]"
        >
          RETRO VIBES • MODERN BEATS • HIGH SCORES
        </motion.p>
      </header>

      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 px-4">
        <motion.div 
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:mt-20"
        >
          <MusicPlayer />
        </motion.div>

        <motion.div 
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <SnakeGame />
        </motion.div>
      </main>

      <div className="absolute bottom-8 left-0 w-full flex justify-center opacity-10">
        <div className="h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cyberpunk Dreams",
    artist: "AI SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1508921334172-b68ed335b38a?auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 2,
    title: "Neon Horizon",
    artist: "GLITCH MASTER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=200&h=200"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="w-[320px] bg-[#0a0a0a] p-5 rounded-2xl neon-border-magenta relative overflow-hidden">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/10">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale opacity-80"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white truncate uppercase tracking-tight">{currentTrack.title}</h3>
          <p className="text-[10px] text-neon-magenta font-mono uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mb-4">
        <button onClick={handlePrev} className="text-zinc-500 hover:text-white transition-colors">
          <SkipBack className="w-4 h-4" />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform"
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
        </button>
        <button onClick={handleNext} className="text-zinc-500 hover:text-white transition-colors">
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        <div className="h-[3px] w-full bg-zinc-900 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-magenta"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <Music className="w-2 h-2" />
            <span>NOW PLAYING</span>
          </div>
          <div className="flex items-center gap-1">
            <Volume2 className="w-2 h-2" />
            <span>STEREO</span>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
};

const Music = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
  </svg>
);

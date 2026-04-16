import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEON_DREAMS.EXE",
    artist: "CYBER_PUNK_AI",
    duration: "3:45",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "GLITCH_IN_THE_VOID",
    artist: "NULL_POINTER",
    duration: "4:20",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "SYNTH_WAVE_01",
    artist: "RETRO_BOT",
    duration: "2:55",
    color: "#ffff00"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => (p >= 100 ? 0 : p + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-[400px] p-6 neon-border bg-black/80 backdrop-blur-md">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 neon-border flex items-center justify-center bg-black overflow-hidden relative">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="text-neon-cyan"
          >
            <Music2 size={32} />
          </motion.div>
          {isPlaying && (
            <div className="absolute inset-0 flex items-end justify-around p-1">
              {[1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  animate={{ height: ['20%', '80%', '40%', '90%', '20%'] }}
                  transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                  className="w-1 bg-neon-cyan"
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="font-pixel text-sm text-neon-cyan truncate glitch" data-text={track.title}>
            {track.title}
          </h3>
          <p className="font-mono text-[10px] text-white/60 uppercase tracking-tighter">
            {track.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-1 w-full bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_10px_#00ffff]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1 font-mono text-[8px] text-white/40">
          <span>0:00</span>
          <span>{track.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={prevTrack}
          className="text-white/60 hover:text-neon-cyan transition-colors"
        >
          <SkipBack size={24} />
        </button>
        
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 rounded-full neon-border flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={nextTrack}
          className="text-white/60 hover:text-neon-cyan transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-3 text-white/40">
        <Volume2 size={14} />
        <div className="h-[2px] flex-1 bg-white/10 relative">
          <div className="absolute top-0 left-0 h-full w-2/3 bg-white/40" />
        </div>
      </div>
    </div>
  );
}

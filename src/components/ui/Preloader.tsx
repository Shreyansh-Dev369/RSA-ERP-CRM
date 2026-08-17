import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { ParticleField } from '../motion/ParticleField';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 3.5 seconds (3500ms) total duration: 100 steps * 35ms = 3500ms
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onDone();
      }, 350);
      return () => clearTimeout(timeout);
    }
  }, [progress, onDone]);

  const handleSkip = () => {
    if (progress > 20) {
      onDone();
    }
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0F1F] text-white transition-opacity duration-500 select-none ${
        progress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <ParticleField count={25} />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Animated Altimeter Sweep Frame */}
        <div className="relative flex items-center justify-center w-32 h-32 rounded-full border border-gold-400/30 bg-navy-900/60 backdrop-blur-md shadow-[0_0_30px_rgba(240,180,41,0.2)]">
          <div className="absolute inset-0 rounded-full border-t-2 border-gold-400 animate-spin duration-[3500ms]" />
          <BrandMark size={56} label={false} />
          
          {/* Paper Airplane Launch Flourish */}
          {progress > 80 && (
            <motion.div
              initial={{ scale: 0, x: -40, y: 40 }}
              animate={{ scale: 1.2, x: 80, y: -80, opacity: [1, 0] }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute"
            >
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M28 4L4 16L14 20L28 4Z" fill="#F0B429" />
                <path d="M28 4L14 20L18 28L28 4Z" fill="#E8943A" />
              </svg>
            </motion.div>
          )}

          <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent animate-pulse" />
        </div>

        {/* Readout Progress */}
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs tracking-widest text-gold-400/80 uppercase">
            INITIALIZING RSA OS COMMAND DECK
          </span>
          
          <div className="font-mono text-4xl font-bold tracking-wider text-white">
            {String(progress).padStart(3, '0')}
            <span className="text-gold-400 text-2xl">%</span>
          </div>

          <div className="w-64 h-1.5 rounded-full bg-navy-800 overflow-hidden border border-white/10 mt-2">
            <div
              className="h-full bg-gradient-to-r from-gold-400 via-amber-500 to-sky-400 transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-2">
            {progress > 20 ? 'Click anywhere to skip intro' : 'System diagnostics in progress (3.5s)...'}
          </span>
        </div>
      </div>
    </div>
  );
}

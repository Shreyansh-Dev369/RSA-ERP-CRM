import React, { useState, useEffect } from 'react';

/**
 * Konami Code Easter Egg Listener (§3.9)
 * Sequence: Up Up Down Down Left Right Left Right B A
 */
export const useEasterEgg = () => {
  const [pilotMode, setPilotMode] = useState(false);

  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let currentIndex = 0;

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase() === 'b' ? 'b' : e.key.toLowerCase() === 'a' ? 'a' : e.key;
      if (key === konamiCode[currentIndex]) {
        currentIndex++;
        if (currentIndex === konamiCode.length) {
          triggerPilotMode();
          currentIndex = 0;
        }
      } else {
        currentIndex = 0;
      }
    };

    const triggerPilotMode = () => {
      setPilotMode(true);
      setTimeout(() => setPilotMode(false), 2500);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return pilotMode;
};

/**
 * Overlay Banner shown during 2-Second Pilot Mode
 */
export const PilotModeOverlay = ({ active }) => {
  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-teal-500/10 backdrop-blur-[2px] animate-pulse" />
      <div className="glass-panel px-6 py-4 rounded-2xl border border-amber-400 text-center shadow-2xl z-10 animate-bounce">
        <span className="text-xs font-mono font-bold text-amber-400 block tracking-widest uppercase">
          ✈ PILOT MODE ACTIVATED
        </span>
        <h3 className="text-xl font-bold font-display text-white mt-1">Clearing Airspace for Takeoff</h3>
      </div>
    </div>
  );
};

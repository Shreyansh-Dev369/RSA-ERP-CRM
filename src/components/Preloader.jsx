import React, { useState, useEffect } from 'react';
import { RsaLogoFull } from './ui/RsaLogo';

export const Preloader = ({ onComplete, forceShow = false }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('logoDraw'); // 'logoDraw' | 'radarActive' | 'exitAperture' | 'done'

  useEffect(() => {
    // Phase 1: Logo flight entrance & swoosh draw (0.0s - 0.4s)
    const logoTimer = setTimeout(() => {
      setPhase('radarActive');
    }, 450);

    // Progress counter simulation (0 to 100%)
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(progressInterval);

        setTimeout(() => {
          setPhase('exitAperture');
          setTimeout(() => {
            setPhase('done');
            if (onComplete) onComplete();
          }, 350);
        }, 400);
      } else {
        setProgress(currentProgress);
      }
    }, 45);

    return () => {
      clearTimeout(logoTimer);
      clearInterval(progressInterval);
    };
  }, [onComplete, forceShow]);

  if (phase === 'done' && !forceShow) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink-950 text-white flex flex-col items-center justify-center overflow-hidden transition-all duration-300 ${
        phase === 'exitAperture' ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Aperture top shutter */}
      <div
        className="absolute top-0 left-0 right-0 h-1/2 bg-ink-950 border-b border-teal-500/30 transition-transform duration-300 ease-in-out"
        style={{
          transform: phase === 'exitAperture' ? 'translateY(-100%)' : 'translateY(0)'
        }}
      />

      {/* Aperture bottom shutter */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-ink-950 border-t border-teal-500/30 transition-transform duration-300 ease-in-out"
        style={{
          transform: phase === 'exitAperture' ? 'translateY(100%)' : 'translateY(0)'
        }}
      />

      {/* Center Radar Grid & Logo Flight Entrance */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Concentric rings */}
        <div className="absolute w-72 h-72 rounded-full border border-white/10" />
        <div className="absolute w-48 h-48 rounded-full border border-white/10" />
        <div className="absolute w-24 h-24 rounded-full border border-white/10" />

        {/* Crosshairs */}
        <div className="absolute w-80 h-[1px] bg-white/10" />
        <div className="absolute h-80 w-[1px] bg-white/10" />

        {/* Artificial Horizon Line */}
        <div className="absolute w-80 h-[2px] bg-teal-400 shadow-[0_0_15px_#36B5AE]" />

        {/* Radar Sweep Conic Gradient */}
        <div
          className="w-72 h-72 rounded-full relative overflow-hidden pointer-events-none opacity-40"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, rgba(54, 181, 174, 0.4) 0deg, rgba(20, 156, 144, 0.1) 45deg, transparent 90deg)',
            animation: 'radarRotate 2s linear infinite'
          }}
        />

        {/* Animated RSA Pilot Wings Brand Lockup (§7.1) */}
        <div className="relative z-10 p-4 rounded-2xl bg-ink-950/80 border border-white/10 backdrop-blur-md shadow-2xl animate-in zoom-in-90 duration-500">
          <RsaLogoFull height={52} />
        </div>
      </div>

      {/* Progress Readout & Shimmer Fill */}
      <div className="absolute bottom-12 z-10 flex flex-col items-center gap-2 w-64">
        <div className="flex justify-between w-full text-xs font-mono text-teal-400">
          <span>SYSTEM_INITIALIZING</span>
          <span className="font-bold">{progress}%</span>
        </div>

        <div className="w-full h-1.5 bg-ink-900 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-teal-500 rounded-full transition-all duration-150 relative overflow-hidden"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 shimmer-bg-dark" />
          </div>
        </div>
      </div>
    </div>
  );
};

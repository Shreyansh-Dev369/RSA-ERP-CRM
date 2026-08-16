import React, { useState, useEffect } from 'react';

export const Preloader = ({ onComplete, forceShow = false }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('lineDraw'); // 'lineDraw' | 'radarActive' | 'exitAperture' | 'done'

  useEffect(() => {
    // 0.0s - line draw phase
    const timer1 = setTimeout(() => {
      setPhase('radarActive');
    }, 300);

    // Progress counter simulation (0 to 100%)
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(progressInterval);

        // Transition to exit aperture at 100%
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
    }, 50);

    return () => {
      clearTimeout(timer1);
      clearInterval(progressInterval);
    };
  }, [onComplete, forceShow]);

  if (phase === 'done' && !forceShow) return null;

  const wordmark = "RIGHT SOURCE AVIATION";
  const subline = "ACADEMY OPERATING SYSTEM";

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink-950 flex flex-col items-center justify-center overflow-hidden transition-all duration-300 ${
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

      {/* Background Radar Grid & Crosshairs */}
      <div className="relative flex items-center justify-center">
        {/* Concentric rings */}
        <div className="absolute w-72 h-72 rounded-full border border-white/10" />
        <div className="absolute w-48 h-48 rounded-full border border-white/10" />
        <div className="absolute w-24 h-24 rounded-full border border-white/10" />

        {/* Crosshairs */}
        <div className="absolute w-80 h-[1px] bg-white/10" />
        <div className="absolute h-80 w-[1px] bg-white/10" />

        {/* 0.0s Artificial Horizon Line */}
        <div
          className="absolute w-80 h-[2px] bg-teal-400 shadow-[0_0_15px_#36B5AE] transition-all duration-500 ease-out"
          style={{
            transform: phase === 'lineDraw' ? 'scaleX(0)' : 'scaleX(1)',
            opacity: phase === 'lineDraw' ? 0.3 : 1
          }}
        />

        {/* 0.3s Radar Sweep Conic Gradient */}
        <div
          className="w-72 h-72 rounded-full relative overflow-hidden pointer-events-none opacity-40"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, rgba(54, 181, 174, 0.4) 0deg, rgba(20, 156, 144, 0.1) 45deg, transparent 90deg)',
            animation: 'radarRotate 2s linear infinite'
          }}
        />

        {/* Center Glow Dot */}
        <div className="absolute w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_20px_#36B5AE] animate-ping" />
      </div>

      {/* 0.5s Staggered Wordmark */}
      <div className="relative z-10 mt-8 flex flex-col items-center gap-2">
        <h1 className="text-2xl md:text-3xl font-extrabold font-display text-white tracking-wider flex">
          {wordmark.split('').map((char, index) => (
            <span
              key={index}
              className="inline-block transition-all duration-300"
              style={{
                animation: `fadeInUp 0.3s ease-out ${0.5 + index * 0.03}s forwards`,
                opacity: 0,
                transform: 'translateY(8px)'
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <div className="text-xs font-mono text-teal-400 tracking-[0.3em] uppercase opacity-90">
          {subline}
        </div>
      </div>

      {/* Progress Readout & Shimmer Bar */}
      <div className="absolute bottom-12 z-10 flex flex-col items-center gap-2 w-64">
        <div className="flex justify-between w-full text-xs font-mono text-teal-400">
          <span>SYSTEM_INIT</span>
          <span className="font-bold">{progress}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-ink-900 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-teal-500 rounded-full transition-all duration-150 relative overflow-hidden"
            style={{ width: `${progress}%` }}
          >
            {/* Animated Shimmer Highlight */}
            <div className="absolute inset-0 shimmer-bg-dark" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

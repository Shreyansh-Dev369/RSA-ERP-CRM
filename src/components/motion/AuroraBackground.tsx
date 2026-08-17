import React, { ReactNode } from 'react';

interface AuroraBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function AuroraBackground({ children, className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Ambient Night-Flight Navy & Aviation Gold Radial Blobs */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 select-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gold-400/15 blur-[130px] animate-pulse duration-[12000ms]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-sky-500/20 blur-[140px] animate-pulse duration-[16000ms]" />
        <div className="absolute top-[35%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-violet-600/15 blur-[150px]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

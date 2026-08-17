import React from 'react';

interface BrandMarkProps {
  size?: number;
  label?: boolean;
  subtitle?: string;
}

/** 
 * RSA OS Brand Mark Component.
 * The graphic emblem glyph is isolated here so it can be swapped 
 * when the official graphic file is provided.
 */
export function BrandMark({ size = 36, label = true, subtitle = "PILOT ACADEMY COMMAND OS" }: BrandMarkProps) {
  return (
    <div className="brand-mark inline-flex items-center gap-3 select-none" aria-label="RSA OS">
      {/* Isolated Aerospace Emblem Glyph */}
      <div className="brand-mark-glyph relative flex items-center justify-center shrink-0">
        <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
          {/* Outer Altimeter Instrument Ring */}
          <circle cx="22" cy="22" r="19" stroke="currentColor" strokeWidth="1.2" opacity="0.3" strokeDasharray="3 3" />
          <circle cx="22" cy="22" r="15" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          
          {/* North Altimeter Tick */}
          <line x1="22" y1="3" x2="22" y2="7" stroke="var(--primary-gold)" strokeWidth="2" strokeLinecap="round" />
          
          {/* RSA Aerospace Chevron / Captain Wings */}
          <path d="M22 6L37 32L22 26L7 32L22 6Z" fill="url(#rsa-gold-gradient)" />
          <path d="M22 12L31 29L22 24.5L13 29L22 12Z" fill="#0A0F1F" opacity="0.35" />
          
          {/* Horizon Line / Precision Crosshair */}
          <line x1="22" y1="12" x2="22" y2="34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
          <line x1="12" y1="23" x2="32" y2="23" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
          
          <defs>
            <linearGradient id="rsa-gold-gradient" x1="7" y1="6" x2="37" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F0B429" />
              <stop offset="0.6" stopColor="#E8943A" />
              <stop offset="1" stopColor="#3FA9F5" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* RSA OS Wordmark Typography */}
      {label && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-bold tracking-wider text-white text-base flex items-center gap-1.5">
            RSA OS <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-gold-400/20 text-gold-400 border border-gold-400/30">v1.0</span>
          </span>
          <em className="font-mono text-[9px] tracking-widest text-slate-400 uppercase not-italic mt-0.5">
            {subtitle}
          </em>
        </div>
      )}
    </div>
  );
}

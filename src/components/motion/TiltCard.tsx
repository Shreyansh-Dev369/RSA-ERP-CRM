import React, { useRef, useState, ReactNode, MouseEvent } from 'react';
import { motion, useSpring } from 'framer-motion';
import { sound } from '../../lib/sound';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: 'gold' | 'violet' | 'amber' | 'emerald' | 'rose' | 'sky';
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
}

export function TiltCard({ children, className = '', accentColor = 'gold', onClick }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const rotateX = useSpring(0, { stiffness: 300, damping: 25 });
  const rotateY = useSpring(0, { stiffness: 300, damping: 25 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rY = ((mouseX / width) - 0.5) * 10;
    const rX = ((mouseY / height) - 0.5) * -10;

    rotateX.set(rX);
    rotateY.set(rY);

    setGlarePos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
      opacity: 0.35,
    });
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    sound.play('click');
    if (onClick) onClick(e);
  };

  // Darker defined borders & Richer Dark Cream Pastel Fills for Light Mode + Deep Cockpit Fills for Dark Mode
  const accentColorStyles = {
    rose: {
      bg: 'bg-[#FFE4E8] border-[#F43F5E] text-slate-950 dark:bg-[#1F0E14]/90 dark:border-rose-500/50 dark:text-white',
      glow: 'hover:border-rose-600 hover:shadow-[0_12px_35px_rgba(244,67,108,0.4)] dark:hover:border-rose-400 dark:hover:shadow-[0_12px_35px_rgba(244,67,108,0.55)]',
      radial: 'rgba(244,67,108,0.45)',
    },
    violet: {
      bg: 'bg-[#EDE9FE] border-[#8B5CF6] text-slate-950 dark:bg-[#16122B]/90 dark:border-violet-500/50 dark:text-white',
      glow: 'hover:border-violet-600 hover:shadow-[0_12px_35px_rgba(139,124,246,0.4)] dark:hover:border-violet-400 dark:hover:shadow-[0_12px_35px_rgba(139,124,246,0.55)]',
      radial: 'rgba(139,124,246,0.45)',
    },
    amber: {
      bg: 'bg-[#FEF3C7] border-[#F59E0B] text-slate-950 dark:bg-[#241708]/90 dark:border-amber-500/50 dark:text-white',
      glow: 'hover:border-amber-600 hover:shadow-[0_12px_35px_rgba(245,166,35,0.4)] dark:hover:border-amber-400 dark:hover:shadow-[0_12px_35px_rgba(245,166,35,0.55)]',
      radial: 'rgba(245,166,35,0.45)',
    },
    gold: {
      bg: 'bg-[#FEF9C3] border-[#EAB308] text-slate-950 dark:bg-[#21190B]/90 dark:border-gold-400/50 dark:text-white',
      glow: 'hover:border-amber-500 hover:shadow-[0_12px_35px_rgba(240,180,41,0.45)] dark:hover:border-gold-400 dark:hover:shadow-[0_12px_35px_rgba(240,180,41,0.6)]',
      radial: 'rgba(240,180,41,0.5)',
    },
    sky: {
      bg: 'bg-[#E0F2FE] border-[#0EA5E9] text-slate-950 dark:bg-[#0A1828]/90 dark:border-sky-400/50 dark:text-white',
      glow: 'hover:border-sky-500 hover:shadow-[0_12px_35px_rgba(63,169,245,0.4)] dark:hover:border-sky-400 dark:hover:shadow-[0_12px_35px_rgba(63,169,245,0.55)]',
      radial: 'rgba(63,169,245,0.45)',
    },
    emerald: {
      bg: 'bg-[#D1FAE5] border-[#10B981] text-slate-950 dark:bg-[#0A2118]/90 dark:border-emerald-500/50 dark:text-white',
      glow: 'hover:border-emerald-600 hover:shadow-[0_12px_35px_rgba(31,175,122,0.4)] dark:hover:border-emerald-400 dark:hover:shadow-[0_12px_35px_rgba(31,175,122,0.55)]',
      radial: 'rgba(31,175,122,0.45)',
    },
  };

  const style = accentColorStyles[accentColor] || accentColorStyles.gold;

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      data-cursor="hover-link"
      className={`relative rounded-3xl border-2 shadow-md backdrop-blur-md transition-all duration-300 overflow-hidden cursor-pointer ${style.bg} ${style.glow} ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${style.radial} 0%, transparent 70%)`,
          opacity: glarePos.opacity,
        }}
      />
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}

import React, { useRef, ReactNode, MouseEvent } from 'react';
import { motion, useSpring } from 'framer-motion';
import { sound } from '../../lib/sound';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function MagneticButton({ children, className = '', onClick, type = 'button', disabled, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = (e.clientX - centerX) * 0.25;
    const distanceY = (e.clientY - centerY) * 0.25;

    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        sound.play('click');
        if (onClick) onClick(e);
      }}
      data-cursor="hover-magnetic"
      className={`relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

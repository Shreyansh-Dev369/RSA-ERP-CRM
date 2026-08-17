import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export function PaperPlaneCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isClickable, setIsClickable] = useState(false);
  const [cursorText, setCursorText] = useState<string>('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for gliding lag
  const planeX = useSpring(mouseX, { stiffness: 260, damping: 26 });
  const planeY = useSpring(mouseY, { stiffness: 260, damping: 26 });

  // Banking rotation derived from velocity vector
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!isFinePointer || reducedMotion) return;
    setEnabled(true);

    let lastX = 0;
    let lastY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        setRotation(angle + 45); // Offset for paper plane nose orientation
      }

      lastX = e.clientX;
      lastY = e.clientY;

      const target = e.target as HTMLElement | null;
      if (target) {
        // Detect if hovering over clickable element (where browser cursor becomes hand/pointer)
        const clickableElem = target.closest(
          'button, a, input, select, textarea, [role="button"], [data-cursor], .cursor-pointer, [onclick]'
        );
        const computedStyle = window.getComputedStyle(target);
        const hasPointerCursor = computedStyle.cursor === 'pointer' || computedStyle.cursor === 'grab' || computedStyle.cursor === 'grabbing';

        if (clickableElem || hasPointerCursor) {
          setIsClickable(true);
          const text = clickableElem?.getAttribute('data-cursor-text') || target.getAttribute('data-cursor-text') || '';
          setCursorText(text);
        } else {
          setIsClickable(false);
          setCursorText('');
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none">
      {/* Trailing Contrail Dot Array - Fades out when hovering clickable hand cursor */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-sky-400/50 pointer-events-none blur-[1px]"
        animate={{
          opacity: isClickable ? 0 : 0.6,
          scale: isClickable ? 0.3 : 1,
        }}
        style={{
          x: planeX,
          y: planeY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Folded Paper Airplane Cursor Emblem - Becomes INVISIBLE when cursor turns into hand/pointer */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        animate={{
          opacity: isClickable ? 0 : 1,
          scale: isClickable ? 0.4 : 1,
        }}
        style={{
          x: planeX,
          y: planeY,
          translateX: '-50%',
          translateY: '-50%',
          rotate: rotation,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          {/* Main Folded Body */}
          <path d="M28 4L4 16L14 20L28 4Z" fill="url(#plane-gold-grad)" />
          {/* Under Wing Shadow */}
          <path d="M28 4L14 20L18 28L28 4Z" fill="#E8943A" />
          {/* Center Fold Line */}
          <path d="M14 20L17 24" stroke="#0A0F1F" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          
          <defs>
            <linearGradient id="plane-gold-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F0B429" />
              <stop offset="1" stopColor="#E8943A" />
            </linearGradient>
          </defs>
        </svg>

        {cursorText && !isClickable && (
          <span className="absolute -bottom-6 font-mono text-[9px] font-bold text-gold-400 bg-navy-950/90 px-1.5 py-0.5 rounded border border-gold-400/40 uppercase tracking-widest">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
}

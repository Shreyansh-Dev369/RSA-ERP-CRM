import React, { useState, useEffect, useRef } from 'react';

/**
 * 3.1 useMagneticHover Hook
 * Interactive elements pull toward cursor within ~12px radius.
 */
export const useMagneticHover = (strength = 0.25) => {
  const ref = useRef(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      const distance = Math.hypot(distanceX, distanceY);
      if (distance < 60) {
        setTransform({
          x: distanceX * strength,
          y: distanceY * strength
        });
      } else {
        setTransform({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => setTransform({ x: 0, y: 0 });

    window.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (el) el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return { ref, style: { transform: `translate(${transform.x}px, ${transform.y}px)`, transition: 'transform 150ms cubic-bezier(0.25, 1, 0.5, 1)' } };
};

/**
 * 3.2 <CursorSpotlight /> Component
 * Soft radial teal glow following cursor with spring lag on dark marketing surfaces.
 */
export const CursorSpotlight = ({ color = 'rgba(20, 156, 144, 0.25)', size = 180 }) => {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-30 rounded-full blur-3xl transition-transform duration-300 ease-out hidden md:block"
      style={{
        left: 0,
        top: 0,
        width: size,
        height: size,
        transform: `translate(${pos.x - size / 2}px, ${pos.y - size / 2}px)`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`
      }}
    />
  );
};

/**
 * 3.3 <TiltCard /> Component
 * Perspective 3D card tilt (max ±6°) with dynamic specular light glare highlight.
 */
export const TiltCard = ({ children, className = '', maxTilt = 6, ...props }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, opacity: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY, opacity: 0.35 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out preserve-3d cursor-pointer ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
      }}
      {...props}
    >
      {children}

      {/* Dynamic Specular Light Glare Highlight */}
      <div
        className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300"
        style={{
          opacity: tilt.opacity,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.25) 0%, transparent 60%)`
        }}
      />
    </div>
  );
};

/**
 * 3.4 <ScrollReveal /> Component
 * Staggered fade + rise 16px entrance on scroll.
 */
export const ScrollReveal = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/**
 * 3.6 SuccessBurst Component & Function Trigger
 * Particle burst radiating 8-12 dots in module accent color for milestone actions.
 */
export const SuccessBurst = ({ active, color = '#149C90', onComplete }) => {
  useEffect(() => {
    if (active && onComplete) {
      const timer = setTimeout(onComplete, 650);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  if (!active) return null;

  const particles = Array.from({ length: 10 }).map((_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const distance = 40 + Math.random() * 20;
    const dx = `${Math.cos(angle) * distance}px`;
    const dy = `${Math.sin(angle) * distance}px`;
    return { id: i, dx, dy };
  });

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute w-2 h-2 rounded-full animate-particle"
          style={{
            backgroundColor: color,
            '--dx': p.dx,
            '--dy': p.dy
          }}
        />
      ))}
    </div>
  );
};

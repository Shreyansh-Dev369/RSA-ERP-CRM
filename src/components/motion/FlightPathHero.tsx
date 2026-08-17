import React from 'react';
import { motion } from 'framer-motion';

export function FlightPathHero() {
  const waypoints = [
    { label: 'Ground School', x: 40, y: 150 },
    { label: 'DGCA Exams', x: 160, y: 50 },
    { label: 'CPL Flight Block', x: 280, y: 130 },
    { label: 'A320/B737 Sim', x: 400, y: 60 },
    { label: 'Airline Placement', x: 520, y: 140 },
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto h-48 pointer-events-none select-none my-6">
      <svg viewBox="0 0 560 180" className="w-full h-full">
        {/* Sky-Blue Dashed Flight Path Route Line */}
        <path
          d="M 40 150 Q 100 20 160 50 T 280 130 T 400 60 T 520 140"
          fill="none"
          stroke="url(#sky-route-gradient)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-pulse"
        />

        {/* Animated Flying Paper Airplane Emblem */}
        <motion.g
          animate={{
            x: [0, 120, 240, 360, 480, 0],
            y: [0, -100, -20, -90, -10, 0],
            rotate: [0, -20, 15, -25, 10, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <g transform="translate(40, 150)">
            <path d="M 0 0 L 24 -12 L 12 12 L 0 0 Z" fill="#F0B429" />
            <path d="M 0 0 L 12 12 L 8 18 L 0 0 Z" fill="#E8943A" />
          </g>
        </motion.g>

        {/* Waypoint Pins */}
        {waypoints.map((wp) => (
          <g key={wp.label} transform={`translate(${wp.x}, ${wp.y})`}>
            <circle cx="0" cy="0" r="6" fill="#F0B429" className="animate-ping opacity-75" />
            <circle cx="0" cy="0" r="4" fill="#0A0F1F" stroke="#F0B429" strokeWidth="2" />
            <text
              x="0"
              y="18"
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[9px] uppercase tracking-wider font-bold"
            >
              {wp.label}
            </text>
          </g>
        ))}

        <defs>
          <linearGradient id="sky-route-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3FA9F5" />
            <stop offset="50%" stopColor="#F0B429" />
            <stop offset="100%" stopColor="#8B7CF6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

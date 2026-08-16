import React from 'react';

export const Card = ({
  children,
  variant = 'flat', // 'flat' | 'glass' | 'glass-dark'
  moduleAccent, // 'admin' | 'teacher' | 'student' | 'crm' | 'erp' | 'hrms' | 'accounts' | 'tasks' | 'attendance' | 'alert'
  className = '',
  onClick,
  ...props
}) => {
  const accentColors = {
    admin: '#149C90',
    teacher: '#7C5CFC',
    student: '#FF9F43',
    crm: '#FF4D8D',
    erp: '#3E7BFA',
    hrms: '#A855F7',
    accounts: '#D4A017',
    tasks: '#F5A524',
    attendance: '#06AED4',
    alert: '#F0475C',
  };

  const accentHex = moduleAccent ? accentColors[moduleAccent] : null;

  const baseStyles = 'relative rounded-2xl transition-all duration-200 overflow-hidden';

  const variants = {
    flat: 'bg-white border border-ink-900/10 shadow-flat-card hover:-translate-y-1 hover:shadow-lg',
    glass: 'bg-white/80 backdrop-blur-md border border-teal-500/15 shadow-sm',
    'glass-dark': 'bg-ink-900/60 backdrop-blur-xl border border-white/10 text-white',
  };

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      style={{
        borderLeft: accentHex ? `4px solid ${accentHex}` : undefined
      }}
      {...props}
    >
      {/* Subtle module glow on hover */}
      {accentHex && (
        <div
          className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-15 pointer-events-none transition-opacity group-hover:opacity-30"
          style={{ backgroundColor: accentHex }}
        />
      )}
      {children}
    </div>
  );
};

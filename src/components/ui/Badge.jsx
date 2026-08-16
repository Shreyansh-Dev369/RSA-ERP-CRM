import React from 'react';

/**
 * StatusPill / Badge component color-coded per module accent.
 * STRICT RULE: No Green allowed! Success states use Teal (#149C90) or Cyan (#06AED4). Money uses Gold (#D4A017).
 */
export const Badge = ({
  children,
  module = 'admin', // 'admin' | 'teacher' | 'student' | 'crm' | 'erp' | 'hrms' | 'accounts' | 'tasks' | 'attendance' | 'alert'
  variant = 'soft', // 'soft' | 'solid' | 'outline'
  size = 'md', // 'sm' | 'md'
  icon: Icon,
  className = ''
}) => {
  const colorMap = {
    admin: { bg: 'rgba(20,156,144,0.12)', text: '#149C90', border: 'rgba(20,156,144,0.3)', solid: '#149C90' },
    teacher: { bg: 'rgba(124,92,252,0.12)', text: '#7C5CFC', border: 'rgba(124,92,252,0.3)', solid: '#7C5CFC' },
    student: { bg: 'rgba(255,159,67,0.12)', text: '#FF9F43', border: 'rgba(255,159,67,0.3)', solid: '#FF9F43' },
    crm: { bg: 'rgba(255,77,141,0.12)', text: '#FF4D8D', border: 'rgba(255,77,141,0.3)', solid: '#FF4D8D' },
    erp: { bg: 'rgba(62,123,250,0.12)', text: '#3E7BFA', border: 'rgba(62,123,250,0.3)', solid: '#3E7BFA' },
    hrms: { bg: 'rgba(168,85,247,0.12)', text: '#A855F7', border: 'rgba(168,85,247,0.3)', solid: '#A855F7' },
    accounts: { bg: 'rgba(212,160,23,0.14)', text: '#B8860B', border: 'rgba(212,160,23,0.4)', solid: '#D4A017' }, // Gold
    tasks: { bg: 'rgba(245,165,36,0.12)', text: '#F5A524', border: 'rgba(245,165,36,0.3)', solid: '#F5A524' },
    attendance: { bg: 'rgba(6,173,212,0.12)', text: '#06AED4', border: 'rgba(6,173,212,0.3)', solid: '#06AED4' },
    alert: { bg: 'rgba(240,71,92,0.12)', text: '#F0475C', border: 'rgba(240,71,92,0.3)', solid: '#F0475C' },
  };

  const styleConfig = colorMap[module] || colorMap.admin;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px] font-mono tracking-wide',
    md: 'px-2.5 py-1 text-xs font-mono tracking-wide',
  };

  let inlineStyle = {};
  if (variant === 'soft') {
    inlineStyle = {
      backgroundColor: styleConfig.bg,
      color: styleConfig.text,
      border: `1px solid ${styleConfig.border}`
    };
  } else if (variant === 'solid') {
    inlineStyle = {
      backgroundColor: styleConfig.solid,
      color: module === 'accounts' ? '#0B0E0F' : '#FFFFFF',
    };
  } else if (variant === 'outline') {
    inlineStyle = {
      backgroundColor: 'transparent',
      color: styleConfig.text,
      border: `1px solid ${styleConfig.text}`
    };
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-colors duration-150 ${sizeClasses[size]} ${className}`}
      style={inlineStyle}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: styleConfig.text }} />
      {Icon && <Icon className="w-3 h-3" />}
      <span className="uppercase">{children}</span>
    </span>
  );
};

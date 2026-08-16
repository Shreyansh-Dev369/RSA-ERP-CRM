import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * KPI Card with count-up animation, IBM Plex Mono values, module accent left border & sparkline.
 */
export const KpiCard = ({
  title,
  value,
  targetValue,
  prefix = '',
  suffix = '',
  trend, // string e.g. '+14.2%'
  trendUp = true,
  module = 'admin',
  icon: Icon,
  sparklineData = [40, 55, 35, 60, 75, 65, 85, 90],
  className = ''
}) => {
  const [displayValue, setDisplayValue] = useState(targetValue ? 0 : value);

  // Count up animation over 700ms if targetValue passed
  useEffect(() => {
    if (typeof targetValue === 'number') {
      let start = 0;
      const duration = 800; // ms
      const steps = 30;
      const increment = targetValue / steps;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= targetValue) {
          setDisplayValue(targetValue);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [targetValue]);

  const moduleColors = {
    admin: '#149C90',
    teacher: '#7C5CFC',
    student: '#FF9F43',
    crm: '#FF4D8D',
    erp: '#3E7BFA',
    hrms: '#A855F7',
    accounts: '#D4A017', // Gold
    tasks: '#F5A524',
    attendance: '#06AED4',
    alert: '#F0475C',
  };

  const accentHex = moduleColors[module] || moduleColors.admin;

  // Mini sparkline SVG generator
  const maxVal = Math.max(...sparklineData, 1);
  const minVal = Math.min(...sparklineData, 0);
  const range = maxVal - minVal || 1;
  const points = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * 100;
      const y = 30 - ((val - minVal) / range) * 25;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div
      className={`flat-card p-5 relative flex flex-col justify-between group ${className}`}
      style={{ borderLeft: `4px solid ${accentHex}` }}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className="text-xs font-medium text-ink-500 uppercase tracking-wider block mb-1">
            {title}
          </span>
          <div className="text-2xl font-bold font-mono text-ink-900 flex items-baseline gap-1">
            {prefix && <span className="text-lg text-ink-500">{prefix}</span>}
            <span>{typeof targetValue === 'number' ? displayValue.toLocaleString() : value}</span>
            {suffix && <span className="text-xs text-ink-500 font-sans font-normal">{suffix}</span>}
          </div>
        </div>

        {Icon && (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ backgroundColor: `${accentHex}18`, color: accentHex }}
          >
            <Icon className="w-5 h-5 stroke-[2]" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-ink-900/5">
        {trend && (
          <div className="flex items-center gap-1 text-xs font-mono">
            {trendUp ? (
              <TrendingUp className="w-3.5 h-3.5 text-teal-500" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-module-alert" />
            )}
            <span className={trendUp ? 'text-teal-700 font-semibold' : 'text-module-alert font-semibold'}>
              {trend}
            </span>
            <span className="text-ink-500 text-[11px] font-sans">vs last month</span>
          </div>
        )}

        {/* Sparkline */}
        <div className="w-20 h-7 overflow-hidden">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
            <polyline
              fill="none"
              stroke={accentHex}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

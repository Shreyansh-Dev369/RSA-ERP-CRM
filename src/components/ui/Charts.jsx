import React, { useState } from 'react';

/**
 * Custom SVG Line Chart component matching module accents. NO GREEN.
 */
export const LineChart = ({
  data = [
    { label: 'Jan', value1: 45, value2: 30 },
    { label: 'Feb', value1: 52, value2: 42 },
    { label: 'Mar', value1: 68, value2: 55 },
    { label: 'Apr', value1: 74, value2: 60 },
    { label: 'May', value1: 85, value2: 72 },
    { label: 'Jun', value1: 95, value2: 88 },
  ],
  series = [
    { key: 'value1', label: 'Enrollments', color: '#149C90' }, // Teal
    { key: 'value2', label: 'Revenue ($k)', color: '#D4A017' } // Gold
  ],
  height = 220
}) => {
  const [hoverIndex, setHoverIndex] = useState(null);

  const maxValue = Math.max(...data.flatMap(d => series.map(s => d[s.key] || 0))) * 1.15 || 100;
  const chartHeight = height - 40;

  const pointsForSeries = (key) => {
    return data
      .map((d, idx) => {
        const x = (idx / (data.length - 1)) * 100;
        const y = chartHeight - ((d[key] || 0) / maxValue) * chartHeight;
        return `${x},${y}`;
      })
      .join(' ');
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Legend */}
      <div className="flex items-center gap-4 text-xs font-mono">
        {series.map(s => (
          <div key={s.key} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
            <span className="text-ink-700">{s.label}</span>
          </div>
        ))}
      </div>

      {/* SVG Chart */}
      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg className="w-full h-full overflow-visible" viewBox={`0 0 100 ${chartHeight}`} preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 0.33, 0.66, 1].map((ratio, i) => {
            const y = chartHeight * ratio;
            return (
              <line
                key={i}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="rgba(20,24,26,0.06)"
                strokeDasharray="2 2"
              />
            );
          })}

          {/* Lines & Area fills */}
          {series.map(s => {
            const pts = pointsForSeries(s.key);
            const firstPt = pts.split(' ')[0].split(',')[0];
            const lastPt = pts.split(' ')[pts.split(' ').length - 1].split(',')[0];
            const areaPts = `${firstPt},${chartHeight} ${pts} ${lastPt},${chartHeight}`;

            return (
              <g key={s.key}>
                {/* Area Gradient */}
                <polygon
                  points={areaPts}
                  fill={s.color}
                  fillOpacity="0.1"
                />
                {/* Line */}
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={pts}
                />
              </g>
            );
          })}

          {/* Dots */}
          {data.map((d, idx) => {
            const x = (idx / (data.length - 1)) * 100;
            return series.map(s => {
              const y = chartHeight - ((d[s.key] || 0) / maxValue) * chartHeight;
              return (
                <circle
                  key={`${s.key}-${idx}`}
                  cx={x}
                  cy={y}
                  r={hoverIndex === idx ? 4 : 2.5}
                  fill={s.color}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="transition-all duration-150 cursor-pointer"
                  onMouseEnter={() => setHoverIndex(idx)}
                  onMouseLeave={() => setHoverIndex(null)}
                />
              );
            });
          })}
        </svg>

        {/* X Axis Labels */}
        <div className="flex justify-between mt-2 text-[11px] font-mono text-ink-500">
          {data.map((d, i) => (
            <span key={i}>{d.label}</span>
          ))}
        </div>

        {/* Dark Glass Tooltip on Hover */}
        {hoverIndex !== null && (
          <div
            className="absolute -top-10 glass-panel px-3 py-1.5 rounded-xl text-white text-xs font-mono shadow-xl z-20 pointer-events-none transform -translate-x-1/2 flex items-center gap-2"
            style={{ left: `${(hoverIndex / (data.length - 1)) * 100}%` }}
          >
            <span className="text-teal-400 font-semibold">{data[hoverIndex].label}:</span>
            {series.map(s => (
              <span key={s.key} style={{ color: s.color }}>
                {s.label}: {data[hoverIndex][s.key]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Bar Chart Component
 */
export const BarChart = ({
  data = [
    { label: 'Pilot CPL', count: 120, color: '#149C90' },
    { label: 'Cabin Crew', count: 180, color: '#7C5CFC' },
    { label: 'Aero Eng', count: 95, color: '#3E7BFA' },
    { label: 'Flight Ops', count: 140, color: '#D4A017' }, // Gold
    { label: 'Drone Cert', count: 75, color: '#FF4D8D' },
  ],
  height = 180
}) => {
  const maxVal = Math.max(...data.map(d => d.count), 1);

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3 pt-4" style={{ height: `${height}px` }}>
        {data.map((item, idx) => {
          const barHeight = (item.count / maxVal) * 100;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
              <span className="text-xs font-mono font-semibold text-ink-700 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.count}
              </span>
              <div className="w-full bg-ink-900/5 rounded-t-xl h-full flex items-end overflow-hidden p-1">
                <div
                  className="w-full rounded-t-lg transition-all duration-500 ease-out group-hover:brightness-110"
                  style={{
                    height: `${barHeight}%`,
                    backgroundColor: item.color || '#149C90'
                  }}
                />
              </div>
              <span className="text-[11px] font-mono text-ink-500 text-center truncate max-w-full">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Donut Chart Component
 */
export const DonutChart = ({
  data = [
    { label: 'Collected', value: 68, color: '#D4A017' }, // Gold
    { label: 'Pending', value: 22, color: '#36B5AE' },   // Teal
    { label: 'Overdue', value: 10, color: '#F0475C' },   // Alert red
  ],
  size = 140
}) => {
  const total = data.reduce((acc, d) => acc + d.value, 0) || 1;
  let accumulatedAngle = 0;

  return (
    <div className="flex items-center gap-6">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 42 42" className="transform -rotate-90">
          {data.map((d, idx) => {
            const percentage = (d.value / total) * 100;
            const strokeDasharray = `${percentage} ${100 - percentage}`;
            const strokeDashoffset = 100 - accumulatedAngle;
            accumulatedAngle += percentage;

            return (
              <circle
                key={idx}
                cx="21"
                cy="21"
                r="15.91549430918954"
                fill="transparent"
                stroke={d.color}
                strokeWidth="4"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-300 hover:opacity-80"
              />
            );
          })}
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-lg font-bold font-mono text-ink-900">100%</span>
          <span className="text-[10px] uppercase font-mono text-ink-500">Distribution</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {data.map((d, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-xs font-mono">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-ink-700 font-medium">{d.label}:</span>
            <span className="text-ink-900 font-bold">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

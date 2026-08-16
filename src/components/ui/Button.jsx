import React from 'react';

export const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'destructive' | 'gold'
  size = 'md', // 'sm' | 'md' | 'lg'
  isLoading = false,
  accentColor,
  icon: Icon,
  className = '',
  ...props
}) => {
  // Base classes
  const baseClasses = 'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  // Size variations
  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5 font-semibold',
  };

  // Variant variations
  const variants = {
    primary: 'bg-teal-500 hover:bg-teal-400 text-white shadow-lg shadow-teal-500/20 hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-ink-800 hover:bg-ink-700 text-ink-300 hover:text-white border border-white/10 hover:border-teal-500/40',
    ghost: 'bg-transparent text-ink-500 hover:text-ink-900 hover:bg-ink-500/10',
    destructive: 'bg-module-alert hover:bg-red-600 text-white shadow-lg shadow-module-alert/20',
    gold: 'bg-module-accounts hover:bg-amber-500 text-ink-950 font-bold shadow-lg shadow-module-accounts/20 hover:-translate-y-0.5',
  };

  // Optional custom inline style for glow if custom accentColor passed
  const customStyle = accentColor ? {
    boxShadow: `0 4px 20px ${accentColor}35`,
    backgroundColor: variant === 'primary' ? accentColor : undefined
  } : {};

  return (
    <button
      className={`${baseClasses} ${sizes[size]} ${variants[variant]} ${className}`}
      style={customStyle}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {/* Idle background pulse glow for primary */}
      {variant === 'primary' && !isLoading && (
        <span className="absolute -inset-1 rounded-xl bg-teal-500/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
      )}

      {/* Loading state with radar sweep micro spinner */}
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="relative w-4 h-4 rounded-full border border-teal-400/40 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-t-2 border-teal-200 animate-spin" />
            <div className="w-1 h-1 bg-teal-400 rounded-full" />
          </div>
          <span>Loading...</span>
        </div>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 stroke-[2]" />}
          <span>{children}</span>
        </>
      )}
    </button>
  );
};

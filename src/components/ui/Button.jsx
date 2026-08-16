import React from 'react';
import { RsaPlaneSpinner } from './RsaLogo';
import { useMagneticHover } from '../../lib/motion';
import { sound } from '../../lib/sound';

export const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'destructive' | 'gold'
  size = 'md',
  isLoading = false,
  accentColor,
  icon: Icon,
  className = '',
  onClick,
  enableMagnetic = true,
  ...props
}) => {
  const { ref: magneticRef, style: magneticStyle } = useMagneticHover(0.2);

  const baseClasses = 'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5 font-semibold',
  };

  const variants = {
    primary: 'bg-teal-500 hover:bg-teal-400 text-white shadow-lg shadow-teal-500/20 hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-ink-900/80 dark:bg-ink-800 text-ink-700 dark:text-ink-300 hover:text-ink-900 dark:hover:text-white border border-ink-900/10 dark:border-white/10 hover:border-teal-500/40',
    ghost: 'bg-transparent text-ink-500 hover:text-ink-900 dark:hover:text-white hover:bg-ink-500/10',
    destructive: 'bg-module-alert hover:bg-red-600 text-white shadow-lg shadow-module-alert/20',
    gold: 'bg-module-accounts hover:bg-amber-500 text-ink-950 font-bold shadow-lg shadow-module-accounts/20 hover:-translate-y-0.5',
  };

  const handleClick = (e) => {
    sound.playClick();
    if (onClick) onClick(e);
  };

  return (
    <button
      ref={enableMagnetic ? magneticRef : undefined}
      className={`${baseClasses} ${sizes[size]} ${variants[variant]} ${className}`}
      style={{
        ...(enableMagnetic ? magneticStyle : {}),
        backgroundColor: accentColor && variant === 'primary' ? accentColor : undefined
      }}
      disabled={isLoading || props.disabled}
      onClick={handleClick}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <RsaPlaneSpinner size={16} />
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

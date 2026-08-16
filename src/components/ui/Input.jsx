import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  icon: Icon,
  isDark = false,
  showPasswordStrength = false,
  placeholder = '',
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

  // Password strength logic (4 segments)
  const getPasswordStrength = (pwd) => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return score;
  };

  const strength = type === 'password' && showPasswordStrength ? getPasswordStrength(value) : 0;
  const strengthColors = ['#F0475C', '#F5A524', '#36B5AE', '#149C90']; // Red -> Amber -> Teal400 -> Teal500 (NO GREEN)
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className={`w-full flex flex-col gap-1 ${className}`}>
      <div className="relative w-full">
        {/* Input element */}
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`w-full h-12 px-4 pt-3 pb-1 rounded-xl text-sm font-inter transition-all duration-200 outline-none border ${
            isDark
              ? 'bg-ink-900/80 text-white border-white/12 placeholder-transparent focus:border-teal-400'
              : 'bg-white text-ink-900 border-ink-900/15 placeholder-transparent focus:border-teal-500'
          } ${error ? 'border-module-alert animate-shake' : ''}`}
          style={{
            boxShadow: isFocused ? '0 0 0 4px rgba(20, 155, 144, 0.18)' : 'none'
          }}
          {...props}
        />

        {/* Floating Label */}
        {label && (
          <label
            className={`absolute left-4 pointer-events-none transition-all duration-150 ${
              isFocused || (value && value.length > 0)
                ? 'top-1.5 text-[11px] font-medium'
                : 'top-3.5 text-sm'
            } ${
              error
                ? 'text-module-alert'
                : isFocused
                ? (isDark ? 'text-teal-400' : 'text-teal-700')
                : (isDark ? 'text-ink-300' : 'text-ink-500')
            }`}
          >
            {label}
          </label>
        )}

        {/* Right Icon / Password eye */}
        {type === 'password' ? (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-3.5 text-ink-500 hover:text-teal-400 transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        ) : Icon ? (
          <Icon className="absolute right-3.5 top-3.5 w-5 h-5 text-ink-500" />
        ) : null}
      </div>

      {/* Error message */}
      {error && <span className="text-xs text-module-alert font-medium mt-0.5">{error}</span>}

      {/* Password Strength Meter (Signup only) */}
      {type === 'password' && showPasswordStrength && value && value.length > 0 && (
        <div className="flex flex-col gap-1 mt-1">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className="h-1.5 flex-1 rounded-full transition-all duration-300 bg-ink-800/40 overflow-hidden"
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: index < strength ? '100%' : '0%',
                    backgroundColor: strengthColors[strength - 1] || '#333'
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center text-[11px] font-mono">
            <span className="text-ink-500">Security rating</span>
            <span style={{ color: strengthColors[strength - 1] || '#999' }}>
              {strengthLabels[strength - 1] || 'Enter password'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

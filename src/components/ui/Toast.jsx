import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({
  id,
  type = 'success', // 'success' | 'alert' | 'info'
  title,
  message,
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-teal-400" />, // Teal check, strictly NO GREEN!
    alert: <AlertCircle className="w-5 h-5 text-module-alert" />,
    info: <Info className="w-5 h-5 text-module-erp" />,
  };

  const borders = {
    success: 'border-teal-500/40',
    alert: 'border-module-alert/40',
    info: 'border-module-erp/40',
  };

  return (
    <div className={`glass-panel px-4 py-3 rounded-xl shadow-2xl flex items-start gap-3 border ${borders[type]} max-w-sm w-full animate-in slide-in-from-top-5 duration-200 text-white z-50`}>
      <div className="mt-0.5">{icons[type]}</div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold font-display text-white">{title}</h4>
        {message && <p className="text-xs text-ink-300 font-sans mt-0.5">{message}</p>}
      </div>
      <button
        onClick={() => onClose(id)}
        className="text-ink-500 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

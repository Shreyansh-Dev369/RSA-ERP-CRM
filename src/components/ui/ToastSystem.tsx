import React, { createContext, useContext, useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { sound } from '../../lib/sound';

interface ToastItem {
  id: number;
  message: string;
  variant: 'success' | 'error' | 'warning' | 'info';
}

interface ToastContextType {
  addToast: (message: string, variant?: ToastItem['variant'], duration?: number) => number;
  removeToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (message: string, variant: ToastItem['variant'] = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    sound.play(variant === 'error' ? 'tick' : 'chime');
    
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed top-5 right-5 z-[99999] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 select-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 150 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 80) removeToast(toast.id);
              }}
              className={`pointer-events-auto relative flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-xl shadow-2xl overflow-hidden ${
                toast.variant === 'success'
                  ? 'bg-navy-900/95 border-emerald-500/40 text-white'
                  : toast.variant === 'error'
                  ? 'bg-navy-900/95 border-rose-500/40 text-white'
                  : toast.variant === 'warning'
                  ? 'bg-navy-900/95 border-amber-500/40 text-white'
                  : 'bg-navy-900/95 border-gold-400/40 text-white'
              }`}
            >
              {toast.variant === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
              {toast.variant === 'error' && <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
              {toast.variant === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
              {toast.variant === 'info' && <Info className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />}

              <div className="flex-1 text-xs font-body">
                <p className="font-medium">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

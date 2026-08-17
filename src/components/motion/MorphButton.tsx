import React, { MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { sound } from '../../lib/sound';

interface MorphButtonProps {
  state?: 'idle' | 'loading' | 'success';
  label?: string;
  successLabel?: string;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function MorphButton({
  state = 'idle',
  label = 'Submit',
  successLabel = 'Verified',
  className = '',
  onClick,
  disabled,
  type = 'submit',
}: MorphButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    sound.play('click');
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled || state === 'loading'}
      layout
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`relative inline-flex items-center justify-center font-display font-medium rounded-xl transition-colors overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait">
        {state === 'loading' && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2"
          >
            <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
            <span>Authorizing...</span>
          </motion.span>
        )}

        {state === 'success' && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2 text-emerald-400 font-semibold"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{successLabel}</span>
          </motion.span>
        )}

        {state === 'idle' && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center gap-2"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

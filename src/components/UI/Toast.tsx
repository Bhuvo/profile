import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastProps {
  message: string;
  variant?: 'info' | 'success' | 'warning';
  isOpen: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  variant = 'info',
  isOpen,
  onClose
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(onClose, 5000);
    return () => window.clearTimeout(timer);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const iconMap = {
    info: <Info className="w-4 h-4 text-[#60A5FA]" />,
    success: <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />,
    warning: <AlertCircle className="w-4 h-4 text-amber-400" />
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#101A2B]/95 border border-[#60A5FA]/35 text-[#F8FAFC] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
    >
      <div className="p-1.5 rounded-full bg-[#142138] shrink-0">{iconMap[variant]}</div>
      <span className="text-xs sm:text-sm font-medium text-[#F8FAFC] leading-snug">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-1 text-[#A6B4C8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

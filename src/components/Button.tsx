import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizeClass =
    size === 'lg'
      ? 'px-6 py-3.5 text-sm'
      : size === 'sm'
        ? 'px-3.5 py-2 text-xs'
        : 'px-5 py-3 text-sm';

  const variantClass =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.32)] hover:brightness-110'
      : variant === 'secondary'
        ? 'bg-[#151526] border border-[rgba(255,255,255,0.14)] text-[#F8FAFC] hover:border-[#8B5CF6]/55'
        : 'bg-transparent text-[#A1A1AA] hover:text-[#F8FAFC]';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  icon,
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'h-9 px-3.5 text-xs',
    md: 'h-11 px-5 text-sm font-medium',
    lg: 'h-12 px-6 text-base font-semibold',
  }[size];

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-sans tracking-wide text-white bg-primary hover:bg-primary-hover active:scale-[0.99] transition-all duration-200 rounded-control shadow-glow disabled:opacity-50 disabled:pointer-events-none cursor-pointer border-0 ${sizeClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        backgroundColor: '#2789D8',
        borderRadius: '8px',
        boxShadow: '0 0 20px rgba(39, 137, 216, 0.25)',
      }}
      {...props}
    >
      {icon && <span className="w-5 h-5 flex items-center justify-center shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  icon,
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'h-9 px-3.5 text-xs',
    md: 'h-11 px-5 text-sm font-medium',
    lg: 'h-12 px-6 text-base font-semibold',
  }[size];

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-sans text-text-primary bg-surface-hover hover:bg-surface-active hover:border-border-accent border border-border active:scale-[0.99] transition-all duration-200 rounded-control disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${sizeClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        backgroundColor: '#202B33',
        borderColor: '#2A2A2B',
        borderRadius: '8px',
        color: '#FFFFFF',
      }}
      {...props}
    >
      {icon && <span className="w-5 h-5 flex items-center justify-center shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

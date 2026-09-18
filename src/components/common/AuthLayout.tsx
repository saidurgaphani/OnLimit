import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg text-text-primary flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Centered Auth Card Constraints (max-w-[480px]) */}
      <div className="w-full max-w-[480px] surface-card p-6 sm:p-10 border border-border rounded-card bg-surface shadow-modal relative z-10 animate-fade-in">
        {children}
      </div>
    </div>
  );
};

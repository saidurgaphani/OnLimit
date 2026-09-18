import React from 'react';
import { Search, Sparkles, Menu, Shield, Building2, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface TopbarProps {
  onToggleSidebar?: () => void;
  onOpenCopilot: () => void;
  title: string;
}

export const Topbar: React.FC<TopbarProps> = ({ onToggleSidebar, onOpenCopilot, title }) => {
  const { userProfile } = useAuth();
  const isBusiness = userProfile?.accountType === 'business';

  return (
    <header className="h-16 border-b border-border bg-bg/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-2 rounded-control bg-surface border border-border text-text-secondary hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-lg font-semibold text-white tracking-tight">{title}</h1>

        <span
          className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${
            isBusiness
              ? 'bg-blue-500/10 text-accent border-primary/30'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
          }`}
        >
          {isBusiness ? <Building2 className="w-3 h-3" /> : <User className="w-3 h-3" />}
          <span>{isBusiness ? 'BUSINESS' : 'PERSONAL'}</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search transactions, goals..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-surface border border-border rounded-control text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Global Copilot Button */}
        <button
          onClick={onOpenCopilot}
          className="flex items-center gap-2 px-3 py-1.5 rounded-control bg-primary/20 border border-primary/40 text-accent hover:bg-primary/30 transition-all font-medium text-xs shadow-glow"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="hidden sm:inline">Ask Copilot</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-surface border border-border rounded text-text-muted">
            ⌘K
          </kbd>
        </button>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="w-8 h-8 rounded-full bg-primary/30 border border-primary/50 flex items-center justify-center font-bold text-xs text-white">
            {userProfile?.name ? userProfile.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};

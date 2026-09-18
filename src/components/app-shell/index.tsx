import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import * as Avatar from '@radix-ui/react-avatar';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Separator from '@radix-ui/react-separator';
import {
  Globe,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  User,
  Settings,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { CopilotDrawer } from '@/components/copilot/CopilotDrawer';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userProfile, logout, switchAccountType } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);

  const isBusiness = userProfile?.accountType === 'business';

  // Global Keyboard Shortcut ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCopilotOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  const handleAccountTypeSwitch = () => {
    const targetType = isBusiness ? 'personal' : 'business';
    switchAccountType(targetType);
    if (targetType === 'business') {
      navigate('/business/overview');
    } else {
      navigate('/personal/mission-control');
    }
  };

  // Derive current page title from pathname
  const currentPageTitle = (() => {
    const routes: Record<string, string> = {
      '/personal/mission-control': 'Mission Control',
      '/personal/transactions': 'Transactions',
      '/personal/budget': 'Budget',
      '/personal/goals': 'Goals',
      '/personal/investments': 'Investments',
      '/personal/decisions': 'Decisions',
      '/personal/timeline': 'Timeline',
      '/personal/documents': 'Documents',
      '/personal/insights': 'Insights',
      '/personal/alerts': 'Alerts',
      '/business/overview': 'Overview',
      '/business/cash-flow': 'Cash Flow',
      '/business/transactions': 'Transactions',
      '/business/expenses': 'Expenses',
      '/business/invoices': 'Invoices',
      '/business/budgets': 'Budgets',
      '/business/forecasts': 'Forecasts',
      '/business/reports': 'Reports',
      '/business/alerts': 'Risk & Alerts',
      '/business/documents': 'Documents',
      '/business/decisions': 'Decisions',
      '/business/team': 'Team',
    };
    return routes[location.pathname] || 'Dashboard';
  })();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Top Navbar (Fixed/Sticky at top) */}
      <header className="sticky top-0 z-30 h-16 bg-black/80 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="md:hidden text-white/70 hover:text-white p-2 rounded-lg bg-white/5"
            aria-label="Toggle Navigation"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <Globe className="w-4 h-4" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight font-sans">
              OnLimit
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2 ml-6 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-white/60">
            <Search className="w-3.5 h-3.5 text-white/40" />
            <input
              type="text"
              placeholder="Search transactions, insights, or ask Copilot (⌘K)"
              className="bg-transparent text-white text-xs placeholder:text-white/40 outline-none w-64 border-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Copilot Button */}
          <button
            onClick={() => setCopilotOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.08] transition-all font-medium text-xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="hidden sm:inline">Ask Copilot</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white/5 border border-white/10 rounded text-white/40">
              ⌘K
            </kbd>
          </button>

          <button className="relative p-2 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent animate-pulse" />
          </button>

          <Separator.Root orientation="vertical" className="h-6 w-px bg-white/10 hidden sm:block" />

          {/* Radix Dropdown Profile */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="flex items-center gap-2.5 p-1 rounded-full hover:bg-white/5 transition-all outline-none cursor-pointer">
                <Avatar.Root className="w-8 h-8 rounded-full overflow-hidden border border-white/20 bg-zinc-800 flex items-center justify-center">
                  <Avatar.Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                    alt={userProfile?.name || 'User Avatar'}
                    className="w-full h-full object-cover"
                  />
                  <Avatar.Fallback className="text-xs font-mono text-white/70 uppercase">
                    {userProfile?.name?.[0] || 'U'}
                  </Avatar.Fallback>
                </Avatar.Root>
                <div className="hidden md:flex flex-col items-start text-left">
                  <span className="text-xs font-semibold text-white leading-tight">
                    {userProfile?.name || 'Financial Twin'}
                  </span>
                  <span className="text-[10px] font-mono text-white/50 uppercase">
                    {userProfile?.accountType || 'Personal'} Plan
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-white/50 hidden md:block" />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="z-50 min-w-[200px] bg-zinc-900 border border-white/10 rounded-2xl p-2 shadow-2xl animate-fade-in text-xs text-white"
                sideOffset={8}
                align="end"
              >
                <div className="px-3 py-2 border-b border-white/10 mb-1">
                  <p className="font-semibold text-white truncate">{userProfile?.name || 'User'}</p>
                  <p className="text-[10px] font-mono text-white/50 truncate">{userProfile?.email || 'user@onlimit.io'}</p>
                </div>

                <DropdownMenu.Item
                  onClick={() => navigate(isBusiness ? '/business/settings' : '/personal/settings')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 cursor-pointer outline-none transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-white/70" />
                  <span>Profile & Security</span>
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  onClick={() => navigate(isBusiness ? '/business/settings' : '/personal/settings')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 cursor-pointer outline-none transition-colors"
                >
                  <Settings className="w-3.5 h-3.5 text-white/70" />
                  <span>Workspace Preferences</span>
                </DropdownMenu.Item>

                <DropdownMenu.Separator className="h-px bg-white/10 my-1" />

                <DropdownMenu.Item
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-rose-500/20 text-rose-400 cursor-pointer outline-none transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>

      {/* Body Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Fixed Non-Scrolling Hover Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isBusiness={isBusiness}
          onAccountTypeSwitch={handleAccountTypeSwitch}
          onSignOut={handleSignOut}
        />

        {/* Main Content Viewport with left margin for collapsed sidebar */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 md:pl-20 transition-all duration-300">
          {children}
        </main>
      </div>

      {/* Global AI Copilot Drawer */}
      <CopilotDrawer
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        currentPageTitle={currentPageTitle}
      />
    </div>
  );
};

export default AppShell;

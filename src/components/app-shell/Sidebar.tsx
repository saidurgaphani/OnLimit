import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Collapsible from '@radix-ui/react-collapsible';
import {
  LayoutDashboard,
  TrendingUp,
  Receipt,
  Target,
  Sparkles,
  ChevronDown,
  Settings,
  LogOut,
  FileText,
  Clock,
  PieChart,
  LineChart,
  Building2,
  DollarSign,
  CreditCard,
  FileSpreadsheet,
  BarChart3,
  ShieldAlert,
  Users,
  Sliders,
  Bell,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isBusiness: boolean;
  onAccountTypeSwitch: () => void;
  onSignOut: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  isBusiness,
  onAccountTypeSwitch,
  onSignOut,
}) => {
  const location = useLocation();
  const [primaryExpanded, setPrimaryExpanded] = useState(true);
  const [intelligenceExpanded, setIntelligenceExpanded] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const personalNavPrimary = [
    { label: 'Mission Control', icon: LayoutDashboard, path: '/personal/mission-control' },
    { label: 'Transactions', icon: CreditCard, path: '/personal/transactions' },
    { label: 'Budget', icon: PieChart, path: '/personal/budget' },
    { label: 'Goals', icon: Target, path: '/personal/goals' },
    { label: 'Investments', icon: TrendingUp, path: '/personal/investments' },
    { label: 'Decisions', icon: Sparkles, path: '/personal/decisions' },
    { label: 'Timeline', icon: Clock, path: '/personal/timeline' },
    { label: 'Documents', icon: FileText, path: '/personal/documents' },
  ];

  const personalNavIntelligence = [
    { label: 'Insights', icon: LineChart, path: '/personal/insights' },
    { label: 'Alerts', icon: Bell, path: '/personal/alerts' },
  ];

  const businessNavPrimary = [
    { label: 'Overview', icon: Building2, path: '/business/overview' },
    { label: 'Cash Flow', icon: DollarSign, path: '/business/cash-flow' },
    { label: 'Transactions', icon: CreditCard, path: '/business/transactions' },
    { label: 'Expenses', icon: PieChart, path: '/business/expenses' },
    { label: 'Invoices', icon: Receipt, path: '/business/invoices' },
    { label: 'Budgets', icon: FileSpreadsheet, path: '/business/budgets' },
    { label: 'Forecasts', icon: BarChart3, path: '/business/forecasts' },
    { label: 'Reports', icon: FileText, path: '/business/reports' },
  ];

  const businessNavIntelligence = [
    { label: 'Risk & Alerts', icon: ShieldAlert, path: '/business/alerts' },
    { label: 'Documents', icon: FileText, path: '/business/documents' },
    { label: 'Decisions', icon: Sparkles, path: '/business/decisions' },
    { label: 'Team', icon: Users, path: '/business/team' },
  ];

  const primaryItems = isBusiness ? businessNavPrimary : personalNavPrimary;
  const intelligenceItems = isBusiness ? businessNavIntelligence : personalNavIntelligence;

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed top-16 left-0 bottom-0 z-40 bg-zinc-950/95 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between transition-all duration-300 ease-in-out shadow-2xl ${
        /* Mobile sidebar slide toggle vs desktop hover collapse/expand */
        isOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'
      } ${
        /* Desktop hover width: collapsed (w-16) -> expanded (w-64) */
        isHovered ? 'md:w-64' : 'md:w-16'
      }`}
    >
      <div className="p-3 space-y-6 overflow-y-auto overflow-x-hidden flex-1 scrollbar-none">
        {/* Workspace Mode Switch Header (Logo and title removed per request) */}
        <div className="flex items-center justify-between min-h-[32px] px-1">
          <div className={`transition-opacity duration-200 ${isHovered || isOpen ? 'opacity-100' : 'opacity-0 md:hidden'} whitespace-nowrap`}>
            <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider font-semibold">
              {isBusiness ? 'BUSINESS SUITE' : 'PERSONAL CONTROL'}
            </span>
          </div>

          <button
            onClick={onAccountTypeSwitch}
            className={`p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white transition-all shrink-0 cursor-pointer ${
              isHovered || isOpen ? 'opacity-100' : 'w-full flex justify-center'
            }`}
            title={`Switch to ${isBusiness ? 'Personal' : 'Business'} Mode`}
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Primary Navigation */}
        <Collapsible.Root open={primaryExpanded} onOpenChange={setPrimaryExpanded}>
          <div className={`flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2 px-2 transition-opacity duration-200 ${
            isHovered || isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
          }`}>
            <span className="truncate">{isBusiness ? 'PRODUCT' : 'PRIMARY'}</span>
            <Collapsible.Trigger asChild>
              <button className="hover:text-white p-0.5">
                <ChevronDown className={`w-3 h-3 transition-transform ${primaryExpanded ? 'rotate-180' : ''}`} />
              </button>
            </Collapsible.Trigger>
          </div>

          <Collapsible.Content className="space-y-1">
            {primaryItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  title={!isHovered && !isOpen ? item.label : undefined}
                  className={`flex items-center gap-3 px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-md'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span
                    className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                      isHovered || isOpen ? 'opacity-100 max-w-full' : 'opacity-0 md:max-w-0 md:hidden'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </Collapsible.Content>
        </Collapsible.Root>

        {/* Intelligence / Workspace Navigation */}
        <Collapsible.Root open={intelligenceExpanded} onOpenChange={setIntelligenceExpanded}>
          <div className={`flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2 px-2 transition-opacity duration-200 ${
            isHovered || isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
          }`}>
            <span className="truncate">{isBusiness ? 'WORKSPACE' : 'INTELLIGENCE'}</span>
            <Collapsible.Trigger asChild>
              <button className="hover:text-white p-0.5">
                <ChevronDown className={`w-3 h-3 transition-transform ${intelligenceExpanded ? 'rotate-180' : ''}`} />
              </button>
            </Collapsible.Trigger>
          </div>

          <Collapsible.Content className="space-y-1">
            {intelligenceItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  title={!isHovered && !isOpen ? item.label : undefined}
                  className={`flex items-center gap-3 px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-md'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span
                    className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                      isHovered || isOpen ? 'opacity-100 max-w-full' : 'opacity-0 md:max-w-0 md:hidden'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </Collapsible.Content>
        </Collapsible.Root>
      </div>

      {/* Sidebar Footer */}
      <div className="p-2 border-t border-white/10 space-y-1">
        <Link
          to={isBusiness ? '/business/settings' : '/personal/settings'}
          onClick={onClose}
          title={!isHovered && !isOpen ? 'Settings' : undefined}
          className={`flex items-center gap-3 px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
            location.pathname.includes('/settings')
              ? 'bg-white text-black font-semibold'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span
            className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
              isHovered || isOpen ? 'opacity-100 max-w-full' : 'opacity-0 md:max-w-0 md:hidden'
            }`}
          >
            Settings
          </span>
        </Link>

        <button
          onClick={onSignOut}
          title={!isHovered && !isOpen ? 'Sign Out' : undefined}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span
            className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
              isHovered || isOpen ? 'opacity-100 max-w-full' : 'opacity-0 md:max-w-0 md:hidden'
            }`}
          >
            Sign Out
          </span>
        </button>
      </div>
    </aside>
  );
};

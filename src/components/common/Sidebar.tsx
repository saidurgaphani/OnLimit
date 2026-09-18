import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Compass,
  CreditCard,
  PieChart,
  Target,
  TrendingUp,
  Sparkles,
  Clock,
  FileText,
  LineChart,
  Bell,
  Settings,
  Building2,
  DollarSign,
  Receipt,
  FileSpreadsheet,
  BarChart3,
  ShieldAlert,
  Users,
  LogOut,
  User,
  Sliders,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose }) => {
  const { userProfile, logout, switchAccountType } = useAuth();
  const navigate = useNavigate();

  const isBusiness = userProfile?.accountType === 'business';

  const personalNavPrimary = [
    { name: 'Mission Control', path: '/personal/mission-control', icon: <Compass className="w-4 h-4" /> },
    { name: 'Transactions', path: '/personal/transactions', icon: <CreditCard className="w-4 h-4" /> },
    { name: 'Budget', path: '/personal/budget', icon: <PieChart className="w-4 h-4" /> },
    { name: 'Goals', path: '/personal/goals', icon: <Target className="w-4 h-4" /> },
    { name: 'Investments', path: '/personal/investments', icon: <TrendingUp className="w-4 h-4" /> },
    { name: 'Decisions', path: '/personal/decisions', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Timeline', path: '/personal/timeline', icon: <Clock className="w-4 h-4" /> },
    { name: 'Documents', path: '/personal/documents', icon: <FileText className="w-4 h-4" /> },
  ];

  const personalNavIntelligence = [
    { name: 'Insights', path: '/personal/insights', icon: <LineChart className="w-4 h-4" /> },
    { name: 'Alerts', path: '/personal/alerts', icon: <Bell className="w-4 h-4" /> },
  ];

  const businessNavPrimary = [
    { name: 'Overview', path: '/business/overview', icon: <Building2 className="w-4 h-4" /> },
    { name: 'Cash Flow', path: '/business/cash-flow', icon: <DollarSign className="w-4 h-4" /> },
    { name: 'Transactions', path: '/business/transactions', icon: <CreditCard className="w-4 h-4" /> },
    { name: 'Expenses', path: '/business/expenses', icon: <PieChart className="w-4 h-4" /> },
    { name: 'Invoices', path: '/business/invoices', icon: <Receipt className="w-4 h-4" /> },
    { name: 'Budgets', path: '/business/budgets', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { name: 'Forecasts', path: '/business/forecasts', icon: <BarChart3 className="w-4 h-4" /> },
    { name: 'Reports', path: '/business/reports', icon: <FileText className="w-4 h-4" /> },
  ];

  const businessNavIntelligence = [
    { name: 'Risk & Alerts', path: '/business/alerts', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Documents', path: '/business/documents', icon: <FileText className="w-4 h-4" /> },
    { name: 'Decisions', path: '/business/decisions', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const primaryItems = isBusiness ? businessNavPrimary : personalNavPrimary;
  const intelligenceItems = isBusiness ? businessNavIntelligence : personalNavIntelligence;

  const handleAccountTypeSwitch = () => {
    const targetType = isBusiness ? 'personal' : 'business';
    switchAccountType(targetType);
    if (targetType === 'business') {
      navigate('/business/overview');
    } else {
      navigate('/personal/mission-control');
    }
  };

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-surface border-r border-border flex flex-col justify-between transition-transform duration-200 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-control bg-primary/20 border border-primary/40 flex items-center justify-center text-accent">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-white text-base tracking-tight block">OnLimit</span>
            <span className="text-[10px] font-mono text-text-secondary uppercase">
              {isBusiness ? 'Business Suite' : 'Personal Control'}
            </span>
          </div>
        </div>

        <button
          onClick={handleAccountTypeSwitch}
          className="p-1.5 rounded-control bg-surface-hover border border-border text-text-secondary hover:text-accent transition-colors"
          title={`Switch to ${isBusiness ? 'Personal' : 'Business'} Mode`}
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Primary Section */}
        <div>
          <span className="px-3 text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-2">
            PRIMARY
          </span>
          <nav className="space-y-1">
            {primaryItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-semibold shadow-glow'
                      : 'text-text-secondary hover:text-white hover:bg-surface-hover'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Intelligence Section */}
        <div>
          <span className="px-3 text-[10px] font-mono text-text-muted uppercase tracking-wider block mb-2">
            INTELLIGENCE
          </span>
          <nav className="space-y-1">
            {intelligenceItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white font-semibold shadow-glow'
                      : 'text-text-secondary hover:text-white hover:bg-surface-hover'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Profile & Settings */}
      <div className="p-3 border-t border-border space-y-1">
        {isBusiness && (
          <NavLink
            to="/business/team"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-control text-sm font-medium transition-colors ${
                isActive ? 'bg-primary/20 text-accent' : 'text-text-secondary hover:text-white hover:bg-surface-hover'
              }`
            }
          >
            <Users className="w-4 h-4" />
            <span>Team Members</span>
          </NavLink>
        )}

        <NavLink
          to={isBusiness ? '/business/settings' : '/personal/settings'}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-control text-sm font-medium transition-colors ${
              isActive ? 'bg-primary/20 text-accent' : 'text-text-secondary hover:text-white hover:bg-surface-hover'
            }`
          }
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </NavLink>

        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-control text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

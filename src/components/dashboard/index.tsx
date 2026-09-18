import React, { useState } from 'react';
import { Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { BklitBarChart } from '../ui/bklit-bar-chart';
import { ProfitLossChart } from '../ui/profit-loss-chart';
import * as Separator from '@radix-ui/react-separator';
import * as Collapsible from '@radix-ui/react-collapsible';
import {
  TrendingUp,
  Sparkles,
  DollarSign,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const Dashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'cashflow' | 'investments'>('cashflow');
  const [simLaptopOpen, setSimLaptopOpen] = useState(false);

  // Financial Twin Monthly Data
  const monthlyData = [
    { month: 'Jan', income: 85000, spend: 41200, savings: 43800 },
    { month: 'Feb', income: 85000, spend: 39500, savings: 45500 },
    { month: 'Mar', income: 92000, spend: 46800, savings: 45200 },
    { month: 'Apr', income: 85000, spend: 40100, savings: 44900 },
    { month: 'May', income: 88000, spend: 43200, savings: 44800 },
    { month: 'Jun', income: 85000, spend: 42800, savings: 42200 },
  ];

  // Investment Net Profit & Loss Crossover Trajectory
  const investmentData = [
    { month: 'Jan', pnl: 28500 },
    { month: 'Feb', pnl: -14800 },
    { month: 'Mar', pnl: 32000 },
    { month: 'Apr', pnl: -9500 },
    { month: 'May', pnl: -21400 },
    { month: 'Jun', pnl: 45200 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner / Welcome Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-serif-instrument">
            Mission Control
          </h1>
          <p className="text-white/60 text-xs md:text-sm mt-1">
            Connected model for {userProfile?.name || 'your financial twin'} — 82/100 Health Score
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Optimal Liquidity</span>
          </div>
        </div>
      </div>

      {/* 5 High-Impact Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="liquid-glass rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1">
            <span>Monthly Income</span>
            <DollarSign className="w-4 h-4 text-accent" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-mono text-white">₹85,000</span>
          <span className="text-[11px] text-emerald-400 block mt-1">Stable Salary</span>
        </div>

        <div className="liquid-glass rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1">
            <span>Monthly Spend</span>
            <Activity className="w-4 h-4 text-white/40" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-mono text-white">₹42,800</span>
          <span className="text-[11px] text-emerald-400 block mt-1">7.4% under budget</span>
        </div>

        <div className="liquid-glass rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1">
            <span>Available Cash</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">₹18,400</span>
          <span className="text-[11px] text-white/50 block mt-1">Buffer safe</span>
        </div>

        <div className="liquid-glass rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1">
            <span>Savings Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-mono text-white">28%</span>
          <span className="text-[11px] text-accent block mt-1">Target 30%</span>
        </div>

        <div className="liquid-glass rounded-2xl p-4 border border-white/10 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-xs text-white/50 mb-1">
            <span>Health Score</span>
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-mono text-accent">82/100</span>
          <span className="text-[11px] text-emerald-400 block mt-1">+3 pts this month</span>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Financial Twin Intelligence</h2>
            <p className="text-xs text-white/60">Real-time breakdown of cash flow, monthly obligations, and savings</p>
          </div>

          <div className="liquid-glass rounded-full p-1 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('cashflow')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeTab === 'cashflow' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
              }`}
            >
              Cash Flow
            </button>
            <button
              onClick={() => setActiveTab('investments')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeTab === 'investments' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
              }`}
            >
              Investments
            </button>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'cashflow' ? (
              <BklitBarChart
                data={monthlyData}
                xDataKey="month"
                series={[
                  { dataKey: 'income', name: 'Income', fill: '#ffffff' },
                  { dataKey: 'spend', name: 'Spend', fill: '#71717a' },
                  { dataKey: 'savings', name: 'Savings', fill: '#3f3f46' },
                ]}
              />
            ) : (
              <ProfitLossChart
                data={investmentData}
                xDataKey="month"
                pnlKey="pnl"
              />
            )}
          </ResponsiveContainer>
        </div>

        {/* Insight Footnote */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Dining increased 21%, but overall monthly spending remains 7.4% below last month.</span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono font-semibold">
            Potential monthly improvement: ₹4,250
          </div>
        </div>
      </div>

      {/* 2-Column Section: What-If Simulator & Priorities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* What-If Simulator Preview */}
        <div className="liquid-glass rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              <h3 className="font-bold text-white text-lg">What-If Decision Simulator</h3>
            </div>
            <span className="text-[10px] font-mono uppercase bg-white/10 text-white/70 px-2 py-0.5 rounded-full">
              PREDICTIVE
            </span>
          </div>

          <p className="text-xs text-white/60">
            Simulate the ripple effect on your emergency fund, bike milestone, and cash buffer before spending.
          </p>

          <Collapsible.Root open={simLaptopOpen} onOpenChange={setSimLaptopOpen}>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Scenario: Buy ₹1,00,000 Laptop?</span>
                <Collapsible.Trigger asChild>
                  <button className="text-xs font-mono text-accent hover:underline flex items-center gap-1 cursor-pointer">
                    <span>{simLaptopOpen ? 'Hide Simulation' : 'Run Simulation'}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${simLaptopOpen ? 'rotate-90' : ''}`} />
                  </button>
                </Collapsible.Trigger>
              </div>

              <Collapsible.Content className="space-y-2 pt-2 border-t border-white/10 text-xs text-white/70 font-mono">
                <div className="flex justify-between">
                  <span>Affordability Score:</span>
                  <span className="text-yellow-400 font-bold">74/100 (Moderate Risk)</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency Fund:</span>
                  <span>5.2 months → 3.4 months</span>
                </div>
                <div className="flex justify-between">
                  <span>Bike Savings Goal:</span>
                  <span className="text-rose-400">Delayed 2 months</span>
                </div>
                <div className="p-2 rounded-xl bg-accent/10 border border-accent/20 text-accent font-sans text-xs">
                  💡 Recommendation: Wait 45 days or pay via 0-interest 3-month EMI.
                </div>
              </Collapsible.Content>
            </div>
          </Collapsible.Root>

          {/* Quick Opportunity List */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-white/80">Unused Streaming Subscription</span>
              </div>
              <span className="font-mono text-emerald-400">Save ₹1,675/mo</span>
            </div>

            <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white/80">Idle Cash in Savings Account</span>
              </div>
              <span className="font-mono text-emerald-400">Invest ₹5,000</span>
            </div>
          </div>
        </div>

        {/* Priority Action Deck */}
        <div className="liquid-glass rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent" />
              <h3 className="font-bold text-white text-lg">Action Priorities Today</h3>
            </div>
            <span className="text-[10px] font-mono text-white/50">3 Needs Attention</span>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start justify-between gap-4">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-300">
                  DUE TOMORROW
                </span>
                <h4 className="text-sm font-semibold text-white mt-1">HDFC Credit Card Statement</h4>
                <p className="text-xs text-white/60 mt-0.5">₹14,200 total due. Auto-debit scheduled.</p>
              </div>
              <button className="px-3 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer">
                Pay Now
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start justify-between gap-4">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300">
                  GOAL ACCELERATION
                </span>
                <h4 className="text-sm font-semibold text-white mt-1">Emergency Fund Target (+4%)</h4>
                <p className="text-xs text-white/60 mt-0.5">₹1,45,000 accumulated of ₹1,80,000 goal.</p>
              </div>
              <button className="px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 cursor-pointer">
                View Goal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

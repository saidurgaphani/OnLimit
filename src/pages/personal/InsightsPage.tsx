import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { LineChart, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart as RePieChart, Pie, Cell } from 'recharts';

export const InsightsPage: React.FC = () => {
  const { personal } = useFinanceData();

  const spendingData = [
    { month: 'Mar', spend: 88000, income: 185000 },
    { month: 'Apr', spend: 94000, income: 185000 },
    { month: 'May', spend: 91000, income: 185000 },
    { month: 'Jun', spend: 96500, income: 185000 },
    { month: 'Jul', spend: 92400, income: 185000 },
    { month: 'Aug', spend: 89000, income: 185000 },
  ];

  const assetDistribution = [
    { name: 'Mutual Funds', value: 1076000, color: '#6366f1' },
    { name: 'Equity', value: 341600, color: '#38bdf8' },
    { name: 'Fixed Income', value: 216000, color: '#10b981' },
    { name: 'Gold', value: 189000, color: '#f59e0b' },
  ];

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Financial Intelligence & Analytics</h2>
          <p className="text-xs text-white/60 mt-1">Each chart answers a key question about your long-term financial health</p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending vs Income Trend */}
          <div className="liquid-glass rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
              <LineChart className="w-4 h-4 text-accent" /> Are you living well within your income?
            </h3>
            <p className="text-xs text-white/60 mb-4">Monthly Income vs Spending Trend (6 Months)</p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spendingData}>
                  <defs>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                  <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#incomeGrad)" name="Income" />
                  <Area type="monotone" dataKey="spend" stroke="#6366f1" fillOpacity={1} fill="url(#spendGrad)" name="Spending" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Asset Allocation Pie Chart */}
          <div className="liquid-glass rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-accent" /> How balanced is your asset distribution?
            </h3>
            <p className="text-xs text-white/60 mb-4">Current Valuation Breakdown by Class</p>

            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={assetDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {assetDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                </RePieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex justify-center gap-4 text-xs font-mono pt-2">
              {assetDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-white/60">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

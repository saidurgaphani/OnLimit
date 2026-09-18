import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const PersonalOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const { completePersonalOnboarding } = useAuth();

  const [currency, setCurrency] = useState('₹');
  const [monthlyIncome, setMonthlyIncome] = useState(185000);
  const [monthlyBudget, setMonthlyBudget] = useState(90000);
  const [riskPreference, setRiskPreference] = useState<'conservative' | 'moderate' | 'aggressive'>('moderate');
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['Emergency Fund', 'Gadgets', 'Travel']);

  const goalOptions = [
    'Emergency Fund',
    'Home',
    'Vehicle',
    'Education',
    'Travel',
    'Retirement',
    'Debt Reduction',
    'Investment Growth',
    'Gadgets',
  ];

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completePersonalOnboarding(
      {
        monthlyIncome,
        monthlyBudget,
        riskPreference,
        goals: selectedGoals,
      },
      currency
    );
    navigate('/personal/mission-control');
  };

  return (
    <div className="min-h-dvh bg-black text-white flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Ambient Glow Overlay */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden"
      >
        <div className="bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.08)_0,transparent_100%)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[50rem] w-[50rem] rounded-full" />
      </div>

      {/* Main Glass Form Container */}
      <div className="max-w-xl w-full mx-auto my-auto liquid-glass p-8 sm:p-10 border border-white/10 rounded-3xl z-20 shadow-2xl backdrop-blur-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 2 of 2 — Personal Calibration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-serif-instrument">
            Configure Your Personal Workspace
          </h2>
          <p className="text-xs text-white/60 mt-1">
            Provide your financial baselines to calibrate AI recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Currency & Income */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 h-11"
              >
                <option value="₹">₹ (INR)</option>
                <option value="$">$ (USD)</option>
                <option value="€">€ (EUR)</option>
                <option value="£">£ (GBP)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Monthly Income</label>
              <input
                type="number"
                required
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30 h-11"
              />
            </div>
          </div>

          {/* Monthly Budget */}
          <div>
            <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Optional Monthly Budget Limit</label>
            <input
              type="number"
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30 h-11"
            />
          </div>

          {/* Risk Preference */}
          <div>
            <label className="text-[11px] font-mono text-white/50 uppercase block mb-2">Risk Preference</label>
            <div className="grid grid-cols-3 gap-3">
              {(['conservative', 'moderate', 'aggressive'] as const).map((risk) => (
                <button
                  key={risk}
                  type="button"
                  onClick={() => setRiskPreference(risk)}
                  className={`p-3 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                    riskPreference === risk
                      ? 'bg-white text-black border-white shadow-lg'
                      : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {risk}
                </button>
              ))}
            </div>
          </div>

          {/* Financial Goals Selection */}
          <div>
            <label className="text-[11px] font-mono text-white/50 uppercase block mb-2">Select Primary Goals</label>
            <div className="flex flex-wrap gap-2">
              {goalOptions.map((goal) => {
                const active = selectedGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-black border-white shadow-md'
                        : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    <span>{goal}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold hover:bg-white/90 rounded-2xl text-sm py-4 transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2 mt-4"
          >
            <span>Enter Personal Mission Control</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="text-center z-20">
        <p className="text-white/40 text-[11px] font-mono">
          OnLimit Intelligence Platform © 2026
        </p>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Building2, Check, ArrowRight, Sparkles, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AccountType } from '../../types/finance';

export const AccountTypeStep: React.FC = () => {
  const navigate = useNavigate();
  const { setAccountType } = useAuth();
  const [selected, setSelected] = useState<AccountType>('personal');

  const handleContinue = () => {
    setAccountType(selected);
    if (selected === 'business') {
      navigate('/onboarding/business');
    } else {
      navigate('/onboarding/personal');
    }
  };

  return (
    <div className="min-h-dvh bg-black text-white flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Background Ambient Radial Glow */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden"
      >
        <div className="bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.08)_0,transparent_100%)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[50rem] w-[50rem] rounded-full" />
      </div>

      {/* Main Glass Modal */}
      <div className="max-w-4xl w-full mx-auto my-auto liquid-glass p-8 sm:p-12 border border-white/10 rounded-3xl z-20 shadow-2xl backdrop-blur-2xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/80 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Step 1 of 2 — Account Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-serif-instrument mb-2">
            How will you use OnLimit?
          </h2>
          <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto">
            Choose your tailored workspace environment. You can switch or connect additional accounts anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Personal Card */}
          <div
            onClick={() => setSelected('personal')}
            className={`liquid-glass p-8 cursor-pointer relative transition-all duration-300 border-2 rounded-2xl flex flex-col justify-between ${
              selected === 'personal'
                ? 'border-white bg-white/[0.08] shadow-2xl scale-[1.02]'
                : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <User className="w-6 h-6" />
                </div>
                {selected === 'personal' && (
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black shadow-md">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">Personal Finance</h3>
              <p className="text-xs text-white/60 leading-relaxed mb-6">
                Intelligent wealth tracking, liquid spending limits, automated savings goals, and personalized AI decisions.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {['Spending', 'Budgets', 'Goals', 'Investments', 'AI Twin'].map((label) => (
                  <span key={label} className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-white/70">
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className={`text-xs font-mono ${selected === 'personal' ? 'text-white font-semibold' : 'text-white/40'}`}>
                {selected === 'personal' ? '✓ Selected Workspace' : 'Select Personal'}
              </span>
            </div>
          </div>

          {/* Business Card */}
          <div
            onClick={() => setSelected('business')}
            className={`liquid-glass p-8 cursor-pointer relative transition-all duration-300 border-2 rounded-2xl flex flex-col justify-between ${
              selected === 'business'
                ? 'border-white bg-white/[0.08] shadow-2xl scale-[1.02]'
                : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Building2 className="w-6 h-6" />
                </div>
                {selected === 'business' && (
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black shadow-md">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">Business Finance</h3>
              <p className="text-xs text-white/60 leading-relaxed mb-6">
                Corporate treasury control, real-time cash flow monitoring, invoice automation, and risk forecast models.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {['Cash Flow', 'Expenses', 'Invoices', 'Forecasts', 'Risk Alert'].map((label) => (
                  <span key={label} className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-white/70">
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className={`text-xs font-mono ${selected === 'business' ? 'text-white font-semibold' : 'text-white/40'}`}>
                {selected === 'business' ? '✓ Selected Workspace' : 'Select Business'}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleContinue}
          className="w-full bg-white text-black font-semibold hover:bg-white/90 rounded-2xl text-sm py-4 transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Continue to Setup</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Footer Copyright */}
      <div className="text-center z-20">
        <p className="text-white/40 text-[11px] font-mono">
          OnLimit Intelligence Platform © 2026
        </p>
      </div>
    </div>
  );
};

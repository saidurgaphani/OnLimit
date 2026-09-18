import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Shield, ArrowRight } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from './PrimaryButton';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile } = useAuth();

  const handleDashboardRedirect = () => {
    if (!userProfile) {
      navigate('/signup');
    } else if (!userProfile.onboardingCompleted) {
      navigate('/onboarding/account-type');
    } else if (userProfile.accountType === 'business') {
      navigate('/business/overview');
    } else {
      navigate('/personal/mission-control');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-control bg-primary/20 border border-primary/40 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              OnLimit <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface border border-border text-accent">FINANCE</span>
            </span>
            <span className="text-xs text-text-secondary block font-mono">Financial Intelligence Engine</span>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {userProfile ? (
            <PrimaryButton
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={handleDashboardRedirect}
            >
              Open Workspace
            </PrimaryButton>
          ) : (
            <>
              <SecondaryButton size="md" onClick={() => navigate('/login')}>
                Sign In
              </SecondaryButton>
              <PrimaryButton
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => navigate('/signup')}
              >
                Get Started
              </PrimaryButton>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const KineticFooter: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const letters = ['O', 'N', 'L', 'I', 'M', 'I', 'T'];
  // Subtle, controlled parallax speeds to prevent letter clipping and preserve clean typography baseline
  const speeds = [-12, 10, -14, 12, -10, 14, -12];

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
    <footer ref={containerRef} className="bg-black border-t border-white/10 pt-20 pb-12 px-6 overflow-hidden relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        {/* Kinetic Parallax Letter Parade with Clean Baseline and Adequate Padding */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 my-10 select-none py-10 md:py-16 overflow-visible w-full">
          {letters.map((char, index) => {
            const yVal = useTransform(scrollYProgress, [0, 1], [speeds[index], -speeds[index]]);
            return (
              <motion.span
                key={index}
                style={{ y: yVal }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="font-serif-instrument text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tight text-white hover:text-white/80 transition-colors inline-block leading-none"
              >
                {char}
              </motion.span>
            );
          })}
        </div>

        {/* Final Statement & Call to Action */}
        <div className="my-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl md:text-6xl tracking-tight mb-6 leading-[1.15]">
            <span className="block font-sans font-extrabold text-white tracking-tight">
              Know your money.
            </span>
            <span className="block font-serif-instrument italic text-white/90 font-normal mt-2">
              Then know your next move.
            </span>
          </h2>

          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed font-sans">
            One financial operating system for everything that earns, spends, grows, protects and moves your money.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <button
              onClick={() => navigate('/signup')}
              className="liquid-glass rounded-full px-8 py-3.5 text-white font-semibold text-sm hover:bg-white/10 transition-all cursor-pointer shadow-lg"
            >
              Build My Financial Twin
            </button>
            <button
              onClick={handleDashboardRedirect}
              className="border border-white/20 rounded-full px-8 py-3.5 text-white/80 font-medium text-sm hover:bg-white/5 transition-all cursor-pointer"
            >
              Enter Workspace
            </button>
          </div>

          <p className="text-white/40 text-xs font-mono italic">
            Your money already tells a story. Now understand where it's going.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12 text-xs font-mono text-white/60 pt-8 border-t border-white/10 w-full">
          <Link to="/signup" className="hover:text-white transition-colors">Sign Up</Link>
          <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
          <Link to="/onboarding/account-type" className="hover:text-white transition-colors">Account Selection</Link>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#features" className="hover:text-white transition-colors">Platform</a>
          <a href="#charts" className="hover:text-white transition-colors">Intelligence</a>
          <a href="#benefits" className="hover:text-white transition-colors">Why It Matters</a>
          <a href="#showcase" className="hover:text-white transition-colors">Experience</a>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-xs font-mono text-white/40 pt-4 w-full justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-white/60" />
            <span className="text-white font-semibold">OnLimit</span>
            <span>© 2026</span>
          </div>
          <p>Financial Operating System for Personal & Business Intelligence</p>
        </div>
      </div>
    </footer>
  );
};

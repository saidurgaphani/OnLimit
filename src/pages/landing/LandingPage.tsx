import React, { useRef, useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Globe, ArrowRight, Instagram, Twitter } from 'lucide-react';

// Landing Sections & Components
import { AboutSection } from '../../components/landing/AboutSection';
import { FeaturedVideoSection } from '../../components/landing/FeaturedVideoSection';
import { PhilosophySection } from '../../components/landing/PhilosophySection';
import { ServicesSection } from '../../components/landing/ServicesSection';
import { MarqueeSection } from '../../components/landing/MarqueeSection';
import { ParallaxBenefitsSection } from '../../components/landing/ParallaxBenefitsSection';
import { ParallaxShowcaseSection } from '../../components/landing/ParallaxShowcaseSection';
import { ParallaxServicesSection } from '../../components/landing/ParallaxServicesSection';
import { KineticFooter } from '../../components/landing/KineticFooter';
import { InteractiveChartSection } from '../../components/landing/InteractiveChartSection';
import { useAuth } from '../../context/AuthContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Seamless crossfade video fade logic using requestAnimationFrame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let fadeAnimId: number;

    const fadeOpacity = (start: number, target: number, duration: number, onComplete?: () => void) => {
      const startTime = performance.now();
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentOpacity = start + (target - start) * progress;
        if (video) video.style.opacity = currentOpacity.toString();

        if (progress < 1) {
          fadeAnimId = requestAnimationFrame(animate);
        } else if (onComplete) {
          onComplete();
        }
      };
      fadeAnimId = requestAnimationFrame(animate);
    };

    const handleCanPlay = () => {
      video.play().catch(() => {});
      fadeOpacity(0, 1, 500);
    };

    let isFadingOut = false;
    const handleTimeUpdate = () => {
      if (video.duration && video.duration - video.currentTime <= 0.55 && !isFadingOut) {
        isFadingOut = true;
        const currentOp = parseFloat(video.style.opacity || '1');
        fadeOpacity(currentOp, 0, 500);
      }
    };

    const handleEnded = () => {
      if (video) video.style.opacity = '0';
      setTimeout(() => {
        if (!video) return;
        video.currentTime = 0;
        video.play().catch(() => {});
        isFadingOut = false;
        fadeOpacity(0, 1, 500);
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      cancelAnimationFrame(fadeAnimId);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      navigate('/signup');
    }, 600);
  };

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
    <div className="bg-black text-white min-h-screen flex flex-col font-sans selection:bg-white selection:text-black">
      {/* SECTION 1 -- HERO (full-viewport) */}
      <section className="relative min-h-screen overflow-hidden flex flex-col justify-between">
        {/* Background Video */}
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
          muted
          autoPlay
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-bottom opacity-0 pointer-events-none"
        />

        {/* Video Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none" />

        {/* Liquid Glass Navbar */}
        <header className="relative z-20 px-6 py-6">
          <nav className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-white" />
                <span className="text-white font-semibold text-lg tracking-tight flex items-center gap-1.5">
                  OnLimit
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8 ml-8">
                <a href="#features" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Platform
                </a>
                <a href="#charts" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Intelligence
                </a>
                <a href="#benefits" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Why It Matters
                </a>
                <a href="#showcase" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Experience
                </a>
                <a href="#about" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  About
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {userProfile ? (
                <button
                  onClick={handleDashboardRedirect}
                  className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium cursor-pointer hover:bg-white/10 transition-colors"
                >
                  Workspace
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/signup')}
                    className="text-white text-sm font-medium cursor-pointer hover:text-white/80 transition-colors"
                  >
                    Sign Up
                  </button>
                  <button
                    onClick={() => navigate('/login')}
                    className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    Login
                  </button>
                </>
              )}
            </div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[10%] max-w-5xl mx-auto">
          {/* Main Headline (2 lines, 2 distinct fonts) */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight mb-8 leading-[1.15] max-w-5xl mx-auto">
            <span className="block font-sans font-extrabold text-white tracking-tight">
              Know your money.
            </span>
            <span className="block font-serif-instrument italic text-white/90 font-normal mt-2">
              Then know your next move.
            </span>
          </h1>

          {/* Email Newsletter Pill Input */}
          <form onSubmit={handleSubscribe} className="max-w-xl w-full mb-6">
            <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to get started"
                className="w-full bg-transparent text-white placeholder:text-white/40 text-sm outline-none border-none focus:ring-0"
              />
              <button
                type="submit"
                className="bg-white rounded-full p-3 text-black hover:bg-white/90 active:scale-95 transition-all shrink-0 cursor-pointer flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Subtitle */}
          <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-lg mb-8 px-4 font-sans">
            {subscribed
              ? 'Your financial workspace is ready. Redirecting to setup...'
              : 'One intelligent workspace for your spending, investments, goals, taxes, documents, risks and financial decisions.'}
          </p>

          {/* Manifesto Button */}
          <button
            onClick={() => navigate('/signup')}
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer"
          >
            Explore OnLimit
          </button>
        </div>

        {/* Social Icons Footer */}
        <div className="relative z-10 flex justify-center gap-4 pb-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="https://onlimit.io"
            target="_blank"
            rel="noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <Globe className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* INFINITE MARQUEE BANNER */}
      <MarqueeSection />

      {/* SECTION 2 -- ABOUT SECTION */}
      <div id="about">
        <AboutSection />
      </div>

      {/* SECTION 3 -- FEATURED VIDEO */}
      <div id="features">
        <FeaturedVideoSection />
      </div>

      {/* INTERACTIVE SHADCN / RECHARTS CHART SECTION */}
      <div id="charts">
        <InteractiveChartSection />
      </div>

      {/* SECTION 4 -- PHILOSOPHY */}
      <PhilosophySection />

      {/* PARALLAX BENEFITS SECTION (/01 TO /06) */}
      <div id="benefits">
        <ParallaxBenefitsSection />
      </div>

      {/* SECTION 5 -- SERVICES */}
      <ServicesSection />

      {/* PARALLAX SHOWCASE SECTION (/001 TO /004) */}
      <div id="showcase">
        <ParallaxShowcaseSection />
      </div>

      {/* PARALLAX SERVICES / CAPABILITIES LIST */}
      <ParallaxServicesSection />

      {/* KINETIC PARALLAX FOOTER */}
      <KineticFooter />
    </div>
  );
};

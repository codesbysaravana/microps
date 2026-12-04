import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const LandingNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-20 px-4 sm:px-6 pointer-events-none select-none flex items-start justify-center">
      <div
        className={`pointer-events-auto mt-3 w-full flex items-center justify-between rounded-full border border-white/10 bg-black/75 backdrop-blur-xl whitespace-nowrap pl-5 pr-2 transition-all duration-300 ${
          scrolled ? 'max-w-5xl h-12 shadow-[0_8px_30px_rgba(0,0,0,0.6)]' : 'max-w-6xl h-14'
        }`}
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-7 h-7 rounded-md bg-[#131313] border border-white/10 group-hover:border-[#D4AF37] flex items-center justify-center transition-all duration-300">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#D4AF37] shadow-[0_0_6px_rgba(212,175,55,0.5)]"></div>
          </div>
          <span className="font-headline-lg text-xl font-bold tracking-tight text-[#F5F5F0] group-hover:text-[#D4AF37] transition-colors">
            MicrOps
          </span>
        </Link>

        {/* Center Navigation Tabs */}
        <nav className="hidden lg:flex text-neutral-400 items-center gap-6 font-mono text-xs tracking-widest uppercase">
          <Link to="/" className="transition-colors hover:text-neutral-200">Platform</Link>
          <a href="/#pipeline" className="transition-colors hover:text-neutral-200">Solutions</a>
          <Link to="/integrations" className="transition-colors hover:text-neutral-200">AI & Integrations</Link>
          <Link to="/reviews" className="transition-colors hover:text-neutral-200">Reviews</Link>
          <a href="/#pricing" className="transition-colors hover:text-neutral-200">Pricing</a>
          <Link to="/docs" className="transition-colors hover:text-neutral-200">Docs</Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
          <Link to="/login" className="text-neutral-300 hover:text-white px-3 py-2 transition-colors font-medium">
            Sign In
          </Link>
          <Link
            to="/signup"
            className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#F5F5F0] hover:bg-white text-[#131313] font-bold transition-colors"
          >
            <span>Get Started</span>
            <span className="w-6 h-6 rounded-full bg-[#D4AF37] flex items-center justify-center">
              <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

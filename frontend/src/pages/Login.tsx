import React from 'react';
import { Link } from 'react-router-dom';
import { LoginFormCard } from '../components/auth/LoginFormCard';
import { PipelineRunCard } from '../components/landing/PipelineRunCard';

export const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-ivory grid grid-cols-1 lg:grid-cols-2 selection:bg-gold selection:text-black font-body-md">
      {/* Left: brand panel (large screens only) */}
      <aside className="hidden lg:flex flex-col justify-center px-14 xl:px-20 border-r border-white/10 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-radial from-gold/[0.05] to-transparent rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-lg mx-auto w-full">
          <h2 className="font-headline-lg text-3xl xl:text-4xl font-semibold leading-tight">
            Ship to your own AWS,
            <span className="block text-neutral-500 italic font-normal">without the pipeline config.</span>
          </h2>
          <p className="mt-4 text-neutral-400">Connect a repo, watch it build, and see it go live.</p>
          <div className="-mt-10">
            <PipelineRunCard />
          </div>
        </div>
      </aside>

      {/* Right: form */}
      <main className="flex flex-col px-6 sm:px-12 py-8 relative">
        <div className="flex items-center justify-between select-none">
          <Link to="/" className="flex items-center gap-3 group text-ivory">
            <div className="w-7 h-7 rounded-md bg-[#131313] border border-white/10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-sm bg-gold"></div>
            </div>
            <span className="font-headline-lg text-xl font-bold tracking-tight text-ivory">MicrOps</span>
          </Link>
          <Link to="/" className="font-mono text-xs text-neutral-400 hover:text-neutral-200 transition-colors">
            ← Home
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-[400px] py-10">
            <LoginFormCard />
            <p className="mt-8 font-body-md text-sm text-neutral-400">
              New to MicrOps?{' '}
              <Link to="/signup" className="text-gold hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 text-[11px] font-mono text-neutral-500 select-none">
          <a href="#privacy" className="hover:text-neutral-300 transition-colors">Privacy</a>
          <a href="#terms" className="hover:text-neutral-300 transition-colors">Terms</a>
          <Link to="/docs" className="hover:text-neutral-300 transition-colors">Docs</Link>
        </div>
      </main>
    </div>
  );
};

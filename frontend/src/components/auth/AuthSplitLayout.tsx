import React from 'react';
import { Link } from 'react-router-dom';
import heroArt from '../../aether/assets/cinematic/sign-in.webp';
import { LogoMark } from '../ui/LogoMark';

interface Props {
  title: string;
  subtitle: string;
  blurb: string;
  children: React.ReactNode;
}

/** Shared split-screen shell for login and signup: brand panel left, form right. */
export const AuthSplitLayout: React.FC<Props> = ({ title, subtitle, blurb, children }) => (
  <div className="min-h-screen bg-canvas text-ink grid grid-cols-1 lg:grid-cols-2 selection:bg-gold selection:text-black font-sans" data-theme="dark" data-force-dark>
    <aside className="hidden lg:flex flex-col justify-center px-14 xl:px-20 border-r border-line relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-radial from-gold/[0.05] to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="relative z-10 max-w-lg mx-auto w-full text-center">
        <img
          src={heroArt}
          alt=""
          className="w-full max-w-lg mx-auto select-none rounded-surface"
          draggable={false}
        />
        <h2 className="mt-6 text-3xl xl:text-4xl font-semibold leading-tight tracking-tight">
          {title}
          <span className="block text-neutral-500 italic font-normal">{subtitle}</span>
        </h2>
        <p className="mt-4 text-neutral-400">{blurb}</p>
      </div>
    </aside>

    <main className="flex flex-col px-6 sm:px-12 py-8 relative">
      <div className="flex items-center justify-between select-none">
        <Link to="/" className="flex items-center gap-3 group text-ivory">
          <LogoMark size={22} className="shrink-0" />
          <span className="text-lg font-semibold tracking-tight text-ink">MicrOps</span>
        </Link>
        <Link to="/" className="font-sans text-sm text-neutral-400 hover:text-neutral-200 transition-colors">
          ← Home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-[400px] py-10">{children}</div>
      </div>

      <div className="flex items-center justify-center gap-6 text-xs font-sans text-neutral-500 select-none">
        <Link to="/policy" className="hover:text-neutral-300 transition-colors">Privacy</Link>
        <Link to="/policy" className="hover:text-neutral-300 transition-colors">Terms</Link>
        <Link to="/docs" className="hover:text-neutral-300 transition-colors">Docs</Link>
      </div>
    </main>
  </div>
);

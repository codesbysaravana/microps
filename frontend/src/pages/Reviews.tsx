import React from 'react';
import { Link } from 'react-router-dom';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingFooter } from '../components/landing/LandingFooter';

const items = [
  {
    label: 'Read',
    title: 'Check the source',
    body: 'The code is public on GitHub. Read how builds, diagnostics and deploys work before you trust them.',
    href: 'https://github.com/codesbysaravana/microps',
    cta: 'Open on GitHub',
    external: true,
  },
  {
    label: 'Try',
    title: 'Run one deploy',
    body: 'Paste a repository and watch the build logs. If it works for you, or if it does not, tell us.',
    href: '/signup',
    cta: 'Create an account',
    external: false,
  },
];

export const Reviews: React.FC = () => (
  <div className="min-h-screen bg-black text-[#F5F5F0] flex flex-col font-body-md selection:bg-[#D4AF37] selection:text-black">
    <LandingNavbar />
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 sm:px-12 pt-32 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Reviews
          </span>
          <h1 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1]">
            No customer reviews yet.
          </h1>
        </div>
        <p className="lg:col-span-5 text-sm sm:text-base text-neutral-400 leading-relaxed">
          MicrOps is early, so there are no testimonials to show. Judge it on the code and on a real deploy.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden grid grid-cols-1 md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-white/10">
        {items.map((it) => (
          <div key={it.title} className="p-8 sm:p-10 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37]">{it.label}</span>
            <h3 className="font-headline-md text-2xl font-semibold">{it.title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">{it.body}</p>
            {it.external ? (
              <a href={it.href} target="_blank" rel="noreferrer" className="inline-block font-mono text-xs uppercase tracking-widest text-[#D4AF37] hover:underline">
                {it.cta} →
              </a>
            ) : (
              <Link to={it.href} className="inline-block font-mono text-xs uppercase tracking-widest text-[#D4AF37] hover:underline">
                {it.cta} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </main>
    <LandingFooter />
  </div>
);

import React from 'react';
import sprawlArt from '../../assets/why-sprawl.svg';
import orderedArt from '../../assets/why-ordered.svg';

const legacy = [
  'Writing IAM roles, VPCs and pipeline files before the first deploy',
  'Guessing what a container size will cost before you run it',
  'Digging through raw logs by hand when a build fails',
  'Build and deploy output spread across several tools',
];

const microps = [
  'Deploy from the terminal with `microps deploy`',
  'Size and cost estimate shown before anything is built',
  'Idle apps scale to zero after 15 minutes',
  'Live build logs, with rule-based and AI failure diagnosis',
];

const Banner: React.FC<{ src: string; alt: string; dim?: boolean }> = ({ src, alt, dim }) => (
  <div className="relative aspect-[8/3] overflow-hidden bg-black">
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`absolute inset-0 w-full h-full object-cover select-none ${dim ? 'opacity-50' : ''}`}
    />
    {/* fade the art into the card body */}
    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
  </div>
);

export const WhyMicropsSection: React.FC = () => {
  return (
    <section className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-end mb-14">
        <div className="lg:col-span-3 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Why MicrOps
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            Why use MicrOps.
          </h2>
        </div>
        <p className="lg:col-span-2 font-body-md text-base text-neutral-400 leading-relaxed">
          Skip the manual setup. Paste a repo and MicrOps builds it and runs it on AWS.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden grid grid-cols-1 md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-white/10">
        {/* Legacy */}
        <div className="flex flex-col">
          <Banner src={sprawlArt} alt="Scattered, mismatched containers tangled by crossing dotted lines" dim />
          <div className="p-8 sm:p-10 pt-2">
            <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 font-bold mb-5">
              The manual way
            </div>
            <h3 className="font-body-md text-2xl text-neutral-300 mb-6">
              Doing it by hand
            </h3>
            <ul className="space-y-4 font-mono text-xs text-neutral-500">
              {legacy.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="text-neutral-600 font-bold">✕</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* MicrOps */}
        <div className="flex flex-col">
          <Banner src={orderedArt} alt="Four aligned containers on one straight dotted line" />
          <div className="p-8 sm:p-10 pt-2">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-gold font-bold mb-5">
              <span className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]" />
              The MicrOps way
            </div>
            <h3 className="font-body-md text-2xl text-[#F5F5F0] mb-6">
              With MicrOps
            </h3>
            <ul className="space-y-4 font-mono text-xs text-neutral-200">
              {microps.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="text-gold font-bold">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

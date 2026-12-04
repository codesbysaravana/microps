import React from 'react';
import lockArt from '../../assets/security-lock.svg';

const points = [
  {
    tag: 'NO STORED KEYS',
    title: 'Short-lived AWS credentials',
    body: 'Deploying to your own AWS account uses OIDC and 15-minute credentials, so MicrOps does not hold long-lived access keys for you.',
  },
  {
    tag: 'ENCRYPTED',
    title: 'Environment variables at rest',
    body: 'Per-project environment variables are encrypted at rest with AES-256-GCM.',
  },
  {
    tag: 'ISOLATED',
    title: 'Per-tenant images and URLs',
    body: 'Every tenant gets its own image tags and its own URL, and builds run on ephemeral runners.',
  },
];

export const EnterpriseLogosSection: React.FC = () => {
  return (
    <section id="enterprise" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-end mb-14">
        <div className="lg:col-span-3 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Security
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            How MicrOps handles your keys and secrets.
          </h2>
        </div>
        <p className="lg:col-span-2 font-body-md text-base text-neutral-400 leading-relaxed">
          What the platform does today, in plain terms.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden">
        <div className="relative aspect-[5/1] bg-black overflow-hidden border-b border-white/10">
          <img src={lockArt} alt="A padlock inside concentric dotted rings" draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/10">
          {points.map((p) => (
            <div key={p.tag} className="p-8 sm:p-10">
              <span className="font-mono text-[11px] text-gold font-bold tracking-widest block mb-4">{p.tag}</span>
              <h3 className="font-body-md text-xl font-semibold text-[#F5F5F0] mb-3">{p.title}</h3>
              <p className="font-body-md text-sm text-neutral-400 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { ShinyText } from '../ui/ShinyText';
import promptArt from '../../assets/terminal-prompt.svg';

const features = [
  'Install from npm: npm i -g microps-cli',
  'Log in, link a repo, then deploy',
  'Idle apps scale to zero after 15 minutes',
];

// Session mirrors the prompts printed by `microps deploy`; the answers are sample values.
const LAST_STEP = 7;

export const TerminalScaleSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState(LAST_STEP);

  const handleCopy = () => {
    navigator.clipboard.writeText('microps deploy');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (step < LAST_STEP) {
      const timer = setTimeout(() => setStep((s) => s + 1), 600);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <section id="deployments" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Command line
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-white">
            <ShinyText text="One Command," color="#FFFFFF" shineColor="#ffffff" speed={6} delay={14} spread={100} /> <br className="hidden sm:block" />
            Infinite Scale
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-body-md">
            Deploy from the terminal with the MicrOps CLI. It asks for the project name, repo, branch and port, then starts the build on your behalf.
          </p>
          <ul className="space-y-3 pt-2">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-neutral-200 font-body-md">
                <span className="w-5 h-5 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0 text-[11px]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden">
          <div className="relative aspect-[8/3] bg-black overflow-hidden">
            <img src={promptArt} alt="A terminal window with a prompt, and a dotted path leading to a cloud" draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
          </div>

          <div className="px-5 sm:px-6 pb-6 -mt-4 relative">
            <div className="rounded-2xl border border-white/10 bg-black overflow-hidden font-mono text-xs sm:text-[13px]">
              <div className="bg-[#111] border-b border-white/10 px-4 py-3 flex items-center justify-between select-none">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full border border-white/10 text-neutral-400 text-[10px]">Sample session</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep(1)} title="Replay sequence" className="text-neutral-500 hover:text-neutral-300 transition-colors text-[11px]">Replay</button>
                  <button onClick={handleCopy} className="text-neutral-400 hover:text-gold transition-colors text-[11px]">{copied ? 'Copied!' : 'Copy'}</button>
                </div>
              </div>

              <div className="p-5 space-y-1.5 leading-relaxed min-h-[240px]">
                <div className="flex items-center gap-2">
                  <span className="text-neutral-600">$</span>
                  <span className="text-gold font-semibold">microps deploy</span>
                </div>
                {step >= 2 && <div className="text-neutral-300">Configure New Deployment</div>}
                {step >= 3 && <div className="text-neutral-500">? Project Name: <span className="text-neutral-300">storefront</span></div>}
                {step >= 4 && <div className="text-neutral-500">? GitHub Repo URL: <span className="text-neutral-300">https://github.com/acme/storefront</span></div>}
                {step >= 5 && <div className="text-neutral-500">? Branch: <span className="text-neutral-300">main</span> · Port: <span className="text-neutral-300">3000</span></div>}
                {step >= 6 && <div className="text-neutral-500">Triggering deployment...</div>}
                {step >= 7 && (
                  <div className="text-gold font-semibold">✓ Deployment Initiated!</div>
                )}
                <div className="pt-1">
                  <span className="inline-block w-2 h-4 bg-gold animate-pulse align-middle" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

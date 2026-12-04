import React from 'react';
import { Link } from 'react-router-dom';
import stepsArt from '../../assets/pricing-steps.svg';

// Plan names, prices and limits mirror the plan seed in backend/src/scripts/init_enterprise_schema.ts.
const plans = [
  { name: 'Hobby', price: '$0', limits: ['3 projects', '100 build minutes', '50 GB egress', 'Community support'], cta: 'Start free', primary: false },
  { name: 'Pro', price: '$29', limits: ['25 projects', '1,000 build minutes', '500 GB egress', 'Custom domains'], cta: 'Get Pro', primary: true },
  { name: 'Ultra', price: '$99', limits: ['100 projects', '5,000 build minutes', '2,500 GB egress', 'Custom domains'], cta: 'Get Ultra', primary: false },
  { name: 'Enterprise', price: '$499', limits: ['9,999 projects', '50,000 build minutes', '25,000 GB egress', 'Custom domains'], cta: 'Get Enterprise', primary: false },
];

export const LandingPricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-end mb-14">
        <div className="lg:col-span-3 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Pricing
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            Simple monthly plans.
          </h2>
        </div>
        <p className="lg:col-span-2 font-body-md text-base text-neutral-400 leading-relaxed">
          Start free. Move up when you need more projects, build minutes or bandwidth.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden">
        <div className="relative aspect-[5/1] bg-black overflow-hidden border-b border-white/10">
          <img src={stepsArt} alt="Four stacks of containers, each one taller than the last" draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-y lg:divide-y-0 divide-white/10">
          {plans.map((p) => (
            <div key={p.name} className="p-8 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-body-md text-xl font-semibold text-[#F5F5F0] flex items-center gap-2">
                  {p.name}
                  {p.primary && <span className="w-2 h-2 rounded-full bg-gold" />}
                </h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="font-body-md text-4xl font-bold text-white">{p.price}</span>
                  <span className="font-mono text-xs text-neutral-500">/mo</span>
                </div>
                <ul className="space-y-3 font-mono text-xs text-neutral-300">
                  {p.limits.map((l) => (
                    <li key={l} className="flex gap-2"><span className="text-gold">✓</span><span>{l}</span></li>
                  ))}
                </ul>
              </div>
              <Link
                to="/signup"
                className={`w-full text-center py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                  p.primary
                    ? 'bg-gold hover:bg-gold-hover text-black'
                    : 'border border-white/10 hover:border-gold text-white hover:text-gold'
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

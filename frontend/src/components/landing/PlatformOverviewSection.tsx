import React from 'react';
import { ShinyText } from '../ui/ShinyText';
import { FeatureCard, SectionHeader } from '../ui/Card';

export const PlatformOverviewSection: React.FC = () => {
  return (
    <section id="features" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-white/10">
      <SectionHeader
        chip="Architectural Superiority"
        title={<ShinyText text="Built for surgical precision." color="#F5F5F0" shineColor="#ffffff" speed={6} delay={12} spread={100} />}
        subtitle="Every primitive in MicrOps is engineered from first principles to eliminate infrastructure friction."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          title="Declarative Mesh"
          text="Define complete Kubernetes topologies, VPC bridges, and ingress routes in a clean, unified declarative specification."
          cta="Explore Specification"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          }
        />
        <FeatureCard
          title="Instant Failover"
          text="Global multi-region synchronizers automatically reroute traffic around network partitions in under 4 milliseconds."
          cta="View Routing Telemetry"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
        <FeatureCard
          title="Zero-Trust Core"
          text="Automated mTLS encryption across pod-to-pod channels with continuous cryptographic verification."
          cta="Security Architecture"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          }
        />
      </div>
    </section>
  );
};

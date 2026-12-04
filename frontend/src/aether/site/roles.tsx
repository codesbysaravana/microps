import Link from "next/link";
import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

// From the repo README: what you can do in MicrOps.
const ROLES = [
  { glyph: "@", role: "Deploy from Git", line: "Paste a repository and branch. MicrOps builds it and runs it on AWS.", href: "/docs" },
  { glyph: "&", role: "Deploy from the CLI", line: "Install microps-cli, log in, link a repo and run microps deploy.", href: "/docs" },
  { glyph: "%", role: "Watch live logs", line: "Build and deploy output streams to your dashboard as it runs.", href: "/#story" },
  { glyph: "#", role: "Diagnose failures", line: "16 built-in rules plus an AI fallback return a likely cause with a confidence score.", href: "/#features" },
  { glyph: "$", role: "Keep secrets safe", line: "Environment variables are encrypted at rest with AES-256-GCM.", href: "/#engine" },
  { glyph: "*", role: "Bring your own cloud", line: "Optionally deploy to your own AWS account with short-lived OIDC credentials.", href: "/integrations" },
];

/** One cell per thing you can do. */
export function Roles() {
  return (
    <section className="py-16 sm:py-24">
      <Scene slot="roles" words="left">
        <Eyebrow>What you can do</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">Six things,</span>
          <span className="block text-ink-subtle">one dashboard.</span>
        </h2>
        <p data-reveal className="mt-6 max-w-[30rem] text-[16px] leading-relaxed text-ink-muted">
          Everything here is in the repo today. Nothing on this list needs a pipeline file or a Terraform module.
        </p>
      </Scene>
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="mt-8 grid overflow-hidden rounded-panel border border-line sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((item) => (
            <Link
              key={item.role}
              href={item.href}
              className="group relative -mb-px -mr-px flex min-h-52 flex-col justify-between border-b border-r border-line bg-surface/50 p-7 backdrop-blur transition-colors hover:bg-surface"
            >
              <div className="flex items-start justify-between">
                <span aria-hidden className="grid size-11 place-items-center rounded-control border border-line-strong font-mono text-[1.3rem] text-brand transition-colors group-hover:border-brand group-hover:bg-brand-soft">
                  {item.glyph}
                </span>
                <span aria-hidden className="font-mono text-[12px] text-ink-subtle transition-transform group-hover:translate-x-1 group-hover:text-brand">
                  →
                </span>
              </div>
              <div>
                <h3 className="mt-10 text-[1.3rem] font-medium tracking-[-0.01em] text-ink">{item.role}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{item.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

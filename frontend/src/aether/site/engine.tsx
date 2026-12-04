"use client";

import { useGSAP } from "@gsap/react";
import { Cloud, Key, Lock, Package } from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Sample events for one build, in the order they happen. No timings: this is an illustration.
const EVENTS = [
  { time: "01", step: "Queued", detail: "Build requested" },
  { time: "02", step: "Cloning", detail: "github.com/acme/storefront, main" },
  { time: "03", step: "Building", detail: "docker build, runtime detected: Node 22" },
  { time: "04", step: "Pushing", detail: "Image pushed to Amazon ECR" },
  { time: "05", step: "Deploying", detail: "Starting tasks on ECS Fargate" },
  { time: "06", step: "Healthy", detail: "Health check passed" },
];

const GUARANTEES = [
  { icon: Cloud, title: "Ephemeral runners", body: "Each build runs on a fresh GitHub Actions runner and is thrown away afterwards." },
  { icon: Package, title: "Per-tenant images", body: "Every tenant gets its own image tags and its own URL." },
  { icon: Key, title: "Short-lived credentials", body: "AWS access goes through OIDC with 15-minute credentials. No stored keys." },
  { icon: Lock, title: "Encrypted variables", body: "Environment variables are encrypted at rest with AES-256-GCM." },
];

// Facts from the README.
const LOAD = [
  { value: "16", label: "built-in failure rules" },
  { value: "15 min", label: "idle before scale to zero" },
  { value: "15 min", label: "OIDC credential lifetime" },
  { value: "2", label: "automatic retries with a fix" },
];

/**
 * Where a build happens and where the app runs: what isolates it, one build
 * streamed step by step (played once when it scrolls in), and a few facts.
 */
export function Engine() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-event]", {
          autoAlpha: 0,
          y: 8,
          duration: 0.35,
          stagger: 0.28,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section id="engine" ref={root} className="scroll-mt-20 py-16 sm:py-24">
      <Scene slot="engine" words="right">
        <Eyebrow>Build and run</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">Your code is built</span>
          <span className="block text-ink-subtle">on a throwaway runner.</span>
        </h2>
        <p data-reveal className="mt-6 max-w-[30rem] text-[16px] leading-relaxed text-ink-muted">
          The build runs on an ephemeral GitHub Actions runner, the image goes to Amazon ECR, and the container runs on ECS Fargate. Each step is streamed back as it happens.
        </p>
      </Scene>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <ul className="grid gap-4 sm:grid-cols-2">
            {GUARANTEES.map((item) => (
              <li key={item.title} data-reveal className="flex flex-col justify-between rounded-panel border border-line bg-surface p-6">
                <item.icon aria-hidden className="size-7 text-brand" />
                <div className="mt-10">
                  <h3 className="text-[1.15rem] font-medium tracking-[-0.01em] text-ink">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div data-theme="dark" className="flex min-w-0 flex-col rounded-panel border border-line bg-surface text-ink">
            <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
              <p className="text-[14px] font-medium">One build, as events</p>
              <span className="rounded-pill border border-line px-2.5 py-0.5 font-mono text-[11.5px] text-ink-muted">sample</span>
            </div>
            <ol aria-label="Events for one build" className="flex-1 px-6 py-5">
              {EVENTS.map((event, index) => (
                <li key={event.step} data-event className="relative flex flex-wrap gap-x-4 pb-5 last:pb-0 sm:flex-nowrap">
                  {index < EVENTS.length - 1 && <span aria-hidden className="absolute bottom-0 left-[5px] top-4 w-px bg-line-strong" />}
                  <span aria-hidden className={cn("mt-1.5 size-[11px] shrink-0 rounded-full", index > 4 ? "bg-success" : "bg-brand")} />
                  <span className="w-24 shrink-0 text-[14px] font-medium">{event.step}</span>
                  <span className="order-last min-w-0 basis-full pl-[27px] text-[14px] text-ink-muted sm:order-none sm:flex-1 sm:basis-auto sm:truncate sm:pl-0">{event.detail}</span>
                  <span className="ml-auto shrink-0 font-mono text-[12px] tabular-nums text-ink-subtle sm:ml-0">{event.time}</span>
                </li>
              ))}
            </ol>
            <div data-event className="m-3 flex items-center justify-between rounded-surface bg-success-soft px-4 py-3 text-success">
              <p className="text-[14.5px] font-medium">✓ Healthy, 2 of 2 tasks</p>
              <p className="font-mono text-[12px] tabular-nums">sample</p>
            </div>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 overflow-hidden rounded-panel border border-line bg-surface lg:grid-cols-4">
          {LOAD.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col-reverse gap-1 px-6 py-7",
                index % 2 === 1 && "border-l border-line",
                index > 1 && "border-t border-line lg:border-t-0",
                index > 0 && "lg:border-l",
              )}
            >
              <dt className="text-[13.5px] text-ink-subtle">{stat.label}</dt>
              <dd className="heading text-[2.2rem] leading-none text-ink sm:text-[2.8rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[13px] text-ink-subtle">
          Figures from the repo README. The build events above are an illustration, not a live run.
        </p>
      </div>
    </section>
  );
}

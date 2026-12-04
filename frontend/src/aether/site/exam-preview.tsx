"use client";

import { Check, CircleNotch, Clock } from "@phosphor-icons/react/ssr";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { LiquidGlass } from "./liquid-glass";

const STEPS = [
  { name: "Clone repository", note: "main" },
  { name: "Detect runtime", note: "Node 22" },
  { name: "Build container image", note: "Dockerfile written for you" },
  { name: "Push to ECR", note: "tagged with the commit" },
  { name: "Deploy to ECS Fargate", note: "behind a load balancer" },
];

const LOG = [
  "Cloning acme/storefront (main)",
  "Detected Node 22, port 3000",
  "Step 4/9 : RUN npm ci",
  "Pushing image to Amazon ECR",
  "Registering task definition",
  "Waiting for health check on /healthz",
];

/**
 * A sample deploy, rebuilt from the real parts of the pipeline view: the steps
 * on the left, the live log on the right. The first time it scrolls into view
 * it plays one run: each step spins, then turns Passed. Sample data, not a
 * live deployment.
 */
export function ExamPreview() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-state=running], [data-state=passed], [data-state=summary], [data-log]", { autoAlpha: 0 });
        gsap.set("[data-row] [data-state=idle]", { autoAlpha: 1 });
        const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
        timeline.to("[data-run]", { scale: 0.94, duration: 0.12, ease: "power2.in" }, 0.6).to("[data-run]", { scale: 1, duration: 0.25, ease: "back.out(3)" });
        STEPS.forEach((_, index) => {
          timeline
            .to(`[data-row='${index}'] [data-state=idle]`, { autoAlpha: 0, duration: 0.1 }, "+=0.1")
            .to(`[data-row='${index}'] [data-state=running]`, { autoAlpha: 1, duration: 0.1 }, "<")
            .to(`[data-log='${index}']`, { autoAlpha: 1, duration: 0.2 }, "<")
            .to(`[data-row='${index}'] [data-state=running]`, { autoAlpha: 0, duration: 0.1 }, "+=0.5")
            .to(`[data-row='${index}'] [data-state=passed]`, { autoAlpha: 1, duration: 0.2 }, "<");
        });
        timeline.to("[data-state=summary]", { autoAlpha: 1, duration: 0.3 }, "+=0.1");
      });
      // Reduced motion: show the finished run.
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-row] [data-state=idle]", { autoAlpha: 0 });
        gsap.set("[data-row] [data-state=passed]", { autoAlpha: 1 });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <LiquidGlass ref={root} strong aria-hidden className="overflow-hidden rounded-panel text-left text-ink shadow-[0_40px_120px_-40px_rgb(0_0_0/0.45)]">
      <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5 text-[13px]">
        <span className="font-semibold">MicrOps</span>
        <span className="text-ink-subtle">/</span>
        <span className="truncate text-ink-muted">acme/storefront</span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-ink-subtle">
          <Clock className="size-3.5" />
          sample run
        </span>
        <span data-run className="whitespace-nowrap rounded-chip bg-brand px-2.5 py-1 text-[12.5px] font-medium text-brand-ink">Deploy</span>
      </div>

      <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        <ol className="divide-y divide-line border-r-0 md:border-r md:border-line">
          {STEPS.map((step, index) => (
            <li key={step.name} data-row={index} className="flex items-center gap-3 px-5 py-3.5 text-[14px]">
              <span className="relative grid size-5 shrink-0 place-items-center">
                <span data-state="idle" className="absolute size-2 rounded-full bg-line-strong" />
                <CircleNotch data-state="running" className="absolute size-4 animate-spin text-brand" />
                <span data-state="passed" className="absolute grid size-5 place-items-center rounded-pill bg-success-soft text-success">
                  <Check className="size-3" />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate">{step.name}</span>
                <span className="block truncate text-[12px] text-ink-subtle">{step.note}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="flex min-w-0 flex-col bg-surface">
          <div className="flex gap-4 border-b border-line px-4 text-[12.5px]">
            <span className="border-b-2 border-line-strong py-2 font-medium">Build logs</span>
            <span className="py-2 text-ink-subtle">Diagnostics</span>
          </div>
          <pre className="flex-1 overflow-hidden px-4 py-4 font-mono text-[11.5px] leading-6 sm:text-[12.5px]">
            {LOG.map((line, index) => (
              <div key={line} data-log={index} className="whitespace-pre text-ink-muted">
                <span className="mr-3 text-ink-subtle/60">{String(index + 1).padStart(2, "0")}</span>
                {line}
              </div>
            ))}
          </pre>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2.5">
            <span data-state="summary" className="text-[13px] font-medium text-success">
              5 of 5 steps passed
            </span>
            <span className="ml-auto whitespace-nowrap text-[12.5px] text-ink-subtle">Sample data</span>
          </div>
        </div>
      </div>
    </LiquidGlass>
  );
}

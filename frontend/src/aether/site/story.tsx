"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Artwork, Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";
import { BuildScreen, DeployScreen, FixScreen, RepoScreen } from "./deploy-screens";

const STEPS = [
  {
    title: "Connect your repo.",
    body: "Pick a GitHub repository and branch, or run microps deploy in your terminal. MicrOps detects the runtime, so there is no pipeline file to write.",
    panel: <RepoScreen />,
  },
  {
    title: "Build and test.",
    body: "Each build runs on an ephemeral GitHub Actions runner. The image is installed, built and tested, and the output streams to your dashboard as it runs.",
    panel: <BuildScreen />,
  },
  {
    title: "Deploy to AWS.",
    body: "The image is pushed to Amazon ECR and runs on ECS Fargate behind a load balancer, at its own URL. Bring Your Own Cloud runs it in your AWS account instead.",
    panel: <DeployScreen />,
  },
  {
    title: "Fix what fails.",
    body: "If a build fails, built-in rules read the log first, with an AI fallback. You get a likely cause and a suggested fix, and can apply it in one click.",
    panel: <FixScreen />,
  },
];

/**
 * The four steps of a deploy told with the scroll: on wide screens the
 * section pins, the step list on the left fills its progress bars, and the
 * panels on the right stack forward in 3D, the passed ones sinking back.
 * Phones and reduced motion get the steps one after another.
 */
export function Story() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const passed = Math.min(Math.max(-box.top, 0), Math.max(travel, 1));
      setProgress((passed / Math.max(travel, 1)) * STEPS.length);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = Math.min(STEPS.length - 1, Math.floor(progress));

  return (
    <div id="story" className="scroll-mt-20 pt-16">
      <Scene slot="story" words="left">
        <Eyebrow>How a deploy runs</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">From a Git repo</span>
          <span className="block text-ink-subtle">to a running service.</span>
        </h2>
      </Scene>
      {/* Pulled up under the heading's picture, so no empty band opens before the steps pin. */}
      <section ref={ref} className="relative lg:-mt-24 lg:h-[320vh]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:sticky lg:top-0 lg:h-svh lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-0">
        <div className="min-w-0">
          <ol className="border-t border-line">
            {STEPS.map((step, index) => {
              const fill = Math.min(Math.max(progress - index, 0), 1);
              const open = index === active;
              return (
                <li key={step.title} className="relative border-b border-line py-5">
                  <h3 className={cn("text-[1.25rem] font-medium tracking-[-0.01em] transition-colors", open ? "text-ink" : "text-ink-subtle")}>{step.title}</h3>
                  <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[0fr]", open && "lg:grid-rows-[1fr]")}>
                    <p className="overflow-hidden pt-2 text-[15px] leading-relaxed text-ink-muted">{step.body}</p>
                  </div>
                  <div className="mt-5 lg:hidden">
                    {step.panel}
                  </div>
                  <span aria-hidden className="absolute -bottom-px left-0 hidden h-px bg-ink lg:block" style={{ width: `${fill * 100}%` }} />
                </li>
              );
            })}
          </ol>
        </div>

        {/* The stage: the lab above, the current screen forward at its foot, passed ones receding behind it. */}
        <div
          aria-hidden
          className="relative hidden h-[36rem] overflow-hidden rounded-panel border border-line bg-canvas [perspective:1600px] lg:block"
        >
          <Artwork slot="stage" className="absolute! inset-x-0 top-0 h-[72%]" imageClassName="object-top" />
          {STEPS.map((step, index) => {
            const behind = index < active;
            const ahead = index > active;
            return (
              <div
                key={step.title}
                className="absolute inset-x-8 bottom-8 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: behind
                    ? `translate3d(0, ${-34 * (active - index)}px, ${-120 * (active - index)}px)`
                    : ahead
                      ? "translate3d(0, 110%, 0) rotateX(-10deg)"
                      : "translate3d(0, 0, 0)",
                  opacity: behind ? Math.max(0, 0.55 - (active - index - 1) * 0.3) : ahead ? 0 : 1,
                  zIndex: index,
                }}
              >
                {step.panel}
              </div>
            );
          })}
        </div>
      </div>
      </section>
    </div>
  );
}

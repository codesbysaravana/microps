import { Broadcast, Cloud, LockKey, MagnifyingGlass, Timer, Wrench } from "@phosphor-icons/react/ssr";
import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

const FEATURES = [
  { icon: MagnifyingGlass, title: "Pre-flight inspection", body: "MicrOps clones the repo, detects the runtime and framework, and suggests a Fargate size with a cost estimate before anything is built." },
  { icon: Cloud, title: "Zero-config builds", body: "It writes the Dockerfile for your runtime, builds the image on an isolated runner and pushes it to Amazon ECR." },
  { icon: Broadcast, title: "Live build logs", body: "Logs stream to your dashboard while the build and deploy run, so you see what happened." },
  { icon: Wrench, title: "One-click fixes", body: "A failed build gets a likely cause and a suggested fix. Apply it and the build retries, up to twice." },
  { icon: Timer, title: "Scale to zero", body: "Idle apps stop their tasks after 15 minutes to save cost. The first request after that is slower." },
  { icon: LockKey, title: "Bring Your Own Cloud", body: "Deploy to your own AWS account through GitHub OIDC, with 15-minute credentials and no stored keys." },
];

/** What the platform takes care of, as one bordered grid of cells. */
export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-16 sm:py-24">
      <Scene slot="features" words="right">
        <Eyebrow>What it handles</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">The parts of deploying</span>
          <span className="block text-ink-subtle">you would rather not write.</span>
        </h2>
      </Scene>
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="mt-8 grid overflow-hidden rounded-panel border border-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="group relative -mb-px -mr-px border-b border-r border-line bg-surface/60 p-8 backdrop-blur transition-colors hover:bg-surface"
            >
              <feature.icon aria-hidden className="size-7 text-brand transition-transform duration-300 group-hover:-translate-y-0.5" />
              <h3 className="mt-8 text-[1.15rem] font-medium tracking-[-0.01em] text-ink">{feature.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

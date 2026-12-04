import { Artwork } from "./artwork";
import { Eyebrow } from "./landing-bits";

const PROMISES = [
  {
    title: "One command.",
    line: "From your terminal, microps deploy asks for the project, repo, branch and port, then starts the build.",
    visual: (
      <p className="font-mono text-[13px] leading-[1.9] text-ink-muted">
        <span className="text-accent">$ </span>
        microps deploy
        <br />
        <span className="text-ink-subtle">? Project name: storefront</span>
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-brand" />
      </p>
    ),
  },
  {
    title: "Live logs.",
    line: "Build and deploy output streams to your dashboard while it runs, so you see what happened.",
    visual: (
      <div className="w-full">
        <div className="flex gap-1.5">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className={index < 6 ? "grid h-9 flex-1 place-items-center rounded-[6px] bg-success-soft text-[12px] text-success" : "h-9 flex-1 rounded-[6px] bg-line"}>
              {index < 6 ? "✓" : ""}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-ink-subtle">sample build, step by step</p>
      </div>
    ),
  },
  {
    title: "Scales to zero.",
    line: "Idle apps stop their tasks after 15 minutes. The first request after that is slower while a task starts.",
    visual: (
      <div>
        <p className="font-mono text-[2.1rem] tabular-nums leading-none text-ink">
          15:00<span className="text-ink-subtle"> idle</span>
        </p>
        <p className="mt-3 text-[13px] text-ink-subtle">then tasks scale down to 0</p>
      </div>
    ),
  },
];

/**
 * What you get, said three ways: one contained dark panel (its own
 * theme scope) with a brand light from above, a small piece of the product
 * over each promise. Nothing runs past the frame.
 */
export function Band() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow>What you get</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">Less to set up,</span>
          <span className="block text-ink-subtle">more to see.</span>
        </h2>

        <div
          data-theme="dark"
          data-reveal
          className="mt-14 grid overflow-hidden rounded-panel border border-line bg-canvas text-ink md:grid-cols-3"
        >
          <Artwork slot="fairness" className="aspect-[2/1] sm:aspect-[3/1] md:col-span-3" imageClassName="object-top" />
          {PROMISES.map((promise) => (
            <div key={promise.title} className="flex flex-col items-center border-t border-line p-8 text-center md:border-l md:first-of-type:border-l-0">
              <div aria-hidden className="flex h-28 w-full items-center justify-center">
                {promise.visual}
              </div>
              <h3 className="mt-6 text-[1.6rem] font-medium tracking-[-0.02em]">{promise.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{promise.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

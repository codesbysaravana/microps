import { Artwork } from "./artwork";
import { Eyebrow } from "./landing-bits";

const MOMENTS = [
  { time: "paste", text: "You paste a GitHub repo and pick a branch, or run microps deploy from your terminal." },
  { time: "inspect", text: "MicrOps clones the repo, detects the runtime and suggests a size, with a cost estimate, before it builds." },
  { time: "build", text: "The image is built on a fresh runner. Logs stream to your dashboard while it runs." },
  { time: "fail", text: "If the build fails, built-in rules and an AI fallback read the log and suggest a fix you can apply in one click." },
  { time: "run", text: "The image goes to Amazon ECR and runs on ECS Fargate behind a load balancer, at its own URL." },
  { time: "idle", text: "After 15 idle minutes the tasks scale to zero. The next request starts one, a little slower." },
];

/** One deploy, told as it happens. */
export function ExamDay() {
  return (
    <section className="py-16 sm:py-24">
      <Artwork slot="examDay" className="mx-auto mb-6 aspect-[2/1] max-w-5xl sm:aspect-[5/2]" imageClassName="object-top" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>A deploy, step by step</Eyebrow>
          <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
            <span className="block text-ink">What a deploy looks like</span>
            <span className="block text-ink-subtle">when nothing goes wrong.</span>
          </h2>
          <p data-reveal className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-ink-muted">
            This is the path from the repo README. The first request after an idle period is slow, and we say so up front.
            </p>
        </div>
        <ol className="relative border-l border-line">
          {MOMENTS.map((moment) => (
            <li key={moment.time} data-reveal className="relative pb-10 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-brand ring-4 ring-canvas" />
              <p className="font-mono text-[13px] text-ink-subtle">{moment.time}</p>
              <p className="mt-1 text-[1.15rem] leading-relaxed text-ink">{moment.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

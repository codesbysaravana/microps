import { CaretDown } from "@phosphor-icons/react/ssr";
import { SITE } from "@/lib/site";
import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

const QUESTIONS = [
  { q: "What does MicrOps do when I paste a repo?", a: "It inspects the repo, builds a container image on an isolated runner, pushes it to Amazon ECR and runs it on ECS Fargate behind a load balancer. Build logs stream to your dashboard while it runs." },
  { q: "Which languages can I deploy?", a: `${SITE.languages.join(", ")}. MicrOps detects the runtime from your repo.` },
  { q: "Can I deploy to my own AWS account?", a: "Yes, through the optional Bring Your Own Cloud mode. It uses GitHub Actions with OIDC, so MicrOps gets short-lived credentials instead of your access keys. By default, apps run on MicrOps's AWS account." },
  { q: "What happens to my app when nobody uses it?", a: "Services that stay idle for 15 minutes scale down to zero tasks to save cost. The first request after that is slower while a task starts again." },
  { q: "What if my build fails?", a: "MicrOps reads the build log, matches it against its built-in rules, falls back to an AI analysis, and suggests a fix with a confidence score. You can apply it in one click and the build retries." },
  { q: "Is it open source?", a: "The code is public on GitHub, but the repo has no license file yet, so we do not call it open source." },
  { q: "Who runs MicrOps?", a: "It is an early project by one developer. Billing and email are not switched on yet." },
];

/** Plain answers to the questions people ask first, as an accordion that works without JavaScript. */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-24">
      <Scene slot="faq" words="left">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">Short answers,</span>
          <span className="block text-ink-subtle">nothing fancy.</span>
        </h2>
      </Scene>
      <div className="mx-auto mt-8 max-w-3xl px-6">
        <div className="border-t border-line">
          {QUESTIONS.map((item) => (
            <details key={item.q} name="faq" data-reveal className="group border-b border-line">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-[1.1rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <CaretDown aria-hidden className="size-4 shrink-0 text-ink-subtle transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Artwork } from "./artwork";
import { Eyebrow, WindowStack } from "./landing-bits";

/** Sample rows, not live data. */
function RepoView() {
  const rows = [
    { name: "storefront", state: "Running", tone: "text-success" },
    { name: "api-gateway", state: "Building", tone: "text-brand" },
    { name: "docs-site", state: "Idle, scaled to zero", tone: "text-ink-muted" },
  ];
  return (
    <ul className="divide-y divide-line text-[13px]">
      {rows.map((row) => (
        <li key={row.name} className="flex items-center justify-between py-2">
          <span className="text-ink">{row.name}</span>
          <span className={row.tone}>{row.state}</span>
        </li>
      ))}
    </ul>
  );
}

function BuildView() {
  return (
    <div className="text-[13px]">
      <p className="text-ink">Size and cost, before the build</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <span className="rounded-chip border border-line px-2 py-1.5 text-ink-muted">Node 22</span>
        <span className="rounded-chip border border-line px-2 py-1.5 text-ink-muted">256 CPU / 512 MB</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-success">
        <span aria-hidden>✓</span> Estimate shown before anything is built
      </p>
    </div>
  );
}

function RunView() {
  return (
    <div className="text-[13px]">
      <p className="flex items-center justify-between text-ink">
        ECS Fargate <span className="text-ink-subtle">behind a load balancer</span>
      </p>
      <div className="mt-3 flex gap-1.5">
        {[0, 1, 2, 3].map((index) => (
          <span key={index} className={index < 2 ? "h-6 flex-1 rounded-[4px] bg-success/20" : "h-6 flex-1 rounded-[4px] bg-line"} />
        ))}
      </div>
      <p className="mt-3 text-ink-muted">Idle apps scale to zero after 15 minutes</p>
    </div>
  );
}

const COLUMNS = [
  {
    titles: ["docs-site", "api-gateway", "Your projects"] as [string, string, string],
    view: <RepoView />,
    title: "For your repo",
    body: "Paste a Git repository and a branch. MicrOps detects the runtime, so there is no pipeline file to write.",
    links: [{ href: "/docs", label: "Read the docs" }],
  },
  {
    titles: ["Diagnosis", "Build logs", "Pre-flight"] as [string, string, string],
    view: <BuildView />,
    title: "For your build",
    body: "See a Fargate size and cost estimate before anything is built. If a build fails, built-in rules and an AI fallback suggest a fix.",
    links: [{ href: "/#features", label: "What it handles" }],
  },
  {
    titles: ["Task 2", "Task 1", "ECS Fargate"] as [string, string, string],
    view: <RunView />,
    title: "For your app",
    body: "Your container runs on AWS Fargate behind a load balancer, with its own URL. Idle apps scale to zero to save cost.",
    links: [{ href: "/#engine", label: "Build and run" }],
  },
];

/** What MicrOps does, as three joined columns, each over a stack of sample windows. */
export function Why() {
  return (
    <section className="py-16 sm:py-24">
      <Artwork slot="why" className="mx-auto mb-6 aspect-[2/1] max-w-5xl sm:aspect-[5/2]" imageClassName="object-top" />
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow>Why MicrOps</Eyebrow>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="heading text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
            <span className="block text-ink">Skip the pipeline setup.</span>
            <span className="block text-ink-subtle">Keep the logs.</span>
          </h2>
          <p data-reveal className="text-[16px] leading-relaxed text-ink-muted">
            MicrOps is an early project. It takes a repo to a running service on AWS, and shows you every step on the way.
            </p>
        </div>

        <div data-reveal className="mt-12 grid overflow-hidden rounded-panel border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-line">
          {COLUMNS.map((column) => (
            <article key={column.title} className="group flex flex-col border-b border-line pt-8 last:border-b-0 md:border-b-0">
              <WindowStack titles={column.titles}>{column.view}</WindowStack>
              <div className="flex flex-1 flex-col px-7 pb-7 pt-10">
                <h3 className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">{column.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">{column.body}</p>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium">
                  {column.links.map((link) => (
                    <Link key={link.label} href={link.href} className="text-ink transition-colors hover:text-brand">
                      {link.label} <span className="text-ink-subtle">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

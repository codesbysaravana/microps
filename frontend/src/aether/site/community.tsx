import { cn } from "@/lib/utils";
import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

// Sample data, never real projects.
const PROJECTS = [
  { name: "storefront", level: "Node 22", state: "Running" },
  { name: "api-gateway", level: "Go 1.23", state: "Running" },
  { name: "ml-service", level: "Python 3.12", state: "Building" },
  { name: "docs-site", level: "Node 22", state: "Idle" },
  { name: "billing-worker", level: "Java 21", state: "Failed" },
];

const STATE: Record<string, string> = {
  Running: "bg-success-soft text-success",
  Building: "bg-warning-soft text-warning",
  Idle: "border border-line text-ink-muted",
  Failed: "bg-danger-soft text-danger",
};

const BARS = [18, 26, 34, 28, 52, 62, 40, 70, 56, 68, 92, 84];

const COMMANDS = [
  { name: "microps login", when: "Sign in" },
  { name: "microps repos", when: "List repos" },
  { name: "microps link", when: "Link a repo" },
  { name: "microps deploy", when: "Deploy" },
];

const PLANS = [
  { name: "Hobby", price: "$0" },
  { name: "Pro", price: "$29" },
  { name: "Ultra", price: "$99" },
  { name: "Enterprise", price: "$499" },
];

function Card({ label, title, body, className, children }: { label: string; title: string; body: string; className?: string; children: React.ReactNode }) {
  return (
    <article data-reveal className={cn("flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-panel border border-line bg-surface p-7", className)}>
      <div>
        <p className="text-[13px] font-medium text-brand">{label}</p>
        <h3 className="mt-3 text-[1.5rem] font-medium tracking-[-0.02em] text-ink">{title}</h3>
        <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-ink-muted">{body}</p>
      </div>
      <div aria-hidden>{children}</div>
    </article>
  );
}

const panel = "divide-y divide-line rounded-control border border-line bg-canvas text-[13.5px]";

/** The dashboard and the plans, each shown as a small sample of the product. */
export function Community() {
  return (
    <section className="py-16 sm:py-24">
      <Scene slot="practice" words="left">
        <Eyebrow>The dashboard</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">Every deploy in one place.</span>
          <span className="block text-ink-subtle">Sample data, real layout.</span>
        </h2>
      </Scene>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mt-8 grid gap-4 lg:grid-cols-6">
          <Card label="Projects" title="Your projects, with their status." body="Each project shows its latest build and whether it is running, building, idle or failed." className="lg:col-span-4">
            <ul className={panel}>
              {PROJECTS.map((project) => (
                <li key={project.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto_5rem]">
                  <span className="truncate text-ink">{project.name}</span>
                  <span className="hidden text-ink-subtle sm:block">{project.level}</span>
                  <span className={cn("justify-self-end rounded-pill px-2.5 py-0.5 text-[12px] font-medium", STATE[project.state])}>{project.state}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card label="Builds" title="See builds over time." body="A sample chart of builds per day." className="lg:col-span-2">
            <div className="flex h-40 items-end gap-1.5 border-b border-line">
              {BARS.map((height, index) => (
                <span key={index} className={cn("flex-1 rounded-t-[4px]", index >= BARS.length - 2 ? "bg-brand" : "bg-brand/30")} style={{ height: `${height}%` }} />
              ))}
            </div>
          </Card>

          <Card label="Command line" title="Deploy from the terminal." body="microps-cli is on npm. It signs in, lists your repos, links one and starts a deploy." className="lg:col-span-3">
            <ul className={panel}>
              {COMMANDS.map((command) => (
                <li key={command.name} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="truncate font-mono text-ink">{command.name}</span>
                  <span className="shrink-0 text-[12px] text-ink-subtle">{command.when}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card label="Plans" title="Four plans in the code." body="Billing is not switched on yet and plan limits are not enforced. These are the seeded plans." className="lg:col-span-3">
            <ul className={panel}>
              {PLANS.map((plan) => (
                <li key={plan.name} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="text-ink">{plan.name}</span>
                  <span className="text-[12px] font-medium text-brand">{plan.price}/mo</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}

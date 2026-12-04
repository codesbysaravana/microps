import { Check } from "@phosphor-icons/react/ssr";

/** Small sample screens for the story. All sample data, not a live deployment. */
const frame = "overflow-hidden rounded-panel border border-line bg-surface text-left shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]";
const bar = "flex items-center gap-2 border-b border-line px-4 py-2.5 text-[12.5px] text-ink-subtle";

export function RepoScreen() {
  return (
    <div className={frame}>
      <div className={bar}>
        <span className="font-medium text-ink">New deployment</span>
        <span className="ml-auto">sample</span>
      </div>
      <div className="space-y-3 p-5 text-[13.5px]">
        {[
          ["Project name", "storefront"],
          ["GitHub repo", "https://github.com/acme/storefront"],
          ["Branch", "main"],
          ["Port", "3000"],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-[12px] text-ink-subtle">{label}</p>
            <p className="mt-1 truncate rounded-chip border border-line bg-canvas px-3 py-2 font-mono text-[12.5px] text-ink">{value}</p>
          </div>
        ))}
        <p className="flex items-center gap-2 pt-1 text-success">
          <Check className="size-3.5" /> Runtime detected: Node 22
        </p>
      </div>
    </div>
  );
}

export function BuildScreen() {
  const lines = ["Step 1/9 : FROM node:22-slim", "Step 4/9 : RUN npm ci", "Step 7/9 : RUN npm run build", "Successfully built image"];
  return (
    <div className={frame}>
      <div className={bar}>
        <span className="font-medium text-ink">Build logs</span>
        <span className="ml-auto">sample</span>
      </div>
      <pre className="px-5 py-4 font-mono text-[12.5px] leading-6 text-ink-muted">
        {lines.map((line, index) => (
          <div key={line}>
            <span className="mr-3 text-ink-subtle/60">{String(index + 1).padStart(2, "0")}</span>
            {line}
          </div>
        ))}
      </pre>
      <p className="border-t border-line px-5 py-3 text-[13px] font-medium text-success">Image built</p>
    </div>
  );
}

export function DeployScreen() {
  const rows = [
    ["Push to ECR", "Passed"],
    ["Register task", "Passed"],
    ["Start 2 tasks on Fargate", "Running"],
  ];
  return (
    <div className={frame}>
      <div className={bar}>
        <span className="font-medium text-ink">Deploy</span>
        <span className="ml-auto">sample</span>
      </div>
      <ul className="divide-y divide-line text-[13.5px]">
        {rows.map(([name, state]) => (
          <li key={name} className="flex items-center justify-between px-5 py-3">
            <span>{name}</span>
            <span className={state === "Passed" ? "text-success" : "text-brand"}>{state}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-5 py-3 font-mono text-[12px] text-ink-subtle">tenant-1-storefront.microps.in</p>
    </div>
  );
}

export function FixScreen() {
  return (
    <div className={frame}>
      <div className={bar}>
        <span className="font-medium text-ink">Failure diagnosis</span>
        <span className="ml-auto">sample</span>
      </div>
      <div className="space-y-3 p-5 text-[13.5px]">
        <p className="rounded-chip border border-line bg-canvas px-3 py-2 font-mono text-[12px] text-danger">npm ERR! ERESOLVE unable to resolve dependency tree</p>
        <p className="text-ink">Likely cause: peer dependency conflict</p>
        <p className="text-ink-muted">Suggested fix: install with --legacy-peer-deps</p>
        <span className="inline-block rounded-chip bg-brand px-3 py-1.5 text-[13px] font-medium text-brand-ink">Apply fix and retry</span>
      </div>
    </div>
  );
}

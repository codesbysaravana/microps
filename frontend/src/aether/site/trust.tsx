import { Scene } from "./artwork";
import { Eyebrow } from "./landing-bits";

// From the README. It also lists known gaps; see the repo.
const CONTROLS = [
  { tag: "AES", title: "Encrypted variables", body: "Environment variables are encrypted at rest with AES-256-GCM." },
  { tag: "OIDC", title: "No stored AWS keys", body: "Bring Your Own Cloud uses GitHub OIDC and 15-minute credentials instead of long-lived access keys." },
  { tag: "ISO", title: "Per-tenant images and URLs", body: "Every tenant gets its own image tags and URL, and builds run on ephemeral runners." },
  { tag: "JWT", title: "Signed-in API", body: "The API uses JWT bearer authentication, with helmet headers and rate limiting on the server." },
  { tag: "WH", title: "Verified billing webhooks", body: "The Stripe webhook checks signatures. Stripe is not switched on for the live instance yet." },
  { tag: "OSS", title: "Public code", body: "You can read the source, including the list of known issues, in the repository README." },
];

/** The security underneath, as tagged cells. */
export function Trust() {
  return (
    <section className="py-16 sm:py-24">
      <Scene slot="security" words="left">
        <Eyebrow>Security today</Eyebrow>
        <h2 className="heading mt-5 text-[2.5rem] leading-[1.04] sm:text-[3.5rem]">
          <span className="block text-ink">What it does today,</span>
          <span className="block text-ink-subtle">in plain terms.</span>
        </h2>
        <p data-reveal className="mt-6 max-w-[30rem] text-[16px] leading-relaxed text-ink-muted">
          This is a short list of what is in the code now, not a certification. The README lists the known gaps too.{" "}
          <a href="https://github.com/codesbysaravana/microps" className="text-ink underline decoration-brand underline-offset-4 hover:text-brand">
            Read it on GitHub
          </a>
        </p>
      </Scene>
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="mt-8 grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {CONTROLS.map((control) => (
            <article key={control.tag} className="bg-canvas p-7 transition-colors hover:bg-surface">
              <span className="inline-block rounded-chip border border-brand/40 bg-brand-soft px-2 py-0.5 font-mono text-[11px] tracking-[0.08em] text-brand">
                {control.tag}
              </span>
              <h3 className="mt-6 text-[1.15rem] font-medium tracking-[-0.01em] text-ink">{control.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{control.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

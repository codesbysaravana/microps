import Link from "next/link";
import { LogoMark } from '../../components/ui/LogoMark';

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#story", label: "How a deploy runs" },
      { href: "/#features", label: "What it handles" },
      { href: "/#faq", label: "Questions" },
      { href: "/login", label: "Sign in" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/integrations", label: "Integrations" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
  {
    title: "Code",
    links: [
      { href: "https://github.com/codesbysaravana/microps", label: "Source on GitHub" },
      { href: "https://www.npmjs.com/package/microps-cli", label: "CLI on npm" },
    ],
  },
  {
    title: "Legal",
    links: [{ href: "/policy", label: "Privacy and terms" }],
  },
];

/**
 * The site-wide footer: link columns and the operator line. Compact keeps one
 * quiet row for the app.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-4 lg:grid-cols-[1.7fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <LogoMark size={24} className="shrink-0" />
              <span className="text-[18px] font-semibold tracking-[-0.01em] text-ink">MicrOps</span>
            </Link>
            <p className="mt-4 max-w-[28ch] text-[15px] leading-relaxed text-ink-muted">Paste a Git repo. MicrOps builds it and runs it on AWS.</p>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[14px] font-medium text-ink">{column.title}</p>
              <ul className="mt-5 space-y-3 text-[14px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-line py-6 text-[13px] text-ink-subtle">
          © {year} MicrOps. Contact: contact@microps.in
        </p>
      </div>
      <Wordmark />
    </footer>
  );
}

/**
 * The full lockup, mark and name, across the page's content width, sinking
 * into the foot of the page: white at the top, gone before its baseline. SVG,
 * so it is sharp at any width.
 */
function Wordmark() {
  return (
    <div aria-hidden className="pointer-events-none mx-auto max-w-6xl select-none px-6 pt-6">
      <svg viewBox="0 0 1104 128" className="block w-full">
        <defs>
          <linearGradient id="wordmark-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="132">
            <stop offset="0" stopColor="var(--ink)" stopOpacity="0.85" />
            <stop offset="0.55" stopColor="var(--ink)" stopOpacity="0.34" />
            <stop offset="0.95" stopColor="var(--ink)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wordmark-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="132">
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0.9" />
            <stop offset="0.55" stopColor="var(--brand)" stopOpacity="0.36" />
            <stop offset="0.95" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="4" y="30" width="96" height="96" rx="22" fill="url(#wordmark-gold)" />
        <text
          x="130"
          y="137"
          textLength="972"
          lengthAdjust="spacing"
          fill="url(#wordmark-ink)"
          style={{ font: "700 178px var(--font-sans)", letterSpacing: "-0.045em" }}
        >
          MicrOps
        </text>
      </svg>
    </div>
  );
}

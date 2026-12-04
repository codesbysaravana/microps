import { Footer } from "./site/footer";
import { Navbar } from "./site/navbar";
import { SiteMotion } from "./site/site-motion";
import { SmoothScroll } from "./site/smooth-scroll";

/** Shell for the public pages: a floating header, the content, the full footer. Always dark. */
export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <div data-theme="dark" data-force-dark className="ascii relative flex min-h-dvh flex-col bg-canvas text-ink">
        <Navbar />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
        <SiteMotion />
      </div>
    </SmoothScroll>
  );
}

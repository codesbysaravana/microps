import { Band } from "./site/band";
import { Closing } from "./site/closing";
import { Community } from "./site/community";
import { Engine } from "./site/engine";
import { ExamDay } from "./site/exam-day";
import { Faq } from "./site/faq";
import { Features } from "./site/features";
import { Hero } from "./site/hero";
import { Frame, Rule } from "./site/landing-bits";
import { Roles } from "./site/roles";
import { Story } from "./site/story";
import { Trust } from "./site/trust";
import { Why } from "./site/why";

/** The MicrOps landing page, in AetherCode's section order. */
export function AetherLanding() {
  return (
    <div className="relative">
      <Frame />
      <Hero />
      <Why />
      <Rule />
      <Story />
      <Rule />
      <Band />
      <Rule />
      <Roles />
      <Rule />
      <Features />
      <Rule />
      <Community />
      <Rule />
      <Engine />
      <Rule />
      <Trust />
      <Rule />
      <ExamDay />
      <Rule />
      <Faq />
      <Rule />
      <Closing />
    </div>
  );
}

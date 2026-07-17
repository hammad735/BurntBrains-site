import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

const SECTION_EXIT_DEFAULTS = {
  start: "bottom 90%",
  end: "bottom 20%",
};

interface SectionExitOptions {
  trigger: Element;
  targets?: gsap.TweenTarget;
  start?: string;
  end?: string;
}

export function useSectionExit({ trigger, targets, start, end }: SectionExitOptions) {
  if (prefersReducedMotion()) return () => {};

  const tween = gsap.to(targets ?? trigger, {
    opacity: 0.15,
    yPercent: -8,
    ease: "none",
    scrollTrigger: {
      trigger,
      start: start ?? SECTION_EXIT_DEFAULTS.start,
      end: end ?? SECTION_EXIT_DEFAULTS.end,
      scrub: true,
    },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

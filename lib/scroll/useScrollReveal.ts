import gsap from "gsap";
import { SCROLL_REVEAL_DEFAULTS } from "./scrollTriggers";
import { motionDuration } from "@/lib/motion/reducedMotion";

interface ScrollRevealOptions {
  trigger: Element;
  targets?: gsap.TweenTarget;
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  start?: string;
  toggleActions?: string;
  stagger?: number;
}

export function useScrollReveal({ trigger, targets, from, to, start, toggleActions, stagger }: ScrollRevealOptions) {
  const duration = motionDuration(typeof to.duration === "number" ? to.duration : 1);

  const tween = gsap.fromTo(targets ?? trigger, from, {
    ...to,
    duration,
    stagger: stagger !== undefined ? motionDuration(stagger) : undefined,
    scrollTrigger: {
      trigger,
      start: start ?? SCROLL_REVEAL_DEFAULTS.start,
      toggleActions: toggleActions ?? SCROLL_REVEAL_DEFAULTS.toggleActions,
    },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

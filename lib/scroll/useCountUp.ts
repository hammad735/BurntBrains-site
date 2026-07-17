import gsap from "gsap";
import type { ScrollTrigger } from "./scrollTriggers";
import { motionDuration } from "@/lib/motion/reducedMotion";

interface CountUpOptions {
  from?: number;
  to: number;
  duration?: number;
  delay?: number;
  onUpdate: (value: number) => void;
  scrollTrigger?: ScrollTrigger.Vars;
}

export function useCountUp({ from = 0, to, duration = 1.5, delay = 0, onUpdate, scrollTrigger }: CountUpOptions) {
  const proxy = { value: from };

  const tween = gsap.to(proxy, {
    value: to,
    duration: motionDuration(duration),
    delay,
    snap: { value: 1 },
    ease: "power1.out",
    onUpdate: () => onUpdate(Math.round(proxy.value)),
    scrollTrigger,
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

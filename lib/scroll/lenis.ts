import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "./scrollTriggers";

let lenis: Lenis | null = null;

export function getLenis(): Lenis {
  if (lenis) return lenis;

  lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

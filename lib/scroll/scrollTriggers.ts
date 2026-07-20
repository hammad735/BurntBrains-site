import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Explosive-start, soft-stop curve — cubic-bezier(0.05, 0.9, 0.1, 1) as an SVG bezier path.
CustomEase.create("flareUnfold", "M0,0 C0.05,0.9 0.1,1 1,1");

export { ScrollTrigger };
export const FLARE_UNFOLD_EASE = "flareUnfold";

export const SCROLL_REVEAL_DEFAULTS = {
  start: "top 80%",
  toggleActions: "play none none reverse",
} as const;

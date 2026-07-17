import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { ScrollTrigger };

export const SCROLL_REVEAL_DEFAULTS = {
  start: "top 80%",
  toggleActions: "play none none reverse",
} as const;

import gsap from "gsap";
import "@/lib/scroll/scrollTriggers";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

interface TypewriterRevealOptions {
  heading: HTMLElement;
  charClassName: string;
  cursorClassName: string;
  cursorBlinkClassName: string;
  start?: string;
  stagger?: number;
}

export function useTypewriterReveal({
  heading,
  charClassName,
  cursorClassName,
  cursorBlinkClassName,
  start,
  stagger,
}: TypewriterRevealOptions) {
  if (prefersReducedMotion()) return () => {};

  const text = heading.textContent ?? "";
  // Real spaces (not &nbsp;) so the browser still wraps at word boundaries;
  // charClassName must stay inline (not inline-block) or every letter becomes
  // its own atomic box and the line can break mid-word instead of at spaces.
  const charMarkup = text
    .split("")
    .map((char) => `<span class="${charClassName}">${char}</span>`)
    .join("");
  heading.innerHTML = `${charMarkup}<span class="${cursorClassName}" aria-hidden="true">|</span>`;

  const chars = heading.querySelectorAll(`.${charClassName}`);
  const cursor = heading.querySelector(`.${cursorClassName}`);

  const tween = gsap.fromTo(
    chars,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.01,
      stagger: stagger ?? 0.045,
      ease: "none",
      scrollTrigger: {
        trigger: heading,
        start: start ?? "top 90%",
        toggleActions: "play none none none",
        once: true,
      },
      onComplete: () => cursor?.classList.add(cursorBlinkClassName),
    }
  );

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

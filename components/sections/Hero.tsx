"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Hero.module.css";
import { getLenis } from "@/lib/scroll/lenis";
import { motionDuration } from "@/lib/motion/reducedMotion";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Lazily instantiates the app-wide Lenis singleton on first mount (Hero is always first).
    getLenis();

    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const lines = [line1Ref.current, line2Ref.current].filter((el): el is HTMLSpanElement => el !== null);

    const tl = gsap.timeline();
    tl.from(eyebrowRef.current, { y: 20, opacity: 0, duration: motionDuration(0.6) })
      .from(
        lines,
        { yPercent: 110, opacity: 0, duration: motionDuration(1), ease: "power4.out", stagger: motionDuration(0.1) },
        "-=0.2"
      )
      .from(ctaRef.current, { opacity: 0, duration: motionDuration(0.5) }, "-=0.1");

    // The hero's own scroll parallax doubles as its page-out cue, so it skips the shared
    // useSectionExit hook (both would fight over the same yPercent property).
    const parallax = gsap.to(content, {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.kill();
      parallax.scrollTrigger?.kill();
      parallax.kill();
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className={styles.section}>
      <div ref={contentRef} className={styles.content}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Est. 2012
        </p>
        <h1 className={styles.headline}>
          <span className={styles.lineWrap}>
            <span ref={line1Ref} className={styles.line}>
              Streamline the process.
            </span>
          </span>
          <span className={styles.lineWrap}>
            <span ref={line2Ref} className={styles.line}>
              Accelerate the growth.
            </span>
          </span>
        </h1>
        <p className={styles.supporting}>
          We modernize legacy infrastructures to unlock speed, minimize overhead, and optimize operational efficiency
        </p>
        <a ref={ctaRef} href="#about" className={styles.cta}>
          Enter the field
        </a>
      </div>
    </section>
  );
}

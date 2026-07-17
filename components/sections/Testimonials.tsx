"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./Testimonials.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { motionDuration } from "@/lib/motion/reducedMotion";

const TESTIMONIALS = [
  {
    quote: "They shipped something quiet and exact instead of loud and forgettable — exactly what we asked for.",
    name: "Jae Torrino",
    role: "VP Product, Nova",
  },
  {
    quote: "The handoff was the smoothest we've had with an outside studio. Nothing got lost in translation.",
    name: "Sam Delacroix",
    role: "Eng Director, Ridge",
  },
  {
    quote: "Every review cycle felt like they'd already anticipated the question we were about to ask.",
    name: "Iona Marsh",
    role: "Head of Design, Kepler",
  },
  {
    quote: "We came in wanting a facelift and left with a system our team still builds on a year later.",
    name: "Devon Okafor",
    role: "Founder, Halo",
  },
  {
    quote: "Fast without feeling rushed — the kind of pace that only comes from actually knowing the craft.",
    name: "Priya Nathwani",
    role: "COO, Vantage",
  },
  {
    quote: "They pushed back on scope when it mattered, which saved us from ourselves more than once.",
    name: "Leo Farrant",
    role: "CTO, Odyssey",
  },
];

const TOTAL = TESTIMONIALS.length;

function shortestOffset(index: number, active: number): number {
  let diff = index - active;
  if (diff > TOTAL / 2) diff -= TOTAL;
  if (diff < -TOTAL / 2) diff += TOTAL;
  return diff;
}

function targetFor(offset: number) {
  if (offset === 0) return { xPercent: -50, rotateY: 0, z: 0, scale: 1, opacity: 1, zIndex: 30 };
  if (offset === -1) return { xPercent: -115, rotateY: 35, z: -100, scale: 0.82, opacity: 1, zIndex: 20 };
  if (offset === 1) return { xPercent: 15, rotateY: -35, z: -100, scale: 0.82, opacity: 1, zIndex: 20 };
  return {
    xPercent: offset < 0 ? -160 : 80,
    rotateY: offset < 0 ? 50 : -50,
    z: -220,
    scale: 0.7,
    opacity: 0,
    zIndex: 0,
  };
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: section,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeadline = useScrollReveal({
      trigger: section,
      targets: headlineRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 85%",
    });

    return () => {
      stopEyebrow();
      stopHeadline();
    };
  }, []);

  useEffect(() => {
    const tweens = cardRefs.current.map((card, i) => {
      if (!card) return undefined;
      const offset = shortestOffset(i, activeIndex);
      return gsap.to(card, {
        ...targetFor(offset),
        duration: motionDuration(0.7),
        ease: "back.out(1.4)",
        overwrite: "auto",
      });
    });

    return () => {
      tweens.forEach((tween) => tween?.kill());
    };
  }, [activeIndex]);

  const goTo = (delta: number) => {
    setActiveIndex((current) => (current + delta + TOTAL) % TOTAL);
  };

  return (
    <section id="testimonials" ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Testimonials
        </p>
        <h2 ref={headlineRef} className={styles.headline}>
          What clients say when the project&rsquo;s over.
        </h2>
      </div>
      <div className={styles.stage}>
        <div className={styles.track}>
          {TESTIMONIALS.map((testimonial, i) => (
            <div
              key={testimonial.name}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`${styles.card} ${i === activeIndex ? styles.cardActive : ""}`}
            >
              <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
              <div className={styles.byline}>
                <span className={styles.name}>{testimonial.name}</span>
                <span className={styles.role}>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.chevron} onClick={() => goTo(-1)} aria-label="Previous testimonial">
          ‹
        </button>
        <button type="button" className={styles.chevron} onClick={() => goTo(1)} aria-label="Next testimonial">
          ›
        </button>
      </div>
    </section>
  );
}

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
// xPercent spacing between neighboring cards, tuned to the card width/gap ratio in the CSS.
const STEP = 112;

function shortestOffset(index: number, active: number): number {
  let diff = index - active;
  if (diff > TOTAL / 2) diff -= TOTAL;
  if (diff < -TOTAL / 2) diff += TOTAL;
  return diff;
}

function targetFor(offset: number) {
  const abs = Math.abs(offset);
  const xPercent = -50 + offset * STEP;
  if (abs === 0) return { xPercent, yPercent: -50, scale: 1.06, opacity: 1, zIndex: 30 };
  if (abs === 1) return { xPercent, yPercent: -50, scale: 0.8, opacity: 0.5, zIndex: 20 };
  if (abs === 2) return { xPercent, yPercent: -50, scale: 0.66, opacity: 0.2, zIndex: 10 };
  return { xPercent, yPercent: -50, scale: 0.58, opacity: 0, zIndex: 0 };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const captionRef = useRef<HTMLDivElement>(null);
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
      toggleActions: "play none none none",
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
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    const captionTween = captionRef.current
      ? gsap.fromTo(
          captionRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: motionDuration(0.5), ease: "power2.out", overwrite: "auto" }
        )
      : undefined;

    return () => {
      tweens.forEach((tween) => tween?.kill());
      captionTween?.kill();
    };
  }, [activeIndex]);

  const goTo = (delta: number) => {
    setActiveIndex((current) => (current + delta + TOTAL) % TOTAL);
  };

  const active = TESTIMONIALS[activeIndex];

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
        <div className={styles.floorGlow} aria-hidden="true" />

        <button
          type="button"
          className={`${styles.chevron} ${styles.chevronLeft}`}
          onClick={() => goTo(-1)}
          aria-label="Previous testimonial"
        >
          ‹
        </button>

        <div className={styles.viewport}>
          <div className={styles.track}>
            {TESTIMONIALS.map((testimonial, i) => (
              <div
                key={testimonial.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={styles.cardWrap}
              >
                <p className={`${styles.cardLabel} ${i === activeIndex ? styles.cardLabelActive : ""}`}>
                  {testimonial.name}
                </p>
                <div
                  className={`${styles.card} ${i === activeIndex ? styles.cardActive : ""}`}
                  onClick={() => setActiveIndex(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setActiveIndex(i);
                  }}
                >
                  <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
                  <span className={styles.role}>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`${styles.chevron} ${styles.chevronRight}`}
          onClick={() => goTo(1)}
          aria-label="Next testimonial"
        >
          ›
        </button>
      </div>

      <div className={styles.footer}>
        <span className={styles.counter}>
          {pad(activeIndex + 1)} / {pad(TOTAL)}
        </span>
        <div ref={captionRef} className={styles.caption}>
          <h3 className={styles.captionName}>{active.name}</h3>
          <p className={styles.captionRole}>{active.role}</p>
        </div>
        <div className={styles.dots}>
          {TESTIMONIALS.map((testimonial, i) => (
            <button
              key={testimonial.name}
              type="button"
              className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to testimonial from ${testimonial.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

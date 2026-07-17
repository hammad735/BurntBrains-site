"use client";

import { useEffect, useRef } from "react";
import styles from "./Impact.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useCountUp } from "@/lib/scroll/useCountUp";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

const STATS = [
  { target: 12, suffix: "+", label: "Years of Experience", position: styles.pos1 },
  { target: 250, suffix: "+", label: "No. of Clients", position: styles.pos2 },
  { target: 80, suffix: "+", label: "Resources", position: styles.pos3 },
  { target: 15, suffix: "+", label: "Global Connections", position: styles.pos4 },
];

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const valueRefs = useRef<Array<HTMLHeadingElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const textContainer = textContainerRef.current;
    const statsGrid = statsRef.current;
    if (!section || !textContainer || !statsGrid || prefersReducedMotion()) return;

    const cleanups: Array<() => void> = [];

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopText = useScrollReveal({
      trigger: section,
      targets: [headlineRef.current, bodyRef.current],
      from: { x: 100, opacity: 0 },
      to: { x: 0, opacity: 1, duration: 1.4, ease: "power4.out" },
      start: "top 75%",
      toggleActions: "play none none none",
      stagger: 0.2,
    });
    cleanups.push(stopText);

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopCards = useScrollReveal({
      trigger: section,
      targets: statsGrid.children,
      from: { y: 40, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.2)" },
      start: "top 70%",
      toggleActions: "play none none none",
      stagger: 0.15,
    });
    cleanups.push(stopCards);

    STATS.forEach((stat, index) => {
      const el = valueRefs.current[index];
      if (!el) return;
      el.textContent = `0${stat.suffix}`;

      // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
      const stopCounter = useCountUp({
        to: stat.target,
        duration: 1.5,
        delay: 0.3,
        onUpdate: (value) => {
          el.textContent = `${value}${stat.suffix}`;
        },
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
      cleanups.push(stopCounter);
    });

    return () => cleanups.forEach((stop) => stop());
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="impact">
      <div className={styles.container}>
        <div ref={statsRef} className={styles.statsGrid}>
          {STATS.map((stat, idx) => (
            <div key={stat.label} className={`${styles.statCard} ${stat.position}`}>
              <div className={styles.glowDot} />
              <h3
                ref={(el) => {
                  valueRefs.current[idx] = el;
                }}
                className={styles.statValue}
              >
                {stat.target}
                {stat.suffix}
              </h3>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div ref={textContainerRef} className={styles.contentSide}>
          <h2 ref={headlineRef} className={styles.headline}>
            Building Digital Infrastructure with Global Scale
          </h2>
          <p ref={bodyRef} className={styles.bodyText}>
            We design, optimize, and scale architecture for businesses that demand continuous
            operations. From customized CRM implementations to production-ready enterprise
            backends, our engineers bridge the gap between complex structural integrations and
            intuitive user efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}

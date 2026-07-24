"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./PardotServices.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useTypewriterReveal } from "@/lib/motion/useTypewriterReveal";
import { motionDuration } from "@/lib/motion/reducedMotion";
import { servicesData } from "@/data/services";

const SERVICES = servicesData.pardot.services;

export default function PardotServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    const headline = headlineRef.current;
    if (!section || !list || !headline) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: section,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeadline = useTypewriterReveal({
      heading: headline,
      charClassName: styles.charSpan,
      cursorClassName: styles.cursor,
      cursorBlinkClassName: styles.cursorBlink,
      start: "top 85%",
    });

    const rowTimelines = Array.from(list.children).flatMap((row) => {
      const leftCol = row.querySelector<HTMLElement>(`.${styles.leftColumn}`);
      const rightCard = row.querySelector<HTMLElement>(`.${styles.rightCard}`);
      if (!leftCol || !rightCard) return [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.fromTo(
        leftCol,
        { opacity: 0, x: -70, filter: "blur(8px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: motionDuration(1.8), ease: "expo.out" }
      );
      tl.fromTo(
        rightCard,
        { opacity: 0, x: 70, filter: "blur(8px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: motionDuration(2), ease: "expo.out" },
        "-=1.4"
      );

      return [tl];
    });

    return () => {
      stopEyebrow();
      stopHeadline();
      rowTimelines.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Salesforce
        </p>
        <h1 ref={headlineRef} className={styles.headline}>
          SalesForce Pardot
        </h1>
        <p className={styles.subDescription}>
          Automate and optimize your B2B marketing campaigns with Salesforce Pardot integrations.
        </p>
      </div>

      <div ref={listRef} className={styles.list}>
        {SERVICES.map((service) => (
          <div key={service.id} className={styles.row}>
            <div className={styles.leftColumn}>
              <h3 className={styles.rowTitle}>{service.title}</h3>
              <span className={styles.tag}>What you will get</span>
            </div>

            <div className={styles.rightCard}>
              <div className={styles.card}>
                <div className={styles.scope}>
                  <span className={styles.label}>Functional Scope</span>
                  <p className={styles.description}>{service.description}</p>
                </div>
                <div className={styles.elements}>
                  <span className={styles.label}>Execution Elements</span>
                  <ul className={styles.points}>
                    {service.points.map((point) => (
                      <li key={point} className={styles.point}>
                        <span className={styles.bullet}>&#9670;</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

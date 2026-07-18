"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "@/lib/scroll/scrollTriggers";
import styles from "./EcosystemServices.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useTypewriterReveal } from "@/lib/motion/useTypewriterReveal";
import { motionDuration } from "@/lib/motion/reducedMotion";

const SALESFORCE_DATA = [
  {
    id: "sf-1",
    title: "Sales Cloud",
    description: "Manage sales processes and close deals efficiently.",
    points: ["Lead management", "Opportunity tracking", "Reports & dashboards", "Sales automation"],
  },
  {
    id: "sf-2",
    title: "Service Cloud",
    description: "Deliver exceptional customer support with automation and AI.",
    points: ["Case management", "Knowledge base", "Omnichannel support", "AI-powered recommendations"],
  },
  {
    id: "sf-3",
    title: "Marketing Cloud",
    description: "Automate and personalize marketing campaigns.",
    points: ["Email campaigns", "Customer journeys", "Social media marketing", "Analytics"],
  },
];

export default function SalesforceServices() {
  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const listContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    const list = listContainerRef.current;
    if (!container || !heading || !list) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: container,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeading = useTypewriterReveal({
      heading,
      charClassName: styles.charSpan,
      cursorClassName: styles.cursor,
      cursorBlinkClassName: styles.cursorBlink,
    });

    // Velocity-Curved Row Transitions
    const rowTimelines = Array.from(list.children).flatMap((row) => {
      const leftCol = row.querySelector<HTMLElement>(`.${styles.leftColumn}`);
      const rightCard = row.querySelector<HTMLElement>(`.${styles.rightCard}`);
      if (!leftCol || !rightCard) return [];

      const tl = gsap.timeline({
        scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none", once: true },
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
      stopHeading();
      rowTimelines.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    };
  }, []);

  return (
    <section ref={containerRef} className={styles.sectionContainer}>
      <div className={styles.maxContainer}>
        <div className={styles.headingBorderWrapper}>
          <p ref={eyebrowRef} className={styles.eyebrow}>
            Salesforce
          </p>
          <h2 ref={headingRef} className={styles.mainTitle}>
            Salesforce Cloud Suite
          </h2>
        </div>
        <div ref={listContainerRef} className={styles.listContainer}>
          {SALESFORCE_DATA.map((service) => (
            <div key={service.id} className={styles.linearServiceRow}>
              <div className={styles.leftColumn}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <div className={styles.badgeWrapper}>
                  <span className={styles.valueBadge}>What You Will Get</span>
                </div>
              </div>
              <div className={styles.rightCard}>
                <div className={styles.mergedDeliveryCard}>
                  <div className={styles.innerBlock}>
                    <span className={styles.metaLabel}>Functional Scope</span>
                    <p className={styles.descriptionText}>{service.description}</p>
                  </div>
                  <div className={styles.innerBlock}>
                    <span className={styles.metaLabel}>Execution Elements</span>
                    <ul className={styles.featuresList}>
                      {service.points.map((point) => (
                        <li key={point} className={styles.featureItem}>
                          <span className={styles.accentDiamond}>&#9670;</span>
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
      </div>
    </section>
  );
}

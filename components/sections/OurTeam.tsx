"use client";

import { useEffect, useRef } from "react";
import styles from "./OurTeam.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useSectionExit } from "@/lib/scroll/useSectionExit";

const TEAM = [
  { name: "Rae Solberg", role: "Studio Lead" },
  { name: "Marcus Oyelaran", role: "Design Director" },
  { name: "Priya Ashcombe", role: "Engineering Lead" },
  { name: "Dev Whitlock", role: "Motion Designer" },
];

function monogramFor(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");
}

export default function OurTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (!section || cards.length === 0) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeadline = useScrollReveal({
      trigger: section,
      targets: headlineRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopGrid = useScrollReveal({
      trigger: section,
      targets: cards,
      from: { y: 60, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.7 },
      start: "top 80%",
      stagger: 0.15,
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopExit = useSectionExit({ trigger: section });

    return () => {
      stopHeadline();
      stopGrid();
      stopExit();
    };
  }, []);

  return (
    <section id="team" ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Our team</p>
        <h2 ref={headlineRef} className={styles.headline}>
          Different skills. One standard.
        </h2>
      </div>
      <div className={styles.grid}>
        {TEAM.map((member, i) => (
          <div
            key={member.name}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={styles.card}
          >
            <div className={styles.portrait}>
              <span className={styles.monogram}>{monogramFor(member.name)}</span>
            </div>
            <p className={styles.name}>{member.name}</p>
            <p className={styles.role}>{member.role}</p>
          </div>
        ))}
      </div>
      <a href="/team" className={styles.seeAll}>
        See all <span className={styles.arrow}>&rarr;</span>
      </a>
    </section>
  );
}

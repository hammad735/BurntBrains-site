"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./OurTeam.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useSectionExit } from "@/lib/scroll/useSectionExit";
import { ScrollTrigger, FLARE_UNFOLD_EASE } from "@/lib/scroll/scrollTriggers";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FEATURED_TEAM_MEMBERS } from "@/lib/data/team";
import {
  TEAM_CARD_CLIP_HIDDEN,
  TEAM_CARD_CLIP_VISIBLE,
  TEAM_CARD_UNFOLD_DURATION,
  TEAM_CARD_STAGGER,
} from "@/lib/motion/teamCardUnfold";

export default function OurTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const portraitRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
    const portraits = portraitRefs.current.filter((el): el is HTMLDivElement => el !== null);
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
    const stopPortraits = useScrollReveal({
      trigger: section,
      targets: portraits,
      from: { clipPath: TEAM_CARD_CLIP_HIDDEN },
      to: { clipPath: TEAM_CARD_CLIP_VISIBLE, duration: TEAM_CARD_UNFOLD_DURATION, ease: FLARE_UNFOLD_EASE },
      start: "top 80%",
      stagger: TEAM_CARD_STAGGER,
    });

    const glowTrigger = prefersReducedMotion()
      ? undefined
      : ScrollTrigger.create({
          trigger: section,
          start: "top 80%",
          onEnter: () => cards.forEach((el) => el.classList.add(styles.revealed)),
          onEnterBack: () => cards.forEach((el) => el.classList.add(styles.revealed)),
          onLeave: () => cards.forEach((el) => el.classList.remove(styles.revealed)),
          onLeaveBack: () => cards.forEach((el) => el.classList.remove(styles.revealed)),
        });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopExit = useSectionExit({ trigger: section });

    return () => {
      stopHeadline();
      stopGrid();
      stopPortraits();
      glowTrigger?.kill();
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
        {FEATURED_TEAM_MEMBERS.map((member, i) => (
          <div
            key={member.name}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={styles.card}
            style={{ "--stagger-index": i } as CSSProperties}
          >
            <div
              ref={(el) => {
                portraitRefs.current[i] = el;
              }}
              className={styles.portrait}
            >
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
                className={styles.portraitImage}
              />
              <div className={styles.ambientGlow} />
              <div className={styles.brightnessFlare} />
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

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import styles from "./Certifications.module.css";
import { useSectionExit } from "@/lib/scroll/useSectionExit";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

const CERTIFICATIONS = [
  { slug: "administrator", label: "Administrator", position: styles.pos1 },
  { slug: "app_builder", label: "App Builder", position: styles.pos2 },
  { slug: "associate", label: "Associate", position: styles.pos3 },
  { slug: "developer_1", label: "Developer I", position: styles.pos4 },
  { slug: "developer_2", label: "Developer II", position: styles.pos5 },
  { slug: "professional", label: "Professional", position: styles.pos6 },
];

// Unique fly-in vector per grid slot: top/left cards enter from the left,
// middle cards splatter in from dead-center top/bottom, right cards enter
// from the right — mirrors the card's final corner so the grid "assembles".
// `position` places the tween on the shared scrubbed timeline (see below), not a real-time delay.
const ENTRY_VECTORS: Array<gsap.TweenVars & { position: number }> = [
  { x: -240, y: -130, rotate: -10, duration: 0.35, position: 0, ease: "power2.out" }, // pos1 top-left
  { x: -260, y: 140, rotate: 8, duration: 0.35, position: 0.55, ease: "back.out(0.7)" }, // pos2 bottom-left
  { x: 0, y: -340, rotate: -5, duration: 0.35, position: 0.28, ease: "back.out(0.7)" }, // pos3 top-center
  { x: 0, y: 340, rotate: 5, duration: 0.35, position: 0.85, ease: "power2.out" }, // pos4 bottom-center
  { x: 250, y: -150, rotate: 9, duration: 0.35, position: 0.12, ease: "back.out(0.7)" }, // pos5 top-right
  { x: 270, y: 150, rotate: -7, duration: 0.35, position: 0.68, ease: "power2.out" }, // pos6 bottom-right
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (!section || !canvas || cards.length === 0 || prefersReducedMotion()) return;

    const cleanups: Array<() => void> = [];

    // Scrubbed tween tied directly to the scroll position of the element it reveals — not the
    // section as a whole, since the card grid sits well below the section's top and would
    // otherwise finish animating before it ever scrolls into view. Scrubbing means progress ==
    // scroll position, so scrolling back up un-plays it in reverse for free.
    const eyebrowTween = gsap.fromTo(
      eyebrowRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        scrollTrigger: { trigger: section, start: "top 90%", end: "top 40%", scrub: 1 },
      }
    );
    cleanups.push(() => {
      eyebrowTween.scrollTrigger?.kill();
      eyebrowTween.kill();
    });

    // Unlike the eyebrow, the heading plays forward once on first entry and then stays put —
    // scrolling back up must not reverse or reset it.
    const headlineTween = gsap.fromTo(
      headlineRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" },
      }
    );
    cleanups.push(() => {
      headlineTween.scrollTrigger?.kill();
      headlineTween.kill();
    });

    const cardsTl = gsap.timeline({
      scrollTrigger: { trigger: canvas, start: "top 95%", end: "bottom 55%", scrub: 1 },
    });
    cards.forEach((card, i) => {
      const { x, y, rotate, duration, position, ease } = ENTRY_VECTORS[i % ENTRY_VECTORS.length];
      cardsTl.fromTo(
        card,
        { x, y, rotate, opacity: 0, scale: 0.85 },
        { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1, duration, ease },
        position
      );
    });
    cleanups.push(() => {
      cardsTl.scrollTrigger?.kill();
      cardsTl.kill();
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopExit = useSectionExit({ trigger: section });
    cleanups.push(stopExit);

    return () => cleanups.forEach((stop) => stop());
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Certifications
        </p>
        <h2 ref={headlineRef} className={styles.headline}>
          Backed by the credentials that matter.
        </h2>
      </div>
      <div ref={canvasRef} className={styles.canvas}>
        {CERTIFICATIONS.map((cert, i) => (
          <div
            key={cert.slug}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={`${styles.card} ${cert.position}`}
          >
            <div className={styles.badge}>
              <Image
                src={`/Assets/Certifications/${cert.slug}.png`}
                alt={cert.label}
                width={160}
                height={160}
              />
            </div>
            <p className={styles.label}>{cert.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

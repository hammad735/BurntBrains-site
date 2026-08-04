"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "@/lib/scroll/scrollTriggers";
import styles from "./Testimonials.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { isCoarsePointer, prefersReducedMotion } from "@/lib/motion/reducedMotion";

const TESTIMONIALS = [
  {
    quote: "They shipped something quiet and exact instead of loud and forgettable — exactly what we asked for.",
    name: "Jae Torrino",
    role: "VP Product, Nova",
  },
  {
    quote: "The handoff was the smoothest we've had with an outside vendor. Nothing got lost in translation.",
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
const ANGLE_STEP = 360 / TOTAL;
// Angular window (degrees either side of the top spot) over which a card grows/shrinks.
const ACTIVE_THRESHOLD = ANGLE_STEP / 2;
// Within this many degrees of dead-center, the card stays fully sharp — keeps the text
// legible even when the wheel settles a few degrees off the exact center spot.
const SHARP_DEADZONE = ACTIVE_THRESHOLD * 0.4;

function radiusForWidth(width: number): number {
  if (width < 380) return 80;
  if (width < 640) return 105;
  if (width < 1024) return 190;
  return 250;
}

function normalizeAngle(deg: number): number {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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
      stopHeadline();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const wheel = wheelRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (!section || !wheel || cards.length === 0) return;

    const layout = () => {
      const radius = radiusForWidth(window.innerWidth);
      cards.forEach((card, index) => {
        const angle = ((index * ANGLE_STEP - 90) * Math.PI) / 180;
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: radius * Math.cos(angle),
          y: radius * Math.sin(angle),
          rotation: 0,
        });
      });
    };

    layout();

    const targetRotation = -(ANGLE_STEP * (TOTAL - 1));
    const lastActiveIndex = { current: 0 };
    // Animating `filter: blur()` every scroll frame is the main source of the lag on
    // touch devices — it forces a repaint instead of compositing like transform/opacity
    // do, and we're doing it for up to 6 cards at once. Skip it on coarse pointers and
    // lean on the scale/opacity falloff (already cheap) to sell the depth effect.
    const animateBlur = !isCoarsePointer();
    // The base CSS rule (`filter: blur(3px)`) is only ever meant to be a starting point
    // that the per-frame update below overwrites down to blur(0) for the focused card. If
    // we're skipping that per-frame update, clear it once here so cards don't get stuck blurred.
    if (!animateBlur) {
      gsap.set(cards, { filter: "none" });
    }

    const applyCardVisuals = (progress: number) => {
      const wheelRotation = targetRotation * progress;
      let closestIndex = 0;
      let closestDist = Infinity;

      cards.forEach((card, index) => {
        const currentAngle = index * ANGLE_STEP - 90 + wheelRotation;
        const dist = Math.abs(normalizeAngle(currentAngle + 90));
        const t =
          dist <= SHARP_DEADZONE
            ? 1
            : 1 - Math.min((dist - SHARP_DEADZONE) / (ACTIVE_THRESHOLD - SHARP_DEADZONE), 1);

        gsap.set(card, {
          scale: 0.8 + 0.25 * t,
          opacity: 0.2 + 0.8 * t,
          ...(animateBlur ? { filter: `blur(${3 * (1 - t)}px)` } : null),
        });
        card.classList.toggle(styles.cardActive, t > 0.5);

        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = index;
        }
      });

      if (closestIndex !== lastActiveIndex.current) {
        lastActiveIndex.current = closestIndex;
        setActiveIndex(closestIndex);
      }
    };

    applyCardVisuals(0);

    if (prefersReducedMotion()) {
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${TOTAL * 600}`,
        pin: true,
        scrub: 0.8,
        snap: {
          snapTo: 1 / (TOTAL - 1),
          duration: { min: 0.25, max: 0.5 },
          delay: 0.1,
          ease: "power1.inOut",
        },
        onUpdate: (self) => applyCardVisuals(self.progress),
      },
    });

    tl.to(wheel, { rotation: targetRotation, ease: "none" }, 0);
    cards.forEach((card) => {
      tl.to(card, { rotation: -targetRotation, ease: "none" }, 0);
    });

    // Mobile address-bar show/hide fires "resize" with the same width but a different
    // height — ignore those so we don't refresh (and shift pin spacers) mid-scroll.
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      layout();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <h2 ref={headlineRef} className={styles.headline}>
          Trusted by Industry Leaders
        </h2>
      </div>

      <div className={styles.wheelStage}>
        <div className={styles.orbitTrack} aria-hidden="true" />

        <div ref={wheelRef} className={styles.wheel}>
          {TESTIMONIALS.map((testimonial, i) => (
            <div
              key={testimonial.name}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={styles.card}
            >
              <div className={styles.quoteMark} aria-hidden="true">
                &ldquo;
              </div>
              <p className={styles.quote}>{testimonial.quote}</p>
              <div className={styles.cardFooter}>
                <span className={styles.name}>{testimonial.name}</span>
                <span className={styles.role}>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.dots} aria-hidden="true">
        {TESTIMONIALS.map((testimonial, i) => (
          <div
            key={testimonial.name}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ""}`}
          />
        ))}
      </div>
    </section>
  );
}

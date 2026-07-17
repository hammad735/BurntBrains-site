"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import styles from "./OurClients.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

const LOGOS = [
  "accu_ranker",
  "assembly_industries",
  "cable_finder",
  "cat",
  "cona",
  "felipe",
  "fujitsu",
  "fyllo",
  "greater",
  "innovative",
  "it_pipes",
  "jobsite_care",
  "koda_health",
  "lisc",
  "locaided",
  "mercy",
  "mortgage_centre",
  "neonmonki",
  "prodege",
  "science_coach",
  "stratus",
  "visual_lime",
  "vossen",
  "vso",
  "world_clinic",
  "zucchetti",
];

function labelFor(slug: string): string {
  return slug
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function OurClients() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const stopEyebrow = useScrollReveal({
      trigger: section,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const stopHeadline = useScrollReveal({
      trigger: section,
      targets: headlineRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 75%",
      toggleActions: "play none none none",
    });

    let marquee: gsap.core.Tween | undefined;
    let pause: (() => void) | undefined;
    let resume: (() => void) | undefined;

    if (!prefersReducedMotion()) {
      marquee = gsap.fromTo(
        track,
        { xPercent: -50 },
        { 
          xPercent: 0, 
          duration: 45, 
          ease: "none", 
          repeat: -1 
        }
      );
      pause = () => marquee?.pause();
      resume = () => marquee?.play();
      track.addEventListener("mouseenter", pause);
      track.addEventListener("mouseleave", resume);
    }

    return () => {
      stopEyebrow();
      stopHeadline();
      marquee?.kill();
      if (pause) track.removeEventListener("mouseenter", pause);
      if (resume) track.removeEventListener("mouseleave", resume);
    };
  }, []);

  const doubled = [...LOGOS, ...LOGOS];

  return (
    <section id="clients" ref={sectionRef} className={styles.section}>
      <div className={styles.content}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Our clients
        </p>
        <h2 ref={headlineRef} className={styles.headline}>
          Trusted by teams who care about the details.
        </h2>
      </div>
      <div className={styles.marqueeViewport}>
        <div ref={trackRef} className={styles.track}>
          {doubled.map((slug, i) => (
            <div key={`${slug}-${i}`} className={styles.logoCard}>
              <span className={styles.logoText}>
                {labelFor(slug)}
              </span>
              <span className={styles.logoImage}>
                <Image
                  src={`/Assets/clients/${slug}.png`}
                  alt={labelFor(slug)}
                  width={220}
                  height={110}
                  aria-hidden={i >= LOGOS.length}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
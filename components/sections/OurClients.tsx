"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import styles from "./OurClients.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { prefersReducedMotion } from "@/lib/motion/reducedMotion";

type Logo = { slug: string; dir: string };

const LOGOS: Logo[] = [
  { slug: "accu_ranker", dir: "clients" },
  { slug: "assembly_industries", dir: "clients" },
  { slug: "cable_finder", dir: "clients" },
  { slug: "cat", dir: "clients" },
  { slug: "cona", dir: "clients" },
  { slug: "felipe", dir: "clients" },
  { slug: "fujitsu", dir: "clients" },
  { slug: "fyllo", dir: "clients" },
  { slug: "greater", dir: "clients" },
  { slug: "innovative", dir: "clients" },
  { slug: "it_pipes", dir: "clients" },
  { slug: "jobsite_care", dir: "clients" },
  { slug: "koda_health", dir: "clients" },
  { slug: "lisc", dir: "clients" },
  { slug: "locaided", dir: "clients" },
  { slug: "mercy", dir: "clients" },
  { slug: "mortgage_centre", dir: "clients" },
  { slug: "neonmonki", dir: "clients" },
  { slug: "prodege", dir: "clients" },
  { slug: "science_coach", dir: "clients" },
  { slug: "stratus", dir: "clients" },
  { slug: "visual_lime", dir: "clients" },
  { slug: "vossen", dir: "clients" },
  { slug: "vso", dir: "clients" },
  { slug: "world_clinic", dir: "clients" },
  { slug: "zucchetti", dir: "clients" },
  { slug: "bank", dir: "powerbi-clients" },
  { slug: "semasio", dir: "powerbi-clients" },
  { slug: "aspermont", dir: "hubspot-clients" },
  { slug: "clickray_logo", dir: "hubspot-clients" },
  { slug: "partnerDogs", dir: "hubspot-clients" },
  { slug: "powerhouse", dir: "hubspot-clients" },
  { slug: "propell", dir: "hubspot-clients" },
  { slug: "stratagile", dir: "hubspot-clients" },
];

function labelFor(slug: string): string {
  return slug
    .replace(/_logo$/i, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const LOGOS_REVERSED = [...LOGOS].reverse();

function LogoRow({
  logos,
  className,
  from,
  to,
}: {
  logos: Logo[];
  className: string;
  from: gsap.TweenVars;
  to: gsap.TweenVars;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let marquee: gsap.core.Tween | undefined;
    let pause: (() => void) | undefined;
    let resume: (() => void) | undefined;

    if (!prefersReducedMotion()) {
      marquee = gsap.fromTo(track, from, {
        ...to,
        ease: "none",
        repeat: -1,
      });
      pause = () => marquee?.pause();
      resume = () => marquee?.play();
      track.addEventListener("mouseenter", pause);
      track.addEventListener("mouseleave", resume);
    }

    return () => {
      marquee?.kill();
      if (pause) track.removeEventListener("mouseenter", pause);
      if (resume) track.removeEventListener("mouseleave", resume);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doubled = [...logos, ...logos];

  return (
    <div className={className}>
      <div ref={trackRef} className={styles.track}>
        {doubled.map((logo, i) => (
          <div key={`${logo.dir}-${logo.slug}-${i}`} className={styles.logoCard}>
            <span className={styles.logoText}>{labelFor(logo.slug)}</span>
            <span className={styles.logoImage}>
              <Image
                src={`/Assets/${logo.dir}/${logo.slug}.png`}
                alt={labelFor(logo.slug)}
                width={220}
                height={110}
                aria-hidden={i >= logos.length}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OurClients() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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

    return () => {
      stopEyebrow();
      stopHeadline();
    };
  }, []);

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
      <div className={styles.marqueeStack}>
        <LogoRow
          logos={LOGOS}
          className={styles.marqueeViewportTop}
          from={{ xPercent: -50 }}
          to={{ xPercent: 0, duration: 180 }}
        />
        <LogoRow
          logos={LOGOS_REVERSED}
          className={styles.marqueeViewportBottom}
          from={{ xPercent: 0 }}
          to={{ xPercent: -50, duration: 180 }}
        />
      </div>
    </section>
  );
}
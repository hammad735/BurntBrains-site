"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import styles from "./Services.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { motionDuration, prefersReducedMotion } from "@/lib/motion/reducedMotion";

const SERVICES = [
  { slug: "salesforce", title: "Salesforce", body: "CRM builds, org migrations, and Lightning implementations tailored to how your teams actually sell." },
  { slug: "mulesoft", title: "MuleSoft", body: "Integration layers that connect the systems of record without turning into another system to babysit." },
  { slug: "hubspot", title: "HubSpot", body: "Marketing and sales tooling wired together so pipeline data stays trustworthy end to end." },
  { slug: "pardot", title: "Pardot", body: "Lifecycle automation and lead scoring tuned to your funnel, not a generic template." },
  { slug: "mern", title: "MERN Stack", body: "Custom web apps built on Mongo, Express, React, and Node for teams who need to move fast." },
  { slug: "rails", title: "Ruby on Rails", body: "Battle-tested backends for products that need to ship reliably and scale predictably." },
  { slug: "power", title: "Power Platform", body: "Low-code apps, flows, and dashboards that give internal teams real leverage." },
  { slug: "zoho", title: "Zoho", body: "End-to-end Zoho suite configuration for lean teams that need everything connected." },
  { slug: "ai_ml", title: "AI & ML", body: "Applied machine learning and LLM tooling built around a real workflow, not a demo." },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const sweep = sweepRef.current;
    if (!section || !track || !sweep) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: section,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeadline = useScrollReveal({
      trigger: section,
      targets: headlineRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 85%",
    });

    const sweepTween = gsap.fromTo(
      sweep,
      { scaleX: 1 },
      {
        scaleX: 0,
        duration: motionDuration(1),
        ease: "power3.inOut",
        scrollTrigger: { trigger: section, start: "top 70%", toggleActions: "play none none reverse" },
      }
    );

    let horizontalTween: gsap.core.Tween | undefined;
    if (!prefersReducedMotion()) {
      // Static, computed-once distance: a function-valued end/x recalculated on every
      // ScrollTrigger refresh can feed back on itself once pinning toggles the scrollbar
      // (pin changes document height -> scrollbar shows/hides -> clientWidth changes ->
      // refresh fires again), pegging the main thread and freezing scroll entirely.
      const scrollDistance = Math.max(track.scrollWidth - section.clientWidth, 0) + 96;
      horizontalTween = gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${scrollDistance}`,
          scrub: 1,
          pin: true,
        },
      });
    }

    return () => {
      stopEyebrow();
      stopHeadline();
      sweepTween.scrollTrigger?.kill();
      sweepTween.kill();
      horizontalTween?.scrollTrigger?.kill();
      horizontalTween?.kill();
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} className={styles.section}>
      <div ref={sweepRef} className={styles.sweep} />
      <div className={styles.header}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Services
        </p>
        <h2 ref={headlineRef} className={styles.headline}>
          What we build with.
        </h2>
      </div>
      <div className={styles.viewport}>
        <div ref={trackRef} className={styles.track}>
          {SERVICES.map((service) => (
            <div key={service.slug} className={styles.card}>
              <span className={styles.icon}>
                <Image src={`/Assets/Services/${service.slug}.png`} alt="" width={48} height={48} />
              </span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

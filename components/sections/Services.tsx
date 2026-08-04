"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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
      toggleActions: "play none none none",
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

    // FIX: Calculate distance against the actual parent viewport width (which respects CSS padding)
    function buildHorizontalTween() {
      const viewportWidth = track!.parentElement?.clientWidth || section!.clientWidth;
      const scrollDistance = Math.max(track!.scrollWidth - viewportWidth, 0) + 48; // Accurate viewport distance with 48px end-gap

      return gsap.to(track, {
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

    let horizontalTween: gsap.core.Tween | undefined;
    let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
    let lastWidth = window.innerWidth;

    function handleResize() {
      // Mobile address-bar show/hide fires "resize" with the same width but a different
      // height (e.g. mid-scroll) — ignore those so we don't tear down/rebuild this pinned
      // ScrollTrigger, which would reflow the document under the user's scroll position.
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      clearTimeout(resizeTimeout);
      // Debounced, and only rebuilds on a real window resize - never on ScrollTrigger's own
      // refresh cycle. The distance is a plain number computed once at build time (not a
      // function GSAP re-evaluates on refresh), which is what keeps this safe from the
      // pin -> document height change -> scrollbar toggle -> clientWidth change -> refresh
      // feedback loop described above: we only ever rebuild in response to a genuine
      // window "resize" event, which scrollbar visibility alone does not fire.
      resizeTimeout = setTimeout(() => {
        horizontalTween?.scrollTrigger?.kill();
        horizontalTween?.kill();
        gsap.set(track, { x: 0 });
        horizontalTween = buildHorizontalTween();
      }, 200);
    }

    if (!prefersReducedMotion()) {
      horizontalTween = buildHorizontalTween();
      window.addEventListener("resize", handleResize);
    }

    return () => {
      stopEyebrow();
      stopHeadline();
      sweepTween.scrollTrigger?.kill();
      sweepTween.kill();
      horizontalTween?.scrollTrigger?.kill();
      horizontalTween?.kill();
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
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
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={styles.card}
              aria-label={`View ${service.title} service`}
            >
              <span className={styles.icon}>
                <Image src={`/Assets/Services/${service.slug}.png`} alt="" width={56} height={56} />
              </span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.body}</p>
              <span className={styles.cardArrow} aria-hidden="true">
                <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
                  <path
                    d="M0 7H32M32 7L26 1M32 7L26 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
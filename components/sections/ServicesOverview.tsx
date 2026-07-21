"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import "@/lib/scroll/scrollTriggers";
import styles from "./ServicesOverview.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useTypewriterReveal } from "@/lib/motion/useTypewriterReveal";
import { motionDuration } from "@/lib/motion/reducedMotion";

const CAPABILITIES = [
  "CRM & Custom Software Under One Roof",
  "Direct Access to the Engineers Building It",
  "Integrations Built to Not Break",
  "Long-Term Ownership, Not Handoff-and-Leave",
];

const CORE_STACK = ["Salesforce", "HubSpot", "Ruby on Rails", "MERN", "MuleSoft", "Power Platform"];

const ROADMAP_PHASES = [
  {
    step: "01",
    phase: "Discovery & Audit",
    summary: "We start by understanding how your team actually works today — systems, data, and where the friction is.",
    outputs: ["Systems & Data Audit", "Technical Scoping Document", "Risk & Constraint Review"],
  },
  {
    step: "02",
    phase: "Design & Build",
    summary: "We design and build the CRM configuration, application, or integration layer around your actual workflow, not a generic template.",
    outputs: ["Solution Architecture", "Custom Development", "Iterative Reviews"],
  },
  {
    step: "03",
    phase: "Integrate & Automate",
    summary: "We connect the systems that need to talk to each other, and automate the handoffs that used to be manual.",
    outputs: ["API & Middleware Connections", "Workflow Automation", "Data Sync Validation"],
  },
  {
    step: "04",
    phase: "Test, Deploy & Support",
    summary: "We ship with confidence, then stay engaged for the fixes, tuning, and next iteration.",
    outputs: ["QA & Testing", "Production Deployment", "Ongoing Support"],
  },
];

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

export default function ServicesOverview() {
  const heroRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const overviewRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const roadmapRef = useRef<HTMLDivElement>(null);
  const deliverablesHeadingRef = useRef<HTMLDivElement>(null);
  const deliverablesGridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const heading = headingRef.current;
    if (!hero || !heading) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: hero,
      targets: eyebrowRef.current,
      from: { y: 16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 95%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeading = useTypewriterReveal({
      heading,
      charClassName: styles.charSpan,
      cursorClassName: styles.cursor,
      cursorBlinkClassName: styles.cursorBlink,
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopOverview = useScrollReveal({
      trigger: hero,
      targets: overviewRef.current,
      from: { y: 16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopActions = useScrollReveal({
      trigger: hero,
      targets: actionsRef.current,
      from: { y: 16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 85%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopPanel = useScrollReveal({
      trigger: hero,
      targets: panelRef.current,
      from: { x: 60, opacity: 0, filter: "blur(8px)" },
      to: { x: 0, opacity: 1, filter: "blur(0px)", duration: 1 },
      start: "top 85%",
      toggleActions: "play none none none",
    });

    return () => {
      stopEyebrow();
      stopHeading();
      stopOverview();
      stopActions();
      stopPanel();
    };
  }, []);

  useEffect(() => {
    const roadmap = roadmapRef.current;
    if (!roadmap) return;

    const steps = Array.from(roadmap.querySelectorAll<HTMLElement>(`.${styles.roadmapStep}`));

    const tweens = steps.map((step, idx) => {
      const initialX = idx % 2 === 0 ? 150 : -150;
      return gsap.fromTo(
        step,
        { opacity: 0, x: initialX, filter: "blur(8px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: motionDuration(1),
          ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 85%", toggleActions: "play none none none", once: true },
        }
      );
    });

    return () => {
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };
  }, []);

  useEffect(() => {
    const heading = deliverablesHeadingRef.current;
    const grid = deliverablesGridRef.current;
    if (!heading || !grid) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeading = useScrollReveal({
      trigger: heading,
      targets: heading,
      from: { y: 16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopGrid = useScrollReveal({
      trigger: grid,
      targets: Array.from(grid.children),
      from: { y: 30, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.7 },
      start: "top 88%",
      toggleActions: "play none none none",
      stagger: 0.08,
    });

    return () => {
      stopHeading();
      stopGrid();
    };
  }, []);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopCta = useScrollReveal({
      trigger: cta,
      targets: cta,
      from: { y: 24, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.7 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    return () => stopCta();
  }, []);

  return (
    <section className={styles.sectionContainer}>
      {/* Hero overview */}
      <div ref={heroRef} className={styles.hero}>
        <div className={styles.heroContent}>
          <span ref={eyebrowRef} className={styles.categoryBadge}>
            Full-Stack Engineering &amp; CRM Systems
          </span>
          <h1 ref={headingRef} className={styles.heroTitle}>
            Our Services
          </h1>
          <p ref={overviewRef} className={styles.heroOverview}>
            From Salesforce and HubSpot builds to custom Rails and MERN applications, we design, build, and
            integrate the systems your team runs on — then stick around to keep them running.
          </p>

          <div ref={actionsRef} className={styles.heroActions}>
            <Link href="/contact" className={styles.primaryButton}>
              Book a Consultation
            </Link>
            <Link href="/portfolio" className={styles.secondaryButton}>
              View Case Studies
            </Link>
          </div>
        </div>

        <div ref={panelRef} className={styles.capabilitiesPanel}>
          <span className={styles.panelLabel}>{"// Why Teams Work With Us"}</span>
          <div className={styles.capabilitiesList}>
            {CAPABILITIES.map((capability) => (
              <div key={capability} className={styles.capabilityItem}>
                <span className={styles.capabilityDot} />
                <p>{capability}</p>
              </div>
            ))}
          </div>
          <div className={styles.stackWrapper}>
            <span className={styles.panelLabel}>Core Execution Stack</span>
            <div className={styles.stackChips}>
              {CORE_STACK.map((tech) => (
                <span key={tech} className={styles.stackChip}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Engagement roadmap */}
      <div className={styles.roadmapSection}>
        <div className={styles.centeredHeading}>
          <span className={styles.eyebrowLabel}>{"// Execution Methodology"}</span>
          <h2 className={styles.sectionTitle}>Engagement Process</h2>
        </div>

        <div ref={roadmapRef} className={styles.roadmapList}>
          {ROADMAP_PHASES.map((phase) => (
            <div key={phase.step} className={styles.roadmapStep}>
              <div className={styles.roadmapGrid}>
                <div className={styles.roadmapLeft}>
                  <span className={styles.roadmapNumber}>{phase.step}</span>
                  <div>
                    <h3 className={styles.roadmapPhase}>{phase.phase}</h3>
                    <p className={styles.roadmapSummary}>{phase.summary}</p>
                  </div>
                </div>
                <div className={styles.roadmapRight}>
                  <span className={styles.panelLabel}>Key Outputs</span>
                  <div className={styles.outputsRow}>
                    {phase.outputs.map((output) => (
                      <span key={output} className={styles.outputChip}>
                        <span className={styles.outputDot} />
                        {output}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deliverables / services grid */}
      <div className={styles.deliverablesSection}>
        <div ref={deliverablesHeadingRef} className={styles.deliverablesHeading}>
          <span className={styles.eyebrowLabel}>{"// Scope Specifications"}</span>
          <h2 className={styles.sectionTitle}>Our Services</h2>
        </div>

        <div ref={deliverablesGridRef} className={styles.deliverablesGrid}>
          {SERVICES.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className={styles.deliverableCard}>
              <span className={styles.deliverableIcon}>
                <Image src={`/Assets/Services/${service.slug}.png`} alt="" width={40} height={40} />
              </span>
              <h3 className={styles.deliverableTitle}>{service.title}</h3>
              <p className={styles.deliverableBody}>{service.body}</p>
              <span className={styles.deliverableArrow} aria-hidden="true">
                <svg width="30" height="12" viewBox="0 0 34 14" fill="none">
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

      {/* CTA footer */}
      <div ref={ctaRef} className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Ready to build your next system?</h2>
        <p className={styles.ctaBody}>
          Let&apos;s schedule a discovery call to review what you have today and figure out what it needs next.
        </p>
        <Link href="/contact" className={styles.ctaButton}>
          Book Technical Consultation
        </Link>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./ContactUs.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { motionDuration } from "@/lib/motion/reducedMotion";

const FIELDS = [
  { name: "name", label: "Name", type: "text" as const },
  { name: "email", label: "Email", type: "email" as const },
];

export default function ContactUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const underlineRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: section,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeadline = useScrollReveal({
      trigger: section,
      targets: headlineRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.8 },
      start: "top 85%",
    });

    return () => {
      stopEyebrow();
      stopHeadline();
    };
  }, []);

  const growUnderline = (index: number, focused: boolean) => {
    const el = underlineRefs.current[index];
    if (!el) return;
    gsap.to(el, { width: focused ? "100%" : "0%", duration: motionDuration(0.3), ease: "power2.out" });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className={styles.header}>
        <p ref={eyebrowRef} className={styles.eyebrow}>
          Contact
        </p>
        <h2 ref={headlineRef} className={styles.headline}>
          Tell us what you&rsquo;re building.
        </h2>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        {FIELDS.map((field, i) => (
          <label key={field.name} className={styles.field}>
            <span className={styles.label}>{field.label}</span>
            <input
              className={styles.input}
              type={field.type}
              name={field.name}
              required
              onFocus={() => growUnderline(i, true)}
              onBlur={() => growUnderline(i, false)}
            />
            <span
              ref={(el) => {
                underlineRefs.current[i] = el;
              }}
              className={styles.underline}
            />
          </label>
        ))}
        <label className={styles.field}>
          <span className={styles.label}>Message</span>
          <textarea
            className={styles.input}
            name="message"
            rows={4}
            required
            onFocus={() => growUnderline(FIELDS.length, true)}
            onBlur={() => growUnderline(FIELDS.length, false)}
          />
          <span
            ref={(el) => {
              underlineRefs.current[FIELDS.length] = el;
            }}
            className={styles.underline}
          />
        </label>
        <button type="submit" className={styles.submit}>
          Send message
        </button>
      </form>
    </section>
  );
}

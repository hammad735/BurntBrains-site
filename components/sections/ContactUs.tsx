"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./ContactUs.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useSectionExit } from "@/lib/scroll/useSectionExit";
import { motionDuration } from "@/lib/motion/reducedMotion";

const INTERESTS = [
  "Salesforce",
  "MuleSoft",
  "HubSpot",
  "Pardot",
  "MERN Stack",
  "Ruby on Rails",
  "Power Platform",
  "Zoho",
  "AI & ML",
];

export default function ContactUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const underlineRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [interests, setInterests] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", company: "", message: "", email: "", phone: "" });

  const toggleInterest = (interest: string) => {
    setInterests((prev) => (prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]));
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rows = section.querySelectorAll(`.${styles.animateRow}`);

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopReveal = useScrollReveal({
      trigger: section,
      targets: rows,
      from: { y: 45, opacity: 0, filter: "blur(8px)" },
      to: { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, ease: "power3.out" },
      start: "top 75%",
      toggleActions: "play none none none",
      stagger: 0.15,
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopExit = useSectionExit({ trigger: section });

    return () => {
      stopReveal();
      stopExit();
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
      <div className={styles.grid}>
        <div className={`${styles.sidebar} ${styles.animateRow}`}>
          <p className={styles.eyebrow}>Contact</p>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Location</span>
            <a href="mailto:hello@burntbrains.Location" className={styles.infoValue}>
              Building # 154, CCA, 2, Sector D DHA Phase 6, Lahore, 54000
            </a>
          </div>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Phone</span>
            <a href="mailto:projects@burntbrains.Location" className={styles.infoValue}>
              +92 370 4707378</a>
          </div>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Email</span>
            <a href="mailto:Email@burntbrains.Location" className={styles.infoValue}>
              info@burntbrains.com            </a>
          </div>
        </div>

        <form className={styles.formCanvas} onSubmit={handleSubmit}>
          <div className={`${styles.formRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>Hello, my name is</span>
            <span className={styles.inputWrap}>
              <input
                type="text"
                placeholder="your name*"
                className={styles.inlineInput}
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                onFocus={() => growUnderline(0, true)}
                onBlur={() => growUnderline(0, false)}
              />
              <span
                ref={(el) => {
                  underlineRefs.current[0] = el;
                }}
                className={styles.underline}
              />
            </span>
          </div>

          <div className={`${styles.formRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>I work at</span>
            <span className={styles.inputWrap}>
              <input
                type="text"
                placeholder="your company*"
                className={styles.inlineInput}
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                onFocus={() => growUnderline(1, true)}
                onBlur={() => growUnderline(1, false)}
              />
              <span
                ref={(el) => {
                  underlineRefs.current[1] = el;
                }}
                className={styles.underline}
              />
            </span>
          </div>

          <div className={`${styles.interestRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>I&rsquo;m interested in,</span>
            <div className={styles.pillBox}>
              {INTERESTS.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`${styles.pill} ${interests.includes(interest) ? styles.pillActive : ""}`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div className={`${styles.formRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>I would like to</span>
            <span className={styles.inputWrap}>
              <input
                type="text"
                placeholder="build something new*"
                className={styles.inlineInput}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                onFocus={() => growUnderline(2, true)}
                onBlur={() => growUnderline(2, false)}
              />
              <span
                ref={(el) => {
                  underlineRefs.current[2] = el;
                }}
                className={styles.underline}
              />
            </span>
          </div>

          <div className={`${styles.formRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>You can reach me by email</span>
            <span className={styles.inputWrap}>
              <input
                type="email"
                placeholder="your email*"
                className={styles.inlineInput}
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                onFocus={() => growUnderline(3, true)}
                onBlur={() => growUnderline(3, false)}
              />
              <span
                ref={(el) => {
                  underlineRefs.current[3] = el;
                }}
                className={styles.underline}
              />
            </span>
          </div>

          <div className={`${styles.formRow} ${styles.animateRow}`}>
            <span className={styles.staticText}>or phone</span>
            <span className={styles.inputWrap}>
              <input
                type="tel"
                placeholder="optional"
                className={styles.inlineInput}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                onFocus={() => growUnderline(4, true)}
                onBlur={() => growUnderline(4, false)}
              />
              <span
                ref={(el) => {
                  underlineRefs.current[4] = el;
                }}
                className={styles.underline}
              />
            </span>
          </div>

          <button type="submit" className={`${styles.submit} ${styles.animateRow}`}>
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

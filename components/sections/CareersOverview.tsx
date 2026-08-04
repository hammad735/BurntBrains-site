"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CareersOverview.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useTypewriterReveal } from "@/lib/motion/useTypewriterReveal";
import { getLenis } from "@/lib/scroll/lenis";

const CAREERS_EMAIL = "info@burntbrains.com";
const MAILTO = `mailto:${CAREERS_EMAIL}?subject=Application`;

// Empty this out when there's nothing open — the roles section below falls back to a
// "No Current Openings" message instead of rendering role cards.
const OPEN_ROLES = [
  {
    title: "Full-Stack Software Engineer",
    department: "Engineering",
    location: "Lahore, PK / Remote",
    type: "Full-time",
    experience: "2–4 years",
    summary:
      "We're looking for a full-stack engineer comfortable moving between a Rails API, a Salesforce org, and the React frontend that ties them together — someone who can own a feature end-to-end rather than wait on a ticket queue.",
    responsibilities: [
      "Build and ship features across our client stacks — Salesforce, Rails, and MERN — end to end",
      "Work directly with clients during discovery and demos, not just from a spec",
      "Write integrations between systems (REST/SOAP APIs, webhooks, ETL jobs)",
      "Review code, mentor juniors, and help keep our delivery quality high",
    ],
    requirements: [
      "2+ years shipping production software professionally",
      "Comfortable in at least one of: Ruby on Rails, Salesforce (Apex/LWC), or the MERN stack",
      "Solid understanding of relational databases and REST API design",
      "Clear written and verbal communication — you'll talk to clients directly",
    ],
  },
];

const VALUES = [
  {
    title: "Direct Client Exposure",
    body: "You'll talk to the people using what you build, not just work off a ticket queue.",
  },
  {
    title: "Own the Whole Problem",
    body: "From architecture to deployment, engineers here see projects through instead of handling just one slice.",
  },
  {
    title: "Learn Across the Stack",
    body: "Salesforce one week, a Rails API the next — we don't silo people into a single tool for years at a time.",
  },
  {
    title: "Small Team, Real Impact",
    body: "Decisions move fast because the team is small enough that everyone's work is visible.",
  },
];

export default function CareersOverview() {
  const heroRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const valuesHeadingRef = useRef<HTMLDivElement>(null);
  const valuesGridRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [applyRoleTitle, setApplyRoleTitle] = useState<string | null>(null);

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
    const stopTagline = useScrollReveal({
      trigger: hero,
      targets: taglineRef.current,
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

    return () => {
      stopEyebrow();
      stopHeading();
      stopTagline();
      stopActions();
    };
  }, []);

  useEffect(() => {
    const heading = valuesHeadingRef.current;
    const grid = valuesGridRef.current;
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
    const roles = rolesRef.current;
    if (!roles) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopRoles = useScrollReveal({
      trigger: roles,
      targets: roles,
      from: { y: 24, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.7 },
      start: "top 88%",
      toggleActions: "play none none none",
    });

    return () => stopRoles();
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
      {/* Hero */}
      <div className={styles.heroWrapper}>
        <div ref={heroRef} className={styles.hero}>
          <p ref={eyebrowRef} className={styles.eyebrow}>
            Careers
          </p>
          <h1 ref={headingRef} className={styles.heroTitle}>
            Build With Us
          </h1>
          <p ref={taglineRef} className={styles.tagline}>
            We&apos;re a team that ships real production work for real clients — Salesforce orgs, custom
            applications, and the integrations between them. If that sounds like your kind of problem, we&apos;d
            like to hear from you.
          </p>

          <div ref={actionsRef} className={styles.heroActions}>
            <a href={MAILTO} className={styles.primaryButton}>
              Email Your Resume
            </a>
            <a href="/portfolio" className={styles.secondaryButton}>
              See Our Work
            </a>
          </div>
        </div>

        <a
          href="#openings"
          className={styles.seeOpeningsLink}
          onClick={(event) => {
            event.preventDefault();
            getLenis().scrollTo("#openings", { offset: -120 });
          }}
        >
          See Current Openings
        </a>
      </div>

      {/* Values */}
      <div className={styles.valuesSection}>
        <div ref={valuesHeadingRef} className={styles.centeredHeading}>
          <span className={styles.eyebrowLabel}>{"// How We Work"}</span>
          <h2 className={styles.sectionTitle}>What It&apos;s Like Here</h2>
        </div>

        <div ref={valuesGridRef} className={styles.valuesGrid}>
          {VALUES.map((value) => (
            <div key={value.title} className={styles.valueCard}>
              <span className={styles.valueDot} />
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueBody}>{value.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Open roles */}
      <div id="openings" className={styles.rolesSection}>
        <div className={styles.rolesHeading}>
          <span className={styles.eyebrowLabel}>{"// Open Positions"}</span>
          <h2 className={styles.sectionTitle}>Current Openings</h2>
        </div>

        <div ref={rolesRef} className={styles.rolesList}>
          {OPEN_ROLES.length === 0 ? (
            <div className={styles.noOpenings}>
              <p className={styles.noOpeningsTitle}>No Current Openings</p>
              <p className={styles.noOpeningsBody}>
                We don&apos;t have any open roles right now, but we keep resumes on file and reach out when the
                right project comes up.
              </p>
              <a href={MAILTO} className={styles.secondaryButton}>
                Email Your Resume
              </a>
            </div>
          ) : (
            OPEN_ROLES.map((role) => (
              <div key={role.title} className={styles.roleCard}>
                <div className={styles.roleHeader}>
                  <div>
                    <h3 className={styles.roleTitle}>{role.title}</h3>
                    <div className={styles.roleMeta}>
                      <span>{role.department}</span>
                      <span className={styles.roleMetaDot} />
                      <span>{role.location}</span>
                      <span className={styles.roleMetaDot} />
                      <span>{role.type}</span>
                      <span className={styles.roleMetaDot} />
                      <span>{role.experience}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setApplyRoleTitle(role.title)}
                    className={styles.primaryButton}
                  >
                    Apply Now
                  </button>
                </div>

                <p className={styles.roleSummary}>{role.summary}</p>

                <div className={styles.roleColumns}>
                  <div>
                    <h4 className={styles.roleListLabel}>Responsibilities</h4>
                    <ul className={styles.roleList}>
                      {role.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className={styles.roleListLabel}>Requirements</h4>
                    <ul className={styles.roleList}>
                      {role.requirements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {applyRoleTitle && (
        <JobApplicationModal jobTitle={applyRoleTitle} onClose={() => setApplyRoleTitle(null)} />
      )}

      {/* CTA banner */}
      <div ref={ctaRef} className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Don&apos;t see the right role?</h2>
        <p className={styles.ctaBody}>
          We keep resumes on file and reach out when the right project comes up.
        </p>
        <a href={MAILTO} className={styles.ctaButton}>
          Get In Touch
        </a>
      </div>
    </section>
  );
}

const EXPERIENCE_OPTIONS = ["Less than 1 year", "1–2 years", "2–4 years", "4–7 years", "7+ years"];
const NOTICE_OPTIONS = ["Immediately available", "1–2 weeks", "1 month", "2+ months"];

const APPLICATION_INITIAL = {
  fullName: "",
  email: "",
  phone: "",
  linkedin: "",
  currentRole: "",
  experience: "",
  noticePeriod: "",
  expectedSalary: "",
  techStack: "",
  coverMessage: "",
  consent: false,
};

function JobApplicationModal({ jobTitle, onClose }: { jobTitle: string; onClose: () => void }) {
  const [form, setForm] = useState(APPLICATION_INITIAL);
  const [resume, setResume] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalCard} onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} className={styles.modalClose} aria-label="Close application form">
          &#10005;
        </button>

        {submitted ? (
          <div className={styles.successState}>
            <span className={styles.successIcon}>&#10003;</span>
            <h3 className={styles.successTitle}>Application received</h3>
            <p className={styles.successBody}>
              Thanks for applying to the {jobTitle} role — we&apos;ll review your details and reach out if it&apos;s
              a fit.
            </p>
            <button type="button" onClick={onClose} className={styles.primaryButton}>
              Close
            </button>
          </div>
        ) : (
          <>
            <span className={styles.modalEyebrow}>Apply for</span>
            <h3 className={styles.modalTitle}>{jobTitle}</h3>

            <form className={styles.applyForm} onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Full name*</span>
                  <input
                    type="text"
                    required
                    className={styles.fieldInput}
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Email*</span>
                  <input
                    type="email"
                    required
                    className={styles.fieldInput}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Phone*</span>
                  <input
                    type="tel"
                    required
                    className={styles.fieldInput}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>LinkedIn / portfolio URL</span>
                  <input
                    type="url"
                    placeholder="https://"
                    className={styles.fieldInput}
                    value={form.linkedin}
                    onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                  />
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Current role & company</span>
                  <input
                    type="text"
                    className={styles.fieldInput}
                    value={form.currentRole}
                    onChange={(e) => setForm({ ...form, currentRole: e.target.value })}
                  />
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Years of experience*</span>
                  <select
                    required
                    className={styles.fieldInput}
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {EXPERIENCE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Notice period</span>
                  <select
                    className={styles.fieldInput}
                    value={form.noticePeriod}
                    onChange={(e) => setForm({ ...form, noticePeriod: e.target.value })}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {NOTICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.fieldGroup}>
                  <span className={styles.fieldLabel}>Expected salary</span>
                  <input
                    type="text"
                    placeholder="Optional"
                    className={styles.fieldInput}
                    value={form.expectedSalary}
                    onChange={(e) => setForm({ ...form, expectedSalary: e.target.value })}
                  />
                </label>
              </div>

              <label className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Key skills / tech stack*</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ruby on Rails, React, Salesforce Apex"
                  className={styles.fieldInput}
                  value={form.techStack}
                  onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                />
              </label>

              <label className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Cover message</span>
                <textarea
                  rows={4}
                  placeholder="Tell us why you'd be a good fit"
                  className={styles.fieldTextarea}
                  value={form.coverMessage}
                  onChange={(e) => setForm({ ...form, coverMessage: e.target.value })}
                />
              </label>

              <label className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Resume / CV*</span>
                <span className={styles.fileInputWrapper}>
                  <span className={styles.fileInputName}>
                    {resume ? resume.name : "No file selected"}
                  </span>
                  <span className={styles.fileInputButton}>Choose file</span>
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    className={styles.fileInputHidden}
                    onChange={(e) => setResume(e.target.files?.[0] ?? null)}
                  />
                </span>
              </label>

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                />
                <span>I consent to Burnt Brains storing my application details for recruitment purposes.</span>
              </label>

              <button type="submit" className={styles.submitButton}>
                Submit Application
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

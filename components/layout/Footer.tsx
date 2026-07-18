"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";
import { getLenis } from "@/lib/scroll/lenis";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";

const ACTIONS = [
  { href: "#contact", label: "Start a project" },
  { href: "#services", label: "Our services" },
  { href: "mailto:careers@burntbrains.studio", label: "Join the team" },
];

const SOCIALS = [
  { href: "#", label: "GitHub" },
  { href: "#", label: "LinkedIn" },
  { href: "#", label: "X" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // On any page other than the homepage, hash links (e.g. "#contact") need to
  // become cross-page links (e.g. "/#contact") so they navigate back to the
  // homepage section instead of scrolling a section that doesn't exist here.
  const resolveHref = (href: string) => (isHome || !href.startsWith("#") ? href : `/${href}`);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const elements = footer.querySelectorAll(`.${styles.animate}`);

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopReveal = useScrollReveal({
      trigger: footer,
      targets: elements,
      from: { y: 30, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 1.6, ease: "expo.out" },
      start: "top 85%",
      toggleActions: "play none none none",
      stagger: 0.2,
    });

    return () => stopReveal();
  }, []);

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    event.preventDefault();
    getLenis().scrollTo(href);
  };

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.content}>
        <div className={`${styles.titleBlock} ${styles.animate}`}>
          <h3 className={styles.titleLight}>Building</h3>
          <h2 className={styles.titleBold}>Since 2012</h2>
          <p className={styles.tagline}>Turning ambitious ideas into shipped software.</p>
        </div>

        <div className={`${styles.actionDeck} ${styles.animate}`}>
          {ACTIONS.map(({ href, label }) => (
            <a key={label} href={resolveHref(href)} className={styles.actionBtn} onClick={handleAnchorClick}>
              {label}
            </a>
          ))}
        </div>

        <div className={`${styles.metaRow} ${styles.animate}`}>
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} Burnt Brains. All rights reserved.</p>
          <div className={styles.socials}>
            {SOCIALS.map(({ href, label }) => (
              <a key={label} href={href} className={styles.socialLink}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

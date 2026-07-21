"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";
import { getLenis } from "@/lib/scroll/lenis";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";

const ACTIONS = [
  { href: "/contact", label: "Start a project" },
  { href: "/services", label: "Our services" },
  { href: "/careers", label: "Join the team" },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 448 512" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 448 512" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.6-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  );
}

const SOCIALS = [
  { href: "https://www.linkedin.com/company/burnt-brains", label: "LinkedIn", Icon: LinkedInIcon },
  { href: "https://www.instagram.com/burnt.brains", label: "Instagram", Icon: InstagramIcon },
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
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                <Icon />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

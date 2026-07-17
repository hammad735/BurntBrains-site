"use client";

import { useEffect, useRef } from "react";
import styles from "./Navbar.module.css";
import { getLenis } from "@/lib/scroll/lenis";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#team", label: "Team" },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = getLenis();
    const header = headerRef.current;
    if (!header) return;

    const navLinks = Array.from(header.querySelectorAll<HTMLAnchorElement>(`.${styles.navLink}`));

    function setActive(id: string) {
      navLinks.forEach((link) => {
        link.classList.toggle(styles.active, link.getAttribute("href") === `#${id}`);
      });
    }

    const sections = NAV_LINKS
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    function handleClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;
      event.preventDefault();
      lenis.scrollTo(anchor.getAttribute("href")!);
    }

    header.addEventListener("click", handleClick);

    return () => {
      header.removeEventListener("click", handleClick);
      observer.disconnect();
    };
  }, []);

  return (
    <header ref={headerRef} className={styles.header}>
      <a href="#hero" className={styles.logo}>
        Burnt Brains
      </a>

      <nav className={styles.nav}>
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`${styles.navLink} ${href === "#hero" ? styles.active : ""}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.headerRight}>
        <a href="#contact" className={styles.cta}>
          Inquire
        </a>
      </div>
    </header>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { getLenis } from "@/lib/scroll/lenis";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "/services", label: "Services" },
  // { href: "/clients", label: "Clients" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/team", label: "Team" },
  { href: "/careers", label: "Careers" },

];

const GLOW_TEXT_SELECTOR = "#content h1, #content h2, #content h3, #content h4, #content p, #content blockquote";

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  // On any page other than the homepage, hash links (e.g. "#hero") become
  // cross-page links (e.g. "/#hero") so the browser/router can navigate there
  // and land on the section; the click-to-scroll handling below only applies
  // at home. Non-hash hrefs (real routes like "/portfolio") pass through as-is.
  // "#hero" is the exception — it's the very top of the homepage, so linking
  // home from elsewhere goes straight to "/" rather than leaving a "/#hero"
  // fragment sitting in the address bar.
  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    if (isHome) return href;
    return href === "#hero" ? "/" : `/${href}`;
  };

  const isLinkActive = (href: string) =>
    href === "#hero" ? isHome : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!isHome) return;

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
      .filter(({ href }) => href.startsWith("#"))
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
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const lenis = getLenis();
    lenis.stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis.start();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const header = headerRef.current;
    const glow = glowRef.current;
    if (!header || !glow) return;

    const textEls = Array.from(document.querySelectorAll<HTMLElement>(GLOW_TEXT_SELECTOR)).filter(
      (el) => (el.textContent ?? "").trim().length > 0
    );

    let ticking = false;

    function updateGlow() {
      ticking = false;
      const headerHeight = header!.offsetHeight;
      const viewportWidth = window.innerWidth;

      let bestLeft = 0;
      let bestRight = 0;
      let bestScore = 0;

      for (const el of textEls) {
        const rect = el.getBoundingClientRect();
        const top = Math.max(rect.top, 0);
        const bottom = Math.min(rect.bottom, headerHeight);
        if (bottom <= top) continue;

        const left = Math.max(rect.left, 0);
        const right = Math.min(rect.right, viewportWidth);
        if (right <= left) continue;

        const score = (bottom - top) * (right - left);
        if (score > bestScore) {
          bestScore = score;
          bestLeft = left;
          bestRight = right;
        }
      }

      if (bestScore > 0) {
        const centerX = (bestLeft + bestRight) / 2;
        const width = Math.max(bestRight - bestLeft, 160);
        glow!.style.opacity = "1";
        glow!.style.left = `${centerX}px`;
        glow!.style.width = `${width}px`;
      } else {
        glow!.style.opacity = "0";
      }
    }

    function onScrollOrResize() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateGlow);
    }

    updateGlow();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  return (
    <header ref={headerRef} className={styles.header}>
      <div ref={glowRef} className={styles.headerGlow} aria-hidden="true" />
      <a href={resolveHref("#hero")} className={styles.logo}>
        <Image
          src="/Assets/logo-mark.png"
          alt=""
          width={28}
          height={28}
          className={styles.logoIcon}
          priority
        />
        Burnt Brains
      </a>

      <nav className={styles.nav}>
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={resolveHref(href)}
            className={`${styles.navLink} ${isLinkActive(href) ? styles.active : ""}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.headerRight}>
        <a href="/contact" className={styles.cta}>
          Contact Us
        </a>

        <button
          type="button"
          className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ""}`}
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ""}`}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={resolveHref(href)}
            className={`${styles.mobileNavLink} ${isLinkActive(href) ? styles.active : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
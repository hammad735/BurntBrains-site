"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./LoadingScreen.module.css";
import { motionDuration } from "@/lib/motion/reducedMotion";

const FALLBACK_MS = 6000;
const DOT_COUNT = 5;

export default function LoadingScreen() {
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let settled = false;

    // No artificial minimum-visible delay: if the page is already loaded,
    // jump straight to the site instead of waiting out a loading screen.
    const reveal = () => {
      if (settled) return;
      settled = true;
      setReady(true);
    };

    if (document.readyState === "complete") {
      reveal();
    } else {
      window.addEventListener("load", reveal, { once: true });
    }

    const fallback = window.setTimeout(reveal, FALLBACK_MS);

    return () => {
      window.removeEventListener("load", reveal);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.body.style.overflow = "";

    const overlay = overlayRef.current;
    if (!overlay) {
      setHidden(true);
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      duration: motionDuration(0.35),
      ease: "power2.inOut",
      onComplete: () => setHidden(true),
    });
  }, [ready]);

  if (hidden) return null;

  return (
    <div ref={overlayRef} className={styles.overlay} role="status" aria-live="polite" aria-label="Loading Burnt Brains">
      <div className={styles.glow} aria-hidden="true" />
      <p className={styles.line}>Burnt Brains</p>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: DOT_COUNT }, (_, i) => (
          <span key={i} className={styles.dot} />
        ))}
      </div>
    </div>
  );
}

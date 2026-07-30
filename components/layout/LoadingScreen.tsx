"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./LoadingScreen.module.css";
import { motionDuration } from "@/lib/motion/reducedMotion";

const FALLBACK_MS = 6000;
const DOT_COUNT = 5;

const LOADING_LINES = ["Refining every detail.", "Ready to begin."];

// Per-line reveal timing — kept snappy since this screen only stays up for
// as long as the page is genuinely still loading, not a fixed minimum.
const LINE_IN_S = 0.25;
const LINE_HOLD_S = 0.4;
const LINE_OUT_S = 0.2;

export default function LoadingScreen() {
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const lines = lineRefs.current.filter((el): el is HTMLParagraphElement => el !== null);
    if (lines.length === 0) return;

    const tl = gsap.timeline({ repeat: -1 });
    lines.forEach((line) => {
      tl.fromTo(
        line,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: motionDuration(LINE_IN_S), ease: "power2.out" }
      ).to(
        line,
        { opacity: 0, y: -14, duration: motionDuration(LINE_OUT_S), ease: "power2.in" },
        `+=${motionDuration(LINE_HOLD_S)}`
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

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
      <div className={styles.textStage}>
        {LOADING_LINES.map((line, i) => (
          <p
            key={line}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            className={styles.line}
          >
            {line}
          </p>
        ))}
      </div>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: DOT_COUNT }, (_, i) => (
          <span key={i} className={styles.dot} />
        ))}
      </div>
    </div>
  );
}

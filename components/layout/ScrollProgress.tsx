"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollProgress.module.css";
import { getLenis } from "@/lib/scroll/lenis";

export default function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    const glow = glowRef.current;
    const head = headRef.current;
    if (!fill || !glow || !head) return;

    const lenis = getLenis();

    function update() {
      const progress = lenis.progress;
      const visible = progress > 0.002 && progress < 0.998 ? "1" : "0";
      fill!.style.transform = `scaleX(${progress})`;
      glow!.style.left = `${progress * 100}%`;
      glow!.style.opacity = visible;
      head!.style.left = `${progress * 100}%`;
      head!.style.opacity = visible;
    }

    update();
    const unsubscribe = lenis.on("scroll", update);

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={fillRef} className={styles.fill} />
      <div ref={glowRef} className={styles.glow} />
      <div ref={headRef} className={styles.head} />
    </div>
  );
}

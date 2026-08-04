"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "@/lib/scroll/scrollTriggers";
import { getLenis } from "@/lib/scroll/lenis";
import styles from "./Portfolio.module.css";
import { useScrollReveal } from "@/lib/scroll/useScrollReveal";
import { useTypewriterReveal } from "@/lib/motion/useTypewriterReveal";
import { motionDuration, prefersReducedMotion } from "@/lib/motion/reducedMotion";
import { projects as PROJECTS_DATA } from "@/data/projects";

gsap.registerPlugin(Flip);

type Category = "Salesforce" | "Integrations" | "Analytics" | "HubSpot";

type Project = {
  id: string;
  title: string;
  category: Category;
  video?: string;
  image?: string;
  client?: { name: string; logo: string };
  highlight: string;
  summary: string;
  description: string;
  tech: string[];
};

const CATEGORIES: Array<"All" | Category> = ["All", "Salesforce", "Integrations", "Analytics", "HubSpot"];

const PROJECTS: Project[] = PROJECTS_DATA as Project[];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<"All" | Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeCategory === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    if (!container || !heading) return;

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopEyebrow = useScrollReveal({
      trigger: container,
      targets: eyebrowRef.current,
      from: { y: 20, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.6 },
      start: "top 90%",
      toggleActions: "play none none none",
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopHeading = useTypewriterReveal({
      heading,
      charClassName: styles.charSpan,
      cursorClassName: styles.cursor,
      cursorBlinkClassName: styles.cursorBlink,
    });

    return () => {
      stopEyebrow();
      stopHeading();
    };
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(`.${styles.tiltCard}`));

    const tweens = cards.map((card, index) => {
      const initialX = index % 2 === 0 ? 140 : -140;
      return gsap.fromTo(
        card,
        { opacity: 0, x: initialX, filter: "blur(10px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: motionDuration(1.2),
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none", once: true },
        }
      );
    });

    return () => {
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };
  }, [activeCategory]);

  const handleFilterChange = (category: "All" | Category) => {
    if (category === activeCategory) return;
    const grid = gridRef.current;

    if (!grid || prefersReducedMotion()) {
      setActiveCategory(category);
      // Fewer cards can shorten the page enough to invalidate every ScrollTrigger below
      // it (e.g. the footer's fade-in, which starts at opacity: 0) — their cached start/end
      // pixel values were computed against the old, taller layout. Without a refresh, a
      // trigger whose start point now falls past the new (shorter) max scroll can never
      // fire, leaving whatever it controls stuck at its initial hidden state.
      ScrollTrigger.refresh();
      return;
    }

    const state = Flip.getState(grid.querySelectorAll(`.${styles.tiltCard}`));
    setActiveCategory(category);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.7,
        ease: "expo.out",
        stagger: 0.05,
        scale: true,
        fade: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    const lenis = getLenis();
    lenis.stop();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis.start();
    };
  }, [selectedProject]);

  return (
    <section ref={containerRef} className={styles.sectionContainer}>
      <div className={styles.maxContainer}>
        <div className={styles.headingBorderWrapper}>
          <p ref={eyebrowRef} className={styles.eyebrow}>
            Our Work
          </p>
          <h1 ref={headingRef} className={styles.mainTitle}>
            Selected Work &amp; Case Studies
          </h1>
        </div>

        <div className={styles.filterRow}>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleFilterChange(category)}
              className={`${styles.filterButton} ${activeCategory === category ? styles.filterButtonActive : ""}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div ref={gridRef} className={styles.grid}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    gsap.to(card, {
      rotateX: ((y - centerY) / centerY) * -8,
      rotateY: ((x - centerX) / centerX) * 8,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseEnter = () => {
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card && !prefersReducedMotion()) {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    }
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0.1;
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className={styles.tiltCard}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onSelect();
      }}
    >
      <div className={styles.spotlightGlow} />

      <div className={styles.mediaWrapper}>
        {project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            muted
            loop
            playsInline
            preload="metadata"
            className={styles.media}
            onLoadedMetadata={(event) => {
              event.currentTarget.currentTime = 0.1;
            }}
          />
        ) : (
          project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`${styles.media} ${styles.mediaSplash}`}
            />
          )
        )}
        <div className={styles.mediaOverlay} />
        <span className={styles.categoryTag}>{project.category}</span>
      </div>

      <div className={styles.cardContent}>
        <div>
          <span className={styles.clientLabel}>{project.client?.name ?? project.highlight}</span>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectSummary}>{project.summary}</p>
        </div>

        <div className={styles.cardFooter}>
          <span className={styles.highlightBadge}>{project.highlight}</span>
          <span className={styles.exploreLink}>
            View Case Study <span className={styles.arrow}>&rarr;</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalCard} data-lenis-prevent onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} className={styles.modalClose} aria-label="Close case study">
          &#10005;
        </button>

        <div className={styles.modalHeader}>
          {project.client && (
            <Image
              src={project.client.logo}
              alt={project.client.name}
              width={40}
              height={40}
              className={styles.modalClientLogo}
            />
          )}
          <span className={styles.modalEyebrow}>
            {project.category}
            {project.client ? ` • ${project.client.name}` : ""}
          </span>
        </div>

        <h3 className={styles.modalTitle}>{project.title}</h3>

        {project.video ? (
          <video src={project.video} autoPlay muted loop playsInline controls className={styles.modalMedia} />
        ) : (
          project.image && (
            <Image
              src={project.image}
              alt={project.title}
              width={640}
              height={256}
              className={`${styles.modalMedia} ${styles.modalMediaSplash}`}
            />
          )
        )}

        <div className={styles.modalSection}>
          <h4 className={styles.modalLabel}>Highlight</h4>
          <p className={styles.modalHighlight}>{project.highlight}</p>
        </div>

        <div className={styles.modalSection}>
          <h4 className={styles.modalLabel}>Summary</h4>
          <p className={styles.modalDescription}>{project.description}</p>
        </div>

        {project.tech.length > 0 && (
          <div className={styles.modalSection}>
            <h4 className={styles.modalLabel}>Technologies</h4>
            <div className={styles.techList}>
              {project.tech.map((tech) => (
                <span key={tech} className={styles.techChip}>
                  <span className={styles.techDiamond}>&#9670;</span>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

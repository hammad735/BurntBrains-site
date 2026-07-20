# Component Refactoring Specification: Rotary Wheel Testimonials

## Objective
Convert the existing Testimonials section into a **pinned rotary wheel** layout driven by GSAP and ScrollTrigger. The active testimonial remains centered at the top (-90 degrees) while inactive testimonials orbit around a circular track with a subtle blur, scale down, and reduced opacity.

---

## 1. External Dependencies & Setup
Ensure the following libraries are imported or included in your environment:
- **Tailwind CSS** (v3 or v4)
- **React** (v18+)
- **GSAP** (`gsap/3.12.5` or higher)
- **ScrollTrigger Plugin** (`gsap/ScrollTrigger`)

```js
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


/* Container Dark Background */
body, .testimonials-wrapper {
  background-color: #020205;
  color: #f3e9dd;
}

/* Outer Orbital Dashed Circle */
.wheelOrbitTrack {
  position: absolute;
  width: 620px;
  height: 620px;
  border-radius: 50%;
  border: 1px dashed rgba(243, 233, 221, 0.12);
  box-shadow: 0 0 50px rgba(230, 57, 70, 0.05);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

/* Individual Testimonial Card Frame */
.testimonialWheelCard {
  position: absolute;
  width: 320px;
  padding: 1.5rem;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(20, 20, 35, 0.85) 0%, rgba(5, 5, 10, 0.95) 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
  transform-origin: center center;
  top: 50%;
  left: 50%;
  margin-top: -85px;  /* Centers card vertically on calculated coordinate */
  margin-left: -160px; /* Centers card horizontally on calculated coordinate */
}

/* Active Highlight Styling */
.testimonialWheelCard.activeCard {
  border-color: rgba(230, 57, 70, 0.8);
  box-shadow: 0 0 35px rgba(230, 57, 70, 0.25), 0 20px 40px rgba(0, 0, 0, 0.9);
  z-index: 30;
}

export function TestimonialsWheelSection() {
  const sectionRef = useRef(null);
  const wheelRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const totalItems = TESTIMONIALS_DATA.length;
    const angleStep = 360 / totalItems;
    const radius = 310; // Orbit distance in pixels

    const cards = wheelRef.current.querySelectorAll('.testimonialWheelCard');

    // Step A: Calculate initial coordinates around circle (-90 deg offset points top)
    cards.forEach((card, index) => {
      const angleInDegrees = (index * angleStep) - 90;
      const rad = (angleInDegrees * Math.PI) / 180;
      
      const x = radius * Math.cos(rad);
      const y = radius * Math.sin(rad);

      gsap.set(card, {
        x: x,
        y: y,
        rotation: 0 // Upright orientation
      });
    });

    // Step B: Set target rotational angle for timeline
    const targetRotation = -(angleStep * (totalItems - 1));

    // Step C: Setup ScrollTrigger Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${totalItems * 700}`, // Height of scroll track
        pin: true,
        scrub: 0.8,
        snap: {
          snapTo: 1 / (totalItems - 1),
          duration: { min: 0.25, max: 0.5 },
          delay: 0.1,
          ease: "power1.inOut"
        },
        onUpdate: (self) => {
          const progressIndex = Math.round(self.progress * (totalItems - 1));
          setActiveIndex(progressIndex);
        }
      }
    });

    // Step D: Rotate entire wheel assembly
    tl.to(wheelRef.current, {
      rotation: targetRotation,
      ease: "none"
    });

    // Step E: Counter-rotate individual cards so text stays horizontal
    cards.forEach((card) => {
      tl.to(card, {
        rotation: -targetRotation,
        ease: "none"
      }, 0);
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="h-screen w-full relative overflow-hidden flex flex-col justify-between py-8 px-6 bg-[#020205] text-[#f3e9dd]">
      
      {/* 1. Header Block */}
      <div className="z-40 text-center max-w-xl mx-auto mt-2">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] font-semibold border border-[#e63946]/30 bg-[#e63946]/10 text-[#f3e9dd] px-4 py-1.5 rounded-full">
          Client Testimonials
        </span>
        <h2 className="text-3xl md:text-4xl font-light text-white mt-3 tracking-tight">
          Trusted by Industry Leaders
        </h2>
      </div>

      {/* 2. Wheel Canvas Stage */}
      <div className="relative w-full h-[500px] flex items-center justify-center translate-y-12">
        
        {/* Orbital Dash Circle */}
        <div className="wheelOrbitTrack"></div>

        {/* Focus Dot Indicator */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none">
          <div className="w-2.5 h-2.5 bg-[#e63946] rounded-full shadow-[0_0_12px_#e63946]"></div>
        </div>

        {/* Rotating Wheel Container */}
        <div ref={wheelRef} className="relative w-0 h-0 flex items-center justify-center">
          {TESTIMONIALS_DATA.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                className={`testimonialWheelCard ${isActive ? 'activeCard' : ''}`}
                style={{
                  opacity: isActive ? 1 : 0.2,
                  scale: isActive ? '1.05' : '0.8',
                  filter: isActive ? 'blur(0px)' : 'blur(3px)',
                  transition: 'opacity 0.3s ease, scale 0.3s ease, filter 0.3s ease'
                }}
              >
                <div className="text-[#e63946] text-xl font-serif leading-none mb-2">“</div>
                <p className="text-xs md:text-sm text-[#f3e9dd]/90 font-light leading-relaxed mb-4">
                  {item.quote}
                </p>
                <div className="border-t border-white/10 pt-3 flex flex-col">
                  <span className="text-white font-medium text-xs md:text-sm">{item.author}</span>
                  <span className="text-[0.7rem] text-[#f3e9dd]/50 font-light">{item.role} • {item.company}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* 3. Bottom Pagination Dots */}
      <div className="z-40 flex justify-center items-center gap-3 mb-4">
        {TESTIMONIALS_DATA.map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'w-8 bg-[#e63946]' : 'w-2 bg-white/20'
            }`}
          />
        ))}
      </div>

    </section>
  );
}
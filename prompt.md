# Cosmic Dust — Next.js Project Plan (Burnt Brains Edition)

Port the custom "Cosmic Dust" Three.js background scene + the premium scroll/page-out animation system (modeled after the interactions on `trionn.com`) into a production Next.js frontend app. Same visuals, same shader math, same motion choreography — restructured as real components instead of one single `index.html`.

---

## 1. Tech Stack

| Concern | Choice |
| --- | --- |
| **Framework** | Next.js 14+ (or 15), App Router, TypeScript |
| **3D** | `three` (pinned to `0.143.0` to match shader/version-sensitive code), no `@react-three/fiber` — port the imperative scene as-is to avoid rewriting the postprocessing pipeline |
| **Scroll** | `lenis` for buttery smooth kinetic scrolling |
| **Animation** | `gsap` + `gsap/ScrollTrigger` + `@gsap/react` (`useGSAP` hook) for robust React lifecycle integration |
| **Styling** | Tailwind CSS + Custom CSS Variables |
| **Fonts** | `next/font/google` loading `Syne` (Headings) & `Outfit` (Body) |
| **Package Manager** | `pnpm` (or preferred package manager) |

---

## 2. Updated Folder Structure

```text
app/
  layout.tsx                 # Root layout: font variables, global providers, Lenis provider
  page.tsx                   # Composes <CosmicDustScene/> + all scroll sections
  globals.css                # Resets, CSS variables for brand colors, and scroll overrides

components/
  cosmic-dust/
    CosmicDustScene.tsx       # Client component, dynamically imported with { ssr: false }
    scene/
      createScene.ts          # Renderer, scene, camera, layers, and fog setup
      createComposers.ts      # torusComposer / bloomComposer / finalComposer wiring
      createDustPoints.ts     # BufferGeometry + ShaderMaterial + Points creation
      shaders/
        dust.vert.glsl.ts     # Shader string exports (TypeScript templates)
        dust.frag.glsl.ts
        finalPass.vert.glsl.ts
        finalPass.frag.glsl.ts
      useAnimationLoop.ts     # rAF loop, iShift/iTime updates, appearIn fade-in logic
      useResizeHandler.ts     # Resize wiring for renderer, composers, and uniforms
      hexToVec3.ts

  sections/
    Hero.tsx                  # Section 1: Cosmic Hero + Vertical Pin Out-Reveal
    Services.tsx              # Section 2: Horizontal Scroll Track + Sweep Wipe Overlay
    OurClients.tsx            # Section 3: Infinite Left-to-Right Grayscale Marquee
    Testimonials.tsx          # Section 4: 3D Perspective Coverflow Carousel (STARTING HERE)
    OurTeam.tsx               # Section 5: 3x2 Staggered Grid Team Reveal
    ContactUs.tsx             # Section 6: Glowing Center-Out Form Underline Fields
    PageLoader.tsx            # Curtain loader, page-in/page-out handling

  layout/
    PageTransitionLink.tsx    # Page routing link that fires pageOut() before navigating

```

---

## 3. Component Responsibilities

* **`CosmicDustScene.tsx`** — Client-side only. `position: fixed; inset: 0; z-index: 0`. Uses a single `useEffect` or `useGSAP` hook to construct the WebGL environment. Must return a clean, idempotent disposal routine to handle React StrictMode double-rendering safely.
* **`app/page.tsx`** — Renders `<CosmicDustScene/>`, `<PageLoader/>`, and a main wrapper containing the sections in sequential order: `<Hero/>`, `<Services/>`, `<OurClients/>`, `<Testimonials/>`, `<OurTeam/>`, and `<ContactUs/>`.
* **`Testimonials.tsx` (Section 4)** — Establishes a 3D perspective context. Maps local or fetched JSON testimonial cards, running a custom GSAP interpolation loop to toggle Y-axis rotation, translation depth (`translateZ`), scale, and active color classes based on the active index.
* **`OurTeam.tsx` (Section 5)** — Renders a 3x2 grid layout. Applies a stagger-fade transition. Masks team portrait containers to zoom slightly on cursor hover, shifting boundaries to an active orange border style.
* **`ContactUs.tsx` (Section 6)** — Captures client form input. Houses custom input components with absolute sub-border elements that transition width outward from center on input element focus state.
* **`PageLoader.tsx`** — Global screen wipe curtain. Translates `yPercent: -100` once the document fonts and Three.js elements compile.

---

## 4. Implementation Phases

### Phase 1 — Scaffold (Completed)

* Initialized Next.js app, configured global styles, and mapped the palette variables inside `globals.css`:
* `--bg`: `#050201`
* `--flame-a`: `#ff7a2a`
* `--flame-b`: `#ffc46b`
* `--dust-cool`: `#b3401f`
* `--dust-warm`: `#ffc46b`



### Phase 2 — Port WebGL Scene (Completed)

* Set up Three.js background, particle point buffers, custom vertex shaders, and fragment composers. Parity is verified against the original single-file layout.

### Phase 3 — Scroll & Motion Infrastructure (Completed)

* Lenis singleton hooked into GSAP ticking system.
* Abstracted core hooks (`useScrollReveal`, `useSectionExit`).

---

### 🚀 Phase 4 — Sections (Active Build Phase)

> **Development Note:** Sections 1 through 3 are functionally established. We are now systematically constructing Section 4, followed by 5 and 6, per the premium animations specification.

#### [ ] Step 4.1: Section 4 — Testimonials (3D Perspective Coverflow)

* **Design Layout:** A horizontal, 3D-angled coverflow container.
* **3D Transform Parameters:**
* *Center Card:* `scale: 1.0`, `rotateY: 0deg`, flat projection, gradient background (`from-burntOrange to-burntRust`), high layer priority (`z-index: 30`).
* *Left Flanking Card:* `scale: 0.82`, `rotateY: 35deg`, offset laterally to the left (`translateX(-65%)`), translated backward (`translateZ(-100px)`), muted grayscale.
* *Right Flanking Card:* `scale: 0.82`, `rotateY: -35deg`, offset laterally to the right (`translateX(65%)`), translated backward (`translateZ(-100px)`), muted grayscale.


* **Interactive Control:** Connect left/right chevron buttons to a state-driven dynamic index. Use a spring-interpolated GSAP timeline to swap properties smoothly when switching slides.

#### [ ] Step 4.2: Section 5 — Our Team (3x2 Grid Stagger Reveal)

* **Design Layout:** A balanced, double-row grid showing six team blocks.
* **Entrance Mechanics:** Apply a GSAP stagger-fade timeline (`opacity: 0, y: 60`, staggered by `0.15s` per card) triggered when the section top reaches `80%` viewport height.
* **Hover Interaction:** Inside each card, the portrait zooms in subtly via parent overflow clipping, and a thin, glowing neon orange border expands around the grid card.

#### [ ] Step 4.3: Section 6 — Contact Us (Responsive Form + Focus Physics)

* **Design Layout:** Bold text headings over deep black, framing minimal, dark text fields.
* **Custom Form Focus Elements:** Insert an absolute span element (`height: 2px`) below the input line. When an input field gains focus, trigger a GSAP tween that scales the absolute span from `width: 0%` to `width: 100%` bi-directionally starting from the center outward.

---

### Phase 5 — Page-In / Page-Out Transitions

* Wire the `PageLoader` visual wipe sequence so it coordinates with the initial opacity fade-in of the Three.js cosmic dust.
* Ensure exiting animations cleanly clear page elements dynamically if navigations occur.

### Phase 6 — Performance Optimization & QA

* Limit device pixel ratio to `Math.min(window.devicePixelRatio, 2)` to prevent mobile frame drops.
* Verify full cleanup routines on every React component unmount (`ScrollTrigger.kill()` to prevent garbage collection leaks during client router swaps).
* Test that SSR components match initial client hydration snapshots without screen flickering.

---

## 5. Definition of Done

* [x] WebGL Background matches standard reference color maps, drift rate, and camera movements.
* [x] Section 1 (Hero Cover Reveal), Section 2 (Horizontal track), and Section 3 (Continuous loop marquee) operate at maximum visual fluid rate.
* [ ] Section 4 Testimonials carousel interpolates 3D rotations and depth translations with zero layout shifts or overlaps.
* [ ] Section 5 Team cards stagger on screen arrival and zoom fluidly when hovered.
* [ ] Section 6 Contact fields expand neon orange underlines outward from the center when focused.
* [ ] Clean layout states are preserved when scaling browsers or performing device-rotation adjustments.
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Next.js 16 (App Router, TypeScript) marketing site (Burnt Brains) built around a full-bleed
"Cosmic Dust" Three.js background scene — see `prompt.md` for the full original scene spec and
`Plan.md` for the porting plan/phase breakdown. All of `Plan.md`'s phases are now substantially
built: the WebGL scene, Lenis/GSAP scroll infra, and all six home-page sections plus three
per-service subpages exist and are wired into `app/page.tsx`. Ongoing work is now mostly per-section
polish passes (animation refinement, one section at a time) rather than new phases.

- **`prompt.md`** — source of truth for exact values (colors, shader GLSL, uniform math, timing
  constants) for the Cosmic Dust scene specifically. When touching the scene, copy values from here
  verbatim; don't approximate.
- **`Plan.md`** — the original architectural blueprint (folder structure, phase order, per-file
  responsibilities). Treat it as historical intent, not a live status doc — it now lags the actual
  repo (e.g. it doesn't mention `app/services/*` or the loose per-feature spec files below); prefer
  reading the actual folder structure over trusting its checklists.
- **`reference/index.html`** — standalone single-file version of the WebGL scene (three.js via
  unpkg import map, no build step). Kept for side-by-side visual diffing against the ported
  components; if the shader/uniform values ever drift, this is the file to diff against with
  Playwright screenshots. Must be served over http(s), not opened as `file://` (ES module imports
  need a real origin) — e.g. `npx serve reference`.
- **`public/Assets/`** — client logos/certifications/Salesforce dashboard videos/service icons,
  used by the sections and service subpages described below (no longer unused — check a section's
  imports before assuming an asset is orphaned).
- **Loose per-feature spec `.md` files at repo root** (`certifications.md`, `Contact_footer.md`,
  `Headings Animations.md`, `HubspotPage.md`, `Impacts.md`, `navbar.md`, `salesforce_ruby.md`,
  `Testimonial.md`) — one-off implementation briefs the user drops at the root before asking for a
  given section/page to be built or reworked, each scoped to one component. They're task briefs,
  not living docs — read the one relevant to what you're touching for the exact behavioral spec
  (animation choreography, layout rules, etc.), but don't expect them to stay in sync with the code
  afterward, and don't treat their existence as an open TODO unless the user says so.

## Commands

- `pnpm dev` — dev server on :3000
- `pnpm build` — production build (also type-checks)
- `pnpm lint` — eslint
- Package manager is pnpm; `three` is pinned to `0.143.0` exactly (shader/version-sensitive) —
  don't let a `pnpm up` drift it.
- pnpm 10's build-script allowlist for native deps (`sharp`, `unrs-resolver`) lives in
  `pnpm-workspace.yaml` (`allowBuilds`), not in `package.json` — pnpm no longer reads a `pnpm.*`
  field there.

## Architecture: the WebGL scene (`components/cosmic-dust/`)

- **`CosmicDustSceneLoader.tsx`** — `'use client'` wrapper around
  `next/dynamic(() => import('./CosmicDustScene'), { ssr: false })`. Exists so `app/page.tsx` can
  stay a Server Component; App Router forbids `ssr: false` dynamic imports directly inside Server
  Component modules.
- **`CosmicDustScene.tsx`** — the *only* file that touches Three.js directly. Renders a single
  fixed-position `<canvas>` and owns one `useEffect` that builds the scene/composers/dust points,
  wires resize, starts the animation loop, and returns a cleanup that cancels both rAF loops,
  disposes geometry/material/composer render-targets/renderer, and removes the resize listener —
  required because React StrictMode double-invokes effects in dev.
- **`scene/createScene.ts`** — renderer/camera/fog/layers setup, exports the shared `LAYERS` enum
  (`NONE`/`TORUS_SCENE`/`BLOOM_SCENE`/`ENTIRE_SCENE`).
- **`scene/createDustPoints.ts`** — the 940-point `BufferGeometry` + dust `ShaderMaterial`, exports
  the `DustUniforms` type used by the loop/resize modules.
- **`scene/createComposers.ts`** — wires the three `EffectComposer`s (torus/bloom/final) that all
  share one `RenderPass`, plus the `FinalPass` composite shader definition.
- **`scene/shaders/*.glsl.ts`** — the four GLSL shaders (dust vert/frag, finalPass vert/frag) as
  template-string exports, copied verbatim from `prompt.md`.
- **`scene/useAnimationLoop.ts`** — two independent rAF loops: `appearIn` (2200ms smootherstep fade
  to `iAlpha`, self-cancels on completion) and the continuous render loop. **The render-loop frame
  order is load-bearing and must not be reordered**: `finalPass.iTime` → dust `iTime`/`iShift`
  update → `torusComposer.render()` → `bloomComposer.render()` → `finalComposer.render()`.
- **`scene/useResizeHandler.ts`** — resizes renderer/camera/all three composers and updates
  `iResolution`; called once synchronously on mount (before the animation loop starts) and again
  on every `window.resize`.
- Despite the `use...` naming (matching `Plan.md`'s prescribed filenames), `useAnimationLoop` and
  `useResizeHandler` are plain functions invoked once inside `CosmicDustScene`'s single effect —
  not real React hooks, no rules-of-hooks concerns.
- One intentional deviation from a literal reading of `prompt.md`: `material.stencil = false` is
  not a real Three.js `Material` property (checked against `@types/three`). Kept as a documented
  no-op cast rather than silently dropped, to stay verbatim with the spec.

## Architecture: scroll & motion infra (`lib/scroll/`, `lib/motion/`)

- **`lib/scroll/lenis.ts`** — the Lenis smooth-scroll singleton, hooked into GSAP's ticker. Don't
  instantiate Lenis per-section; import the shared instance.
- **`lib/scroll/scrollTriggers.ts`**, **`useScrollReveal.ts`**, **`useSectionExit.ts`**,
  **`useCountUp.ts`** — shared GSAP `ScrollTrigger` helpers used across sections for reveal-on-scroll
  and exit animations. Every `ScrollTrigger.create` needs a matching `.kill()` in the owning
  component's cleanup (effect return / `useGSAP` context revert) — check this first if navigating
  away from a section leaves stray triggers or double-fires animations on remount.
- **`lib/motion/reducedMotion.ts`** — centralized `prefers-reduced-motion` check; use this rather
  than querying the media feature ad hoc in a section.
- **`lib/motion/useTypewriterReveal.ts`** — shared letter-by-letter heading reveal, used by multiple
  sections/service pages (see `Headings Animations.md` for the "play once" `ScrollTrigger` contract
  it must honor — `once: true` / `toggleActions: "play none none none"`, not reset on scroll-up).

## Architecture: home page sections (`components/sections/`)

`app/page.tsx` composes, in order: `Hero` → `Services` → `Impact` → `OurClients` → `Testimonials` →
`OurTeam` → `Certifications` → `ContactUs`, wrapped by `CosmicDustScene` (background),
`components/layout/Navbar.tsx`, and `components/layout/Footer.tsx`. Each section pairs a `.tsx`
with a co-located `.module.css`. When reworking one, check for a matching root-level spec file
first (e.g. `Certifications.tsx` ↔ `certifications.md`, `Testimonials.tsx` ↔ `Testimonial.md`,
`ContactUs.tsx`/`Footer.tsx` ↔ `Contact_footer.md`, `Navbar.tsx` ↔ `navbar.md`) — it's the exact
behavioral spec the section was (or should be) built to.

## Architecture: service subpages (`app/services/*`, `components/sections/services/`)

`app/services/hubspot`, `app/services/rails`, `app/services/salesforce` are standalone routes, each
rendering `CosmicDustScene` + `Navbar` + one `components/sections/services/*Services.tsx` + `Footer`
(no shared layout file — each `page.tsx` repeats this shell). `HubspotServices.tsx` has its own
`HubspotServices.module.css`; `RailsServices.tsx` and `SalesforceServices.tsx` share
`EcosystemServices.module.css` per the dual-column layout spec in `salesforce_ruby.md`
("Ecosystem" naming there is intentional — don't rename it to match either individual service).
`HubspotPage.md` is a standalone HTML/Tailwind/React-CDN prototype used as the visual/behavioral
reference for `HubspotServices.tsx` — diff against it for intended motion, not literal code (it
isn't Next.js and isn't meant to run as-is).

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Next.js 16 (App Router, TypeScript) port of the "Cosmic Dust" Three.js background scene —
see `prompt.md` for the full original spec and `Plan.md` for the porting plan/phase breakdown.
Currently through **Plan.md Phase 2** (WebGL scene ported 1:1 into React components). Phases 3–6
(scroll/motion infra, content sections, page-in/page-out transitions, resize/perf/QA) are not
started — `app/page.tsx` currently renders only the WebGL background, no sections yet.

- **`prompt.md`** — source of truth for exact values (colors, shader GLSL, uniform math, timing
  constants). When touching the scene, copy values from here verbatim; don't approximate.
- **`Plan.md`** — the architectural blueprint: target folder structure, phase order, and per-file
  responsibilities (e.g. only `CosmicDustScene.tsx` may touch Three.js directly).
- **`reference/index.html`** — standalone single-file version of the WebGL scene (three.js via
  unpkg import map, no build step). Kept for side-by-side visual diffing against the ported
  components; if the shader/uniform values ever drift, this is the file to diff against with
  Playwright screenshots. Must be served over http(s), not opened as `file://` (ES module imports
  need a real origin) — e.g. `npx serve reference`.
- **`Assets/`** → moved into **`public/Assets/`**. Pre-existing client logos/certifications/
  Salesforce dashboard videos, unrelated to the Cosmic Dust scene itself (which is spec'd as fully
  procedural/asset-free). Nothing in here is wired into the app yet.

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

## Not built yet (Plan.md Phases 3–6)

`components/sections/`, `components/layout/`, `lib/scroll/`, `lib/motion/` don't exist yet. When
picking this up: Lenis must be a singleton (not per-section), every `ScrollTrigger.create` needs a
matching `.kill()` in cleanup, and reduced-motion handling should be centralized rather than
duplicated per hook — see `Plan.md` §3–5 and `prompt.md`'s "Page structure, scroll & page-out
animations" section for exact timings/easings.

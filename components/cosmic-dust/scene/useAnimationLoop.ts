import * as THREE from "three";
import type { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import type { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass";
import { LAYERS } from "./createScene";
import type { DustUniforms } from "./createDustPoints";

const APPEAR_IN_DURATION_MS = 2200;
const DUST_ALPHA_TARGET = 0.68;
const DRIFT_SPEED = 0.4;

function smootherstep(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function appearIn(dustUniforms: DustUniforms) {
  const start = performance.now();
  let rafId = requestAnimationFrame(function tick() {
    const t = Math.min((performance.now() - start) / APPEAR_IN_DURATION_MS, 1);
    dustUniforms.iAlpha.value = smootherstep(t) * DUST_ALPHA_TARGET;
    if (t < 1) rafId = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(rafId);
}

interface RenderLoopDeps {
  camera: THREE.PerspectiveCamera;
  dustUniforms: DustUniforms;
  finalPass: ShaderPass;
  torusComposer: EffectComposer;
  bloomComposer: EffectComposer;
  finalComposer: EffectComposer;
}

function renderLoop({ camera, dustUniforms, finalPass, torusComposer, bloomComposer, finalComposer }: RenderLoopDeps) {
  let rafId = requestAnimationFrame(function tick() {
    finalPass.uniforms.iTime.value = performance.now() / 1000;

    // per-frame point update: iTime + camera-driven iShift accumulation (the fly-through drift)
    dustUniforms.iTime.value = performance.now() / 1000;
    dustUniforms.iShift.value.add(camera.position.clone().multiplyScalar(0.0022 * DRIFT_SPEED));

    camera.layers.set(LAYERS.TORUS_SCENE);
    torusComposer.render();
    camera.layers.set(LAYERS.BLOOM_SCENE);
    bloomComposer.render();
    camera.layers.set(LAYERS.ENTIRE_SCENE);
    finalComposer.render();

    rafId = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(rafId);
}

export function useAnimationLoop(deps: RenderLoopDeps) {
  const stopAppearIn = appearIn(deps.dustUniforms);
  const stopRenderLoop = renderLoop(deps);
  return () => {
    stopAppearIn();
    stopRenderLoop();
  };
}

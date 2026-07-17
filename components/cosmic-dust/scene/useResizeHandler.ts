import * as THREE from "three";
import type { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import type { DustUniforms } from "./createDustPoints";

interface ResizeDeps {
  renderer: THREE.WebGLRenderer;
  camera: THREE.PerspectiveCamera;
  torusComposer: EffectComposer;
  bloomComposer: EffectComposer;
  finalComposer: EffectComposer;
  dustUniforms: DustUniforms;
}

function resize({ renderer, camera, torusComposer, bloomComposer, finalComposer, dustUniforms }: ResizeDeps) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = window.devicePixelRatio;

  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);

  camera.aspect = w / h;
  camera.updateProjectionMatrix();

  for (const composer of [torusComposer, bloomComposer, finalComposer]) {
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
  }

  dustUniforms.iResolution.value = { x: w * dpr, y: h * dpr };
}

export function useResizeHandler(deps: ResizeDeps) {
  resize(deps);
  const handler = () => resize(deps);
  window.addEventListener("resize", handler);
  return () => window.removeEventListener("resize", handler);
}

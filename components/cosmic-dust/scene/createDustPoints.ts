import * as THREE from "three";
import { LAYERS } from "./createScene";
import { hexToVec3 } from "./hexToVec3";
import { dustFragmentShader } from "./shaders/dust.frag.glsl";
import { dustVertexShader } from "./shaders/dust.vert.glsl";

const POINT_COUNT = 940;
const FIELD_DEPTH = 3.7;

export interface DustUniforms {
  [uniform: string]: THREE.IUniform;
  iTime: { value: number };
  iShift: { value: THREE.Vector3 };
  iAlpha: { value: number };
  iAnimation: { value: THREE.Vector3 };
  iResolution: { value: { x: number; y: number } };
  uDepth: { value: number };
  uCool: { value: THREE.Vector3 };
  uWarm: { value: THREE.Vector3 };
}

export function createDustPoints() {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  const sizes: number[] = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    positions.push(2 * Math.random() - 1, 2 * Math.random() - 1, 2 * Math.random() - 1);
    sizes.push(25 + 25 * Math.random());
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("size", new THREE.Float32BufferAttribute(sizes, 1));

  const uniforms: DustUniforms = {
    iTime: { value: 0 },
    iShift: { value: new THREE.Vector3() },
    iAlpha: { value: 0 },
    iAnimation: { value: new THREE.Vector3(0, 0, 0) },
    iResolution: {
      value: { x: window.innerWidth * window.devicePixelRatio, y: window.innerHeight * window.devicePixelRatio },
    },
    uDepth: { value: FIELD_DEPTH },
    uCool: { value: hexToVec3("#b3401f") },
    uWarm: { value: hexToVec3("#ffc46b") },
  };

  const material = new THREE.ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: dustVertexShader,
    fragmentShader: dustFragmentShader,
  });
  // `stencil` isn't a real Material property (spec quirk, kept verbatim as a no-op).
  (material as unknown as { stencil: boolean }).stencil = false;

  const points = new THREE.Points(geometry, material);
  points.position.set(0, 0, -1);
  points.layers.enable(LAYERS.ENTIRE_SCENE);

  return { points, geometry, material, uniforms };
}

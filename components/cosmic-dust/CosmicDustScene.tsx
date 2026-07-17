"use client";

import { useEffect, useRef } from "react";
import styles from "./CosmicDustScene.module.css";
import { createComposers } from "./scene/createComposers";
import { createDustPoints } from "./scene/createDustPoints";
import { createScene } from "./scene/createScene";
import { useAnimationLoop } from "./scene/useAnimationLoop";
import { useResizeHandler } from "./scene/useResizeHandler";

export default function CosmicDustScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { renderer, scene, camera } = createScene(canvas);

    const { points, geometry, material, uniforms: dustUniforms } = createDustPoints();
    scene.add(points);

    const { torusComposer, bloomComposer, finalComposer, finalPass } = createComposers(renderer, scene, camera);

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopResize = useResizeHandler({
      renderer,
      camera,
      torusComposer,
      bloomComposer,
      finalComposer,
      dustUniforms,
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks -- not a real hook, see CLAUDE.md
    const stopAnimationLoop = useAnimationLoop({
      camera,
      dustUniforms,
      finalPass,
      torusComposer,
      bloomComposer,
      finalComposer,
    });

    return () => {
      stopAnimationLoop();
      stopResize();

      geometry.dispose();
      material.dispose();

      for (const composer of [torusComposer, bloomComposer, finalComposer]) {
        composer.renderTarget1.dispose();
        composer.renderTarget2.dispose();
      }

      renderer.dispose();
    };
  }, []);

  return <canvas id="scene" ref={canvasRef} className={styles.canvas} />;
}

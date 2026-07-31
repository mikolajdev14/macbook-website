"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { ACESFilmicToneMapping } from "three";
import { MacbookModel } from "./MacbookModel";

type MacbookStageProps = {
  progress: { current: number };
  /** Render loop runs only while the scene is on screen. */
  active: boolean;
  /** Reduced-motion users get a static three-quarter product shot. */
  still?: boolean;
  /** Fires once the model and its textures have resolved. */
  onReady?: () => void;
};

/** Mounts alongside the model, so it only runs once Suspense has resolved. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function MacbookStage({
  progress,
  active,
  still = false,
  onReady,
}: MacbookStageProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 30 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ReadySignal onReady={onReady} />
        <MacbookModel progress={progress} still={still} />

        {/*
          A softbox rig rather than an HDRI: three rectangular sources shaped
          like a real product-photography setup. Everything is generated in
          the browser, so there is no environment map to download.
        */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={5.5}
            color="#ffffff"
            position={[0, 4.5, 1.5]}
            scale={[9, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#a8c8ff"
            position={[-5, 1.2, 2]}
            scale={[7, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#ffc9a0"
            position={[5, 1.8, 1]}
            scale={[7, 5, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#ffffff"
            position={[0, 1.5, -5]}
            scale={4}
          />
        </Environment>

        <ambientLight intensity={0.12} />
        <directionalLight position={[2.5, 4, 3]} intensity={1.1} />
      </Suspense>
    </Canvas>
  );
}

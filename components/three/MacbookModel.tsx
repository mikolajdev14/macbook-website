"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import * as THREE from "three";

const MODEL_URL = "/models/macbook-14-transformed.glb";
const DRACO_PATH = "/draco/";

/**
 * The source GLB from Sketchfab has hashed material names. This one carries
 * the display's emissive map, so it is the surface we swap for live video.
 */
const SCREEN_MATERIAL = "sfCQkHOWyrsLmor";
const SCREEN_VIDEO = "/videos/feature-5.mp4";

/**
 * Measured bounds of the source model, in its own units.
 * The footprint is the diagonal of width by depth: the widest the silhouette
 * ever gets as the model turns, which is what the fit has to clear so a
 * three-quarter pose never runs off the edge of the canvas.
 */
const MODEL_HEIGHT = 23.7;
const MODEL_FOOTPRINT = 48.9;
/** Distance from the model's vertical centre down to the base underside. */
const MODEL_HALF_HEIGHT = 11.84;
/** Fraction of the canvas the widest pose is allowed to fill. */
const FILL_X = 0.94;
const FILL_Y = 0.84;

type Keyframe = {
  at: number;
  rotationY: number;
  rotationX: number;
  z: number;
  scale: number;
};

/**
 * Scroll choreography. Each beat matches a line of copy in the hero:
 * three-quarter reveal, straight-on display, edge-on profile for the
 * thinness claim, then a full revolution back to the front for the CTA.
 */
const BEATS: Keyframe[] = [
  { at: 0, rotationY: -0.62, rotationX: 0.17, z: 0, scale: 1 },
  { at: 0.36, rotationY: 0, rotationX: 0.045, z: 0.36, scale: 1.14 },
  { at: 0.68, rotationY: 1.42, rotationX: 0.015, z: 0.08, scale: 1.04 },
  { at: 1, rotationY: Math.PI * 2, rotationX: 0.11, z: -0.16, scale: 0.94 },
];

function sample(progress: number) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < BEATS.length - 2 && p > BEATS[i + 1].at) i += 1;

  const a = BEATS[i];
  const b = BEATS[i + 1];
  const span = b.at - a.at;
  const t = THREE.MathUtils.smoothstep(
    span === 0 ? 0 : (p - a.at) / span,
    0,
    1,
  );

  return {
    rotationY: THREE.MathUtils.lerp(a.rotationY, b.rotationY, t),
    rotationX: THREE.MathUtils.lerp(a.rotationX, b.rotationX, t),
    z: THREE.MathUtils.lerp(a.z, b.z, t),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, t),
  };
}

type MacbookModelProps = {
  /**
   * Live scroll progress, 0 to 1. Passed as a mutable ref rather than a prop
   * value so scrolling never re-renders the React tree.
   */
  progress: { current: number };
  /** Freezes the choreography at the opening pose. */
  still?: boolean;
};

export function MacbookModel({ progress, still = false }: MacbookModelProps) {
  const { scene } = useGLTF(MODEL_URL, DRACO_PATH);
  const group = useRef<Group>(null);
  const viewport = useThree((state) => state.viewport);

  /**
   * Fit to whichever axis runs out first. The canvas is a tall narrow column
   * on desktop and a short wide band on a phone, so a fixed scale would
   * either crop the product or strand it in the middle of the frame.
   */
  const fit = Math.min(
    (viewport.width * FILL_X) / MODEL_FOOTPRINT,
    (viewport.height * FILL_Y) / MODEL_HEIGHT,
  );

  const video = useMemo(() => {
    if (typeof document === "undefined") return null;
    const el = document.createElement("video");
    el.src = SCREEN_VIDEO;
    el.loop = true;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.preload = "auto";
    el.crossOrigin = "anonymous";
    return el;
  }, []);

  const model = useMemo(() => {
    const root = scene.clone(true);

    let screenTexture: THREE.VideoTexture | null = null;
    if (video) {
      screenTexture = new THREE.VideoTexture(video);
      screenTexture.colorSpace = THREE.SRGBColorSpace;
      // The panel's UV island runs bottom-up, which is the opposite of how
      // glTF normally lays textures out, so the default flip is the right one.
      screenTexture.flipY = true;
      screenTexture.minFilter = THREE.LinearFilter;
      screenTexture.magFilter = THREE.LinearFilter;
      screenTexture.generateMipmaps = false;
    }

    root.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      const material = mesh.material;
      const name = Array.isArray(material) ? material[0]?.name : material?.name;

      if (screenTexture && name === SCREEN_MATERIAL) {
        // A display emits its own light. Basic + untonemapped keeps the
        // panel bright against the black stage instead of muddying it.
        mesh.material = new THREE.MeshBasicMaterial({
          map: screenTexture,
          toneMapped: false,
        });
      }
    });

    return root;
  }, [scene, video]);

  useEffect(() => {
    if (!video) return;

    // Some engines refuse to decode a video that is not in the document, so
    // it lives off screen rather than detached.
    Object.assign(video.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: "1px",
      height: "1px",
      opacity: "0",
      pointerEvents: "none",
    });
    video.setAttribute("aria-hidden", "true");
    document.body.appendChild(video);

    const play = () => void video.play().catch(() => {});
    play();
    video.addEventListener("loadeddata", play);

    return () => {
      video.removeEventListener("loadeddata", play);
      video.pause();
      video.remove();
      video.removeAttribute("src");
      video.load();
    };
  }, [video]);

  useEffect(() => {
    return () => {
      model.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        const material = mesh.material;
        if (material instanceof THREE.MeshBasicMaterial) {
          material.map?.dispose();
          material.dispose();
        }
      });
    };
  }, [model]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const target = sample(still ? 0 : progress.current);
    // Critically damped follow: the model carries visual mass instead of
    // snapping to the scrollbar.
    const k = 5.5;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      target.rotationY,
      k,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      target.rotationX,
      k,
      delta,
    );
    group.current.position.z = THREE.MathUtils.damp(
      group.current.position.z,
      target.z,
      k,
      delta,
    );
    const s = THREE.MathUtils.damp(
      group.current.scale.x,
      target.scale,
      k,
      delta,
    );
    group.current.scale.setScalar(s);
  });

  return (
    <group ref={group} dispose={null}>
      {/* Recentred so the model turns about its own middle. */}
      <primitive
        object={model}
        scale={fit}
        position={[0, -(MODEL_HALF_HEIGHT - 0.96) * fit, 0]}
      />
    </group>
  );
}

useGLTF.preload(MODEL_URL, DRACO_PATH);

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

/** Measured bounds of the source model, in its own units. */
const MODEL_WIDTH = 35.5;
const MODEL_HEIGHT = 23.7;
const MODEL_DEPTH = 33.7;
/** Distance from the model's vertical centre down to the base underside. */
const MODEL_HALF_HEIGHT = 11.84;

/** Must match the camera in MacbookStage. */
const CAMERA_Z = 5.2;

/** Fraction of the canvas the silhouette is allowed to fill. */
const FILL_X = 0.9;
const FILL_Y = 0.82;
/**
 * A face-on laptop is far narrower than a three-quarter one, so a fit that is
 * recomputed per pose would balloon the model every time it turns square to
 * the camera. This caps how far it may grow above its worst-case fit.
 */
const MAX_BREATH = 1.16;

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
 *
 * `scale` only ever pulls back. Growth is the fit's job, because only the fit
 * knows how much room the current silhouette actually needs.
 */
const BEATS: Keyframe[] = [
  { at: 0, rotationY: -0.62, rotationX: 0.17, z: 0, scale: 1 },
  { at: 0.36, rotationY: 0, rotationX: 0.045, z: 0.18, scale: 1 },
  { at: 0.68, rotationY: 1.42, rotationX: 0.015, z: 0.05, scale: 1 },
  { at: 1, rotationY: Math.PI * 2, rotationX: 0.11, z: -0.14, scale: 0.93 },
];

/**
 * Screen-space extents of the model's bounding box at a given pose. Euler
 * order is XYZ, so the yaw applies first and the tilt then works on the
 * already-rotated depth.
 */
function poseSpan(rotationY: number, rotationX: number) {
  const cosY = Math.abs(Math.cos(rotationY));
  const sinY = Math.abs(Math.sin(rotationY));
  const spanX = MODEL_WIDTH * cosY + MODEL_DEPTH * sinY;
  const spanZ = MODEL_WIDTH * sinY + MODEL_DEPTH * cosY;
  const spanY =
    MODEL_HEIGHT * Math.abs(Math.cos(rotationX)) +
    spanZ * Math.abs(Math.sin(rotationX));
  return { spanX, spanY, spanZ };
}

/**
 * The tightest fit any pose in the choreography demands. Seeded with a
 * 45 degree yaw, which is the widest a box ever projects, so a pose added
 * between the keyframes can never exceed it.
 */
const WORST_CASE = (() => {
  const seed = poseSpan(Math.PI / 4, 0.17);
  let spanX = seed.spanX;
  let spanY = seed.spanY;
  for (const beat of BEATS) {
    const span = poseSpan(beat.rotationY, beat.rotationX);
    spanX = Math.max(spanX, span.spanX);
    spanY = Math.max(spanY, span.spanY);
  }
  return { spanX, spanY };
})();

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
   * The scale that is safe for every pose. Used as the starting point and as
   * the ceiling the per-pose fit is allowed to grow towards.
   */
  const baseFit = Math.min(
    (viewport.width * FILL_X) / WORST_CASE.spanX,
    (viewport.height * FILL_Y) / WORST_CASE.spanY,
  );

  /**
   * The player and its texture are built together and torn down together.
   * Splitting them across two memos lets a re-render hand a live texture a
   * video that the other memo's cleanup has already reset, which shows up as
   * a dead black panel.
   */
  const screen = useMemo(() => {
    if (typeof document === "undefined") return null;

    const video = document.createElement("video");
    video.src = SCREEN_VIDEO;
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");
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

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    // The panel's UV island runs bottom-up, which is the opposite of how
    // glTF normally lays textures out, so the default flip is the right one.
    texture.flipY = true;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    return { video, texture };
  }, []);

  const model = useMemo(() => {
    const root = scene.clone(true);
    if (!screen) return root;

    root.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      const material = mesh.material;
      const name = Array.isArray(material) ? material[0]?.name : material?.name;

      if (name === SCREEN_MATERIAL) {
        // A display emits its own light. Basic + untonemapped keeps the
        // panel bright against the black stage instead of muddying it.
        mesh.material = new THREE.MeshBasicMaterial({
          map: screen.texture,
          toneMapped: false,
        });
      }
    });

    return root;
  }, [scene, screen]);

  useEffect(() => {
    if (!screen) return;
    const { video, texture } = screen;

    document.body.appendChild(video);
    const play = () => void video.play().catch(() => {});
    play();
    video.addEventListener("loadeddata", play);

    return () => {
      video.removeEventListener("loadeddata", play);
      video.pause();
      video.remove();
      texture.dispose();
    };
  }, [screen]);

  useEffect(() => {
    return () => {
      model.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        // Only the panel material is ours to free. Everything else is shared
        // with the cached glTF and has to outlive this component.
        const material = mesh.material;
        if (material instanceof THREE.MeshBasicMaterial) material.dispose();
      });
    };
  }, [model]);

  useFrame((_, delta) => {
    const rig = group.current;
    if (!rig) return;

    const target = sample(still ? 0 : progress.current);
    // Critically damped follow: the model carries visual mass instead of
    // snapping to the scrollbar.
    const k = 5.5;
    rig.rotation.y = THREE.MathUtils.damp(
      rig.rotation.y,
      target.rotationY,
      k,
      delta,
    );
    rig.rotation.x = THREE.MathUtils.damp(
      rig.rotation.x,
      target.rotationX,
      k,
      delta,
    );
    rig.position.z = THREE.MathUtils.damp(rig.position.z, target.z, k, delta);

    // Fit against the silhouette that is on screen this frame, not against the
    // model's width. A turned laptop is half again as wide as a square-on one.
    const { spanX, spanY, spanZ } = poseSpan(rig.rotation.y, rig.rotation.x);

    // Anything pushed towards the camera projects larger than it measures at
    // the pivot plane. Half the rotated depth is a fair stand-in for where the
    // silhouette's outer edge actually sits.
    const nearZ = rig.position.z + (spanZ * rig.scale.x) / 2;
    const magnification = CAMERA_Z / Math.max(1, CAMERA_Z - nearZ);

    const poseFit = Math.min(
      (viewport.width * FILL_X) / (spanX * magnification),
      (viewport.height * FILL_Y) / (spanY * magnification),
    );

    const fit = Math.min(poseFit, baseFit * MAX_BREATH) * target.scale;
    rig.scale.setScalar(THREE.MathUtils.damp(rig.scale.x, fit, k, delta));
  });

  return (
    <group ref={group} scale={baseFit} dispose={null}>
      {/* Recentred so the model turns about its own middle. `dispose={null}`
          keeps react-three-fiber from freeing geometry that `clone` shares
          with the cached glTF. */}
      <primitive
        object={model}
        position={[0, -(MODEL_HALF_HEIGHT - 0.96), 0]}
        dispose={null}
      />
    </group>
  );
}

useGLTF.preload(MODEL_URL, DRACO_PATH);

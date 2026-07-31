/**
 * Loading state for the WebGL stage. Sits behind the canvas and fades out
 * once the model has streamed in, so the section is never an empty black
 * rectangle and nothing shifts when the render appears.
 *
 * Deliberately free of any three.js import: this ships in the main bundle
 * while the stage itself is loaded on demand.
 */
export function StageFallback({ visible = true }: { visible?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-[900ms] ease-[var(--ease-out-expo)] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex w-[min(72%,24rem)] flex-col items-center gap-5">
        {/* Skeleton in the silhouette of the thing that is loading. */}
        <div className="aspect-[16/10] w-full rounded-t-xl rounded-b-sm bg-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" />
        <div className="h-1 w-2/3 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-white/35" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.26em] text-muted">
          Rendering
        </p>
      </div>
    </div>
  );
}

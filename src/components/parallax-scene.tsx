"use client";

import { useEffect, useRef } from "react";

/**
 * Layered scroll + pointer parallax backdrop for the hero.
 * Decorative only (aria-hidden, pointer-events-none). Layers render
 * statically by default; motion is a progressive enhancement driven by
 * a rAF loop, disabled entirely under prefers-reduced-motion.
 */

interface ParallaxLayer {
  src: string;
  /** 0 = far (barely moves) → 1 = near (moves most) */
  depth: number;
  opacity: number;
}

const LAYERS: ParallaxLayer[] = [
  { src: "/parallax/far.webp", depth: 0.15, opacity: 0.5 },
  { src: "/parallax/mid.webp", depth: 0.35, opacity: 0.7 },
  { src: "/parallax/near.webp", depth: 0.6, opacity: 0.85 },
];

/** pointer travel at depth 1, in px */
const POINTER_X = 36;
const POINTER_Y = 24;
/** layer drift per px scrolled at depth 1 */
const SCROLL_DRIFT = 0.45;

export function ParallaxScene() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Respect reduced-motion: keep the static layered composition only
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let running = true;

    // targets are set by events; currents ease toward them each frame
    const target = { scroll: window.scrollY, px: 0, py: 0 };
    const current = { scroll: window.scrollY, px: 0, py: 0 };

    const onScroll = () => {
      target.scroll = window.scrollY;
    };
    const onPointerMove = (e: PointerEvent) => {
      target.px = (e.clientX / window.innerWidth) * 2 - 1;
      target.py = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const tick = () => {
      if (!running) return;

      const ease = 0.08;
      current.scroll += (target.scroll - current.scroll) * ease;
      current.px += (target.px - current.px) * ease;
      current.py += (target.py - current.py) * ease;

      // hero is one viewport tall; stop writing transforms once it is gone
      if (current.scroll <= window.innerHeight * 1.2) {
        LAYERS.forEach((layer, i) => {
          const el = layerRefs.current[i];
          if (!el) return;
          const x = -current.px * layer.depth * POINTER_X;
          const y =
            -current.py * layer.depth * POINTER_Y -
            current.scroll * layer.depth * SCROLL_DRIFT;
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {LAYERS.map((layer, i) => (
        <div
          key={layer.src}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          // oversized so pointer/scroll drift never exposes an edge
          className="absolute -inset-[8%] bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url(${layer.src})`,
            opacity: layer.opacity,
          }}
        />
      ))}
      {/* readability veil: keeps hero copy legible over the artwork */}
      <div className="absolute inset-0 bg-gradient-to-b from-gh-bg/40 via-transparent to-gh-bg" />
    </div>
  );
}

export default ParallaxScene;

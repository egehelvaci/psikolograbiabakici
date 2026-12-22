"use client";

import { useEffect, useRef } from "react";
import ProtectedImage from "@/components/ProtectedImage";

export default function GlassSculpture() {
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current;
    const hero = canvas?.closest("section");
    if (!canvas || !hero || !window.WebGL2RenderingContext) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }).connection;
    let version = 0;
    let dispose: (() => void) | undefined;

    // Keep the static hero during the initial load and when effects are unwanted.
    const syncScene = () => {
      const request = ++version;
      if (motion.matches || connection?.saveData) {
        dispose?.();
        dispose = undefined;
        return;
      }
      if (dispose || document.readyState !== "complete") return;
      import("@/lib/glassScene").then(({ mountGlassScene }) => {
        if (request === version) dispose = mountGlassScene(canvas, hero);
      }).catch(() => {
        if (request === version) canvas.removeAttribute("data-ready");
      });
    };
    if (document.readyState === "complete") syncScene();
    else window.addEventListener("load", syncScene, { once: true });
    motion.addEventListener("change", syncScene);
    connection?.addEventListener("change", syncScene);
    return () => {
      version++;
      window.removeEventListener("load", syncScene);
      motion.removeEventListener("change", syncScene);
      connection?.removeEventListener("change", syncScene);
      dispose?.();
    };
  }, []);

  return (
    <div className="hero-plate" aria-hidden="true">
      <ProtectedImage src="/images/oyun-ve-denge.webp" alt="" fill priority sizes="100vw" />
      <canvas ref={surface} />
    </div>
  );
}

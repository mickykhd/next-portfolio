"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const spotlight = spotlightRef.current;
    const ring = ringRef.current;
    if (!spotlight || !ring) return;

    let mx = -400;
    let my = -400;
    let rx = -400;
    let ry = -400;
    let hovering = false;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement;
      hovering = Boolean(target.closest("a, button, input, textarea, [data-magnetic]"));
      spotlight.style.opacity = "1";
      ring.style.opacity = "1";
    };

    const onLeave = () => {
      spotlight.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;

      spotlight.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${hovering ? 1.65 : 1})`;
      ring.style.borderColor = hovering
        ? "rgba(22, 101, 52, 0.55)"
        : "rgba(17, 24, 39, 0.16)";

      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

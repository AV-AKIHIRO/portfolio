"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(() => {
        if (!el) return;
        el.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(99,102,241,0.08), transparent 80%)`;
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed inset-0 z-0 pointer-events-none transition-none hidden lg:block"
      aria-hidden
    />
  );
}

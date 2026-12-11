"use client";
/*
  Parallax: the photo inside a frame drifts a little slower than the page as you scroll,
  which gives a quiet sense of depth.

  How it works: on each scroll we measure where the frame is on screen
  (from -1 just below the screen to 1 just above it) and move the photo by a
  small amount in pixels. The frame hides whatever drifts past its edges,
  so the photo is drawn slightly taller than the frame.

  Turned off for people who prefer less motion.
*/
import { useEffect, useRef } from "react";

export function Parallax({
  children,
  strength = 40, // the most the photo moves, in pixels, in either direction
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame || !inner) return;

    let frameRequest = 0;

    function update() {
      frameRequest = 0;
      const box = frame!.getBoundingClientRect();
      const screenHeight = window.innerHeight;
      // 0 when the frame is centred on screen, -1 / 1 at the edges.
      const progress = (box.top + box.height / 2 - screenHeight / 2) / (screenHeight / 2 + box.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      inner!.style.transform = `translate3d(0, ${(clamped * strength).toFixed(1)}px, 0)`;
    }

    // requestAnimationFrame waits for the next screen paint, so we never do more work than needed.
    function onScroll() {
      if (!frameRequest) frameRequest = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frameRequest);
    };
  }, [strength]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${className}`}>
      {/* Taller than the frame by `strength` on each side, so no gap ever shows. */}
      <div ref={innerRef} className="absolute inset-x-0 will-change-transform" style={{ top: -strength, bottom: -strength }}>
        {children}
      </div>
    </div>
  );
}

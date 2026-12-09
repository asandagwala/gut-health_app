"use client";
/*
  An illustrated jar of homemade kombucha that fills, fizzes and foams over.
  It is drawn entirely in code (SVG), so it is ours alone and looks crisp on any screen.

  What happens in one 14-second loop (timings live in globals.css, "Kombucha jar"):
  1. Amber tea fills the jar, with a gentle wave on top.
  2. The SCOBY (the pale, round culture) rides up on the surface.
  3. Bubbles rise the whole time.
  4. Foam swells above the rim, runs down both sides and pools on the counter.
  5. Everything fades softly and starts again.

  How the drawing is organised (the viewBox is 480 by 520 units):
  - The jar outline is drawn last, so its fine terracotta line sits on top of the tea.
  - The tea is clipped to the inside of the jar ("jar-inside"), so it can never spill
    through the glass. Only the foam and the drips sit outside the jar.
  - Everything is decorative (aria-hidden). The headline beside it carries the meaning.

  Accessibility:
  - It moves for more than five seconds, so it has a pause button (WCAG 2.2.2).
  - With "reduce motion" switched on, it shows the finished, overflowing jar as a still picture.
*/
import { useState } from "react";

// The outline of the jar: a wide mouth, a short neck, rounded shoulders and a flat base.
const JAR_PATH =
  "M150 80 L150 104 Q150 120 135 130 Q108 146 108 176 L108 438 Q108 470 140 470 L340 470 Q372 470 372 438 L372 176 Q372 146 345 130 Q330 120 330 104 L330 80 Z";

// Bubbles inside the tea: how far across, how big, how long one rise takes, and a start delay.
// Fixed numbers (not random) so the drawing is the same on the server and in the browser.
const BUBBLES = [
  { x: 150, r: 3, duration: 5.5, delay: 0 },
  { x: 180, r: 2, duration: 4.5, delay: 1.2 },
  { x: 205, r: 4, duration: 6.5, delay: 2.4 },
  { x: 232, r: 2.5, duration: 5, delay: 0.6 },
  { x: 258, r: 3.5, duration: 6, delay: 3.1 },
  { x: 285, r: 2, duration: 4.2, delay: 1.8 },
  { x: 310, r: 3, duration: 5.8, delay: 4 },
  { x: 336, r: 2.5, duration: 4.8, delay: 2.9 },
  { x: 168, r: 2, duration: 5.2, delay: 3.6 },
  { x: 300, r: 4, duration: 7, delay: 0.3 },
];

// The foam on top: overlapping circles make a soft, cloud-like head.
const FOAM = [
  { cx: 156, cy: 72, r: 13 },
  { cx: 176, cy: 62, r: 17 },
  { cx: 200, cy: 54, r: 20 },
  { cx: 228, cy: 49, r: 22 },
  { cx: 256, cy: 51, r: 20 },
  { cx: 282, cy: 57, r: 18 },
  { cx: 306, cy: 65, r: 15 },
  { cx: 326, cy: 74, r: 11 },
  { cx: 214, cy: 70, r: 14 },
  { cx: 244, cy: 68, r: 15 },
  { cx: 272, cy: 72, r: 13 },
  { cx: 186, cy: 76, r: 11 },
  { cx: 238, cy: 34, r: 9 },
  { cx: 212, cy: 38, r: 7 },
]

export function KombuchaJar() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`kombucha-jar relative h-full w-full ${paused ? "is-paused" : ""}`}>
      <svg viewBox="0 0 480 520" className="h-full w-full" aria-hidden="true">
        <defs>
          {/* The inside of the jar: the tea is only drawn within this shape. */}
          <clipPath id="jar-inside">
            <path d={JAR_PATH} />
          </clipPath>
          {/* Amber tea, a little lighter at the top like light passing through it. */}
          <linearGradient id="tea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3c58e" />
            <stop offset="0.55" stopColor="#e0995a" />
            <stop offset="1" stopColor="#c47038" />
          </linearGradient>
          {/* A soft warm glow behind the jar. */}
          <radialGradient id="glow">
            <stop offset="0" stopColor="#f2b98f" stopOpacity="0.45" />
            <stop offset="1" stopColor="#f2b98f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="240" cy="270" r="230" fill="url(#glow)" className="breathe" />

        {/* The counter: one fine line, like the edge of a linen cloth. */}
        <line x1="20" y1="471" x2="460" y2="471" stroke="#3e2f25" strokeOpacity="0.18" strokeWidth="1" />

        {/* The glass itself: a faint pale fill so the jar reads as glass. */}
        <path d={JAR_PATH} fill="#fcfaf6" fillOpacity="0.55" />

        {/* Everything that changes in the loop. It fades out and back in between loops. */}
        <g className="jar-cycle">
          {/* The tea, clipped to the jar. */}
          <g clipPath="url(#jar-inside)">
            <g className="jar-tea">
              {/* The body of the tea, with a wave along its top edge that drifts sideways. */}
              <path
                className="jar-wave"
                d="M-120 6 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 L600 520 L-120 520 Z"
                fill="url(#tea)"
                fillOpacity="0.78"
              />
              {/* The SCOBY, floating on the surface. */}
              <ellipse cx="240" cy="14" rx="84" ry="8" fill="#efe1c6" stroke="#9c4526" strokeOpacity="0.5" strokeWidth="1" />
              {/* Soft strands of yeast hanging below the SCOBY, a detail every home brewer knows. */}
              <path
                d="M190 22 q-4 26 3 52 M222 22 q5 34 -2 70 M258 22 q-3 22 4 44 M286 22 q4 30 -1 58"
                fill="none"
                stroke="#8a4a22"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Bubbles rising through the tea. */}
              {BUBBLES.map((bubble) => (
                <circle
                  key={bubble.x}
                  className="jar-bubble"
                  cx={bubble.x}
                  cy="380"
                  r={bubble.r}
                  fill="#fcfaf6"
                  fillOpacity="0.7"
                  style={{ animationDuration: `${bubble.duration}s`, animationDelay: `${bubble.delay}s` }}
                />
              ))}
            </g>
          </g>

          {/* Foam running down the outside of the jar, then pooling on the counter.
              Each drip is drawn twice: a thin terracotta edge underneath, cream foam on top. */}
          <ellipse className="jar-puddle" cx="240" cy="472" rx="190" ry="7" fill="#e0995a" fillOpacity="0.35" />
          <path
            className="jar-drip"
            pathLength={1}
            d="M152 80 C150 100 142 118 128 130 C114 142 110 158 111 186 C112 218 109 246 111 286"
            fill="none"
            stroke="#9c4526"
            strokeOpacity="0.45"
            strokeWidth="11.4"
            strokeLinecap="round"
          />
          <path
            className="jar-drip"
            pathLength={1}
            d="M152 80 C150 100 142 118 128 130 C114 142 110 158 111 186 C112 218 109 246 111 286"
            fill="none"
            stroke="#f8efe0"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            className="jar-drip jar-drip-late"
            pathLength={1}
            d="M328 80 C330 100 338 116 352 128 C366 140 370 154 369 178 C368 198 370 214 369 232"
            fill="none"
            stroke="#9c4526"
            strokeOpacity="0.45"
            strokeWidth="9.4"
            strokeLinecap="round"
          />
          <path
            className="jar-drip jar-drip-late"
            pathLength={1}
            d="M328 80 C330 100 338 116 352 128 C366 140 370 154 369 178 C368 198 370 214 369 232"
            fill="none"
            stroke="#f8efe0"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* The foam head, swelling up out of the jar. */}
          <g className="jar-foam">
            {FOAM.map((bubble) => (
              <circle
                key={`${bubble.cx}-${bubble.cy}`}
                cx={bubble.cx}
                cy={bubble.cy}
                r={bubble.r}
                fill="#f8efe0"
                stroke="#9c4526"
                strokeOpacity="0.3"
                strokeWidth="0.9"
              />
            ))}
          </g>
        </g>

        {/* The jar outline and lip, drawn on top in fine terracotta. */}
        <path d={JAR_PATH} fill="none" stroke="#9c4526" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="140" y="64" width="200" height="16" rx="5" fill="#fcfaf6" fillOpacity="0.6" stroke="#9c4526" strokeWidth="1.6" />
        {/* A highlight on the glass. */}
        <path d="M128 200 Q124 300 132 400" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />

        {/* Fresh ginger on the left of the jar. */}
        <path
          d="M20 466 C18 448 34 440 46 446 C50 432 66 430 72 442 C84 438 94 448 88 460 C90 468 80 472 70 470 L28 470 C22 470 20 469 20 466 Z"
          fill="#f1dcae"
          stroke="#9c4526"
          strokeWidth="1.3"
        />
        <path d="M44 452 q6 4 4 12 M66 448 q-3 8 2 14" fill="none" stroke="#9c4526" strokeOpacity="0.5" strokeWidth="1" />

        {/* A lemon slice on the right of the jar. */}
        <g>
          <circle cx="430" cy="452" r="22" fill="#f7e6bd" stroke="#9c4526" strokeWidth="1.3" />
          <circle cx="430" cy="452" r="16" fill="none" stroke="#d99a2b" strokeOpacity="0.6" strokeWidth="1" />
          <path
            d="M430 436 L430 468 M414 452 L446 452 M419 441 L441 463 M441 441 L419 463"
            stroke="#9c4526"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Pause or play the animation. Hidden for people who prefer reduced motion, as nothing moves. */}
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="jar-toggle absolute bottom-2 right-2 rounded-full border border-cocoa/15 bg-porcelain/80 px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-cocoa-soft backdrop-blur hover:text-cocoa"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}

/*
  Tiny bubbles rising slowly and fading, the way they rise in a glass of kefir or kombucha.
  Place it inside a box with `position: relative` and `overflow: hidden`.

  Decorative only (aria-hidden). The bubbles stay still for people who prefer
  reduced motion (see .fizz in globals.css).
*/

// Each bubble: how far across (in %), how big (px), how long one rise takes (s), and a start delay (s).
// Fixed numbers (not random) so the page looks the same every time and on the server.
const BUBBLES = [
  { left: 8, size: 12, duration: 9, delay: 0 },
  { left: 15, size: 16, duration: 12, delay: 3 },
  { left: 24, size: 11, duration: 8, delay: 5 },
  { left: 33, size: 14, duration: 11, delay: 1 },
  { left: 46, size: 10, duration: 7, delay: 4 },
  { left: 55, size: 18, duration: 14, delay: 2 },
  { left: 63, size: 12, duration: 9, delay: 6 },
  { left: 71, size: 15, duration: 12, delay: 0.5 },
  { left: 80, size: 11, duration: 8, delay: 3.5 },
  { left: 88, size: 17, duration: 13, delay: 1.5 },
  { left: 94, size: 12, duration: 10, delay: 5.5 },
];

export function Bubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {BUBBLES.map((bubble) => (
        <span
          key={bubble.left}
          className="fizz absolute bottom-0 rounded-full border border-porcelain/60 bg-porcelain/25 shadow-[inset_-1px_-2px_3px_rgba(255,255,255,0.35)]"
          style={{
            left: `${bubble.left}%`,
            width: bubble.size,
            height: bubble.size,
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

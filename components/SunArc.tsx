/*
  A tiny drawing of the sun's path across the sky, with a dot showing
  where the sun is. Used to mark each time of day on the Rituals page.
  position goes from 0 (sunrise, left) to 1 (sunset, right).
*/
export function SunArc({ position }: { position: number }) {
  // Work out where the dot sits on a half-circle of radius 20, centred at (24, 24).
  const angle = Math.PI * (1 - position); // left = 180°, right = 0°
  const x = 24 + 20 * Math.cos(angle);
  const y = 24 - 20 * Math.sin(angle);
  return (
    <svg viewBox="0 0 48 28" className="h-7 w-12 text-clay" aria-hidden="true">
      <path d="M4 24a20 20 0 0 1 40 0" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <line x1="0" y1="24.5" x2="48" y2="24.5" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx={x} cy={y} r="3.5" fill="currentColor" />
    </svg>
  );
}

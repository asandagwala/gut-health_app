/*
  The Ferments page opener: a warm panel with tiny bubbles rising slowly through it,
  the way they rise in a glass of kefir or kombucha.

  It is used instead of a photo until we have real photos of fermented drinks.
  The bubbles are decorative only (aria-hidden), and they stay still for people
  who prefer reduced motion.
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

export function FizzHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-3 pt-4 md:px-8 md:pt-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#ecd9c3] via-[#f3e7d8] to-porcelain px-6 pb-14 pt-24 md:px-14 md:pb-20 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {BUBBLES.map((bubble) => (
            <span
              key={bubble.left}
              className="fizz absolute bottom-0 rounded-full border border-clay-deep/35 bg-porcelain/80 shadow-[inset_-1px_-2px_3px_rgba(138,95,68,0.18)]"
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

        <div className="rise relative max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-4 text-[2.8rem] md:text-[4.4rem]">{title}</h1>
          {children ? <div className="mt-5 text-[1.05rem] text-cocoa-soft">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

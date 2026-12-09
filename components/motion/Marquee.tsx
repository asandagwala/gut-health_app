/*
  A slow ribbon of words that drifts sideways forever.

  The trick: the list is printed twice, side by side. The animation slides the
  whole strip left by exactly half its width, then jumps back to the start.
  Because both halves are identical, the jump can't be seen.

  The copy is hidden from screen readers (aria-hidden) so it isn't read out twice;
  a single readable version sits in `label`.

  It sits on a sage band (from the pumpkin seed photo) to give the page a fresh splash of colour.
*/
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const strip = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[1.7rem] italic text-porcelain md:px-10 md:text-[2.4rem]">{item}</span>
          {/* Small four-point star, echoing the sparkle in the mood board. */}
          <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0 text-honey-soft" aria-hidden="true">
            <path d="M6 0 7.2 4.8 12 6 7.2 7.2 6 12 4.8 7.2 0 6 4.8 4.8Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden bg-sage py-7" role="region" aria-label={label}>
      <div className="marquee-track flex w-max">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}

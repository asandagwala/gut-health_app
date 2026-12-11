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
      {/*
        No icon between the phrases (a sparkle there read as an "AI" cliché). Instead the phrases
        alternate between italic and upright type, so each one still reads on its own.
      */}
      {items.map((item, index) => (
        <li
          key={item}
          className={`display whitespace-nowrap px-8 text-[1.7rem] text-porcelain md:px-12 md:text-[2.4rem] ${
            index % 2 === 0 ? "italic" : "text-porcelain/80"
          }`}
        >
          {item}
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

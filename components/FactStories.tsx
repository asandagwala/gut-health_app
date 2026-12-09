/*
  "Did you know" story cards, inspired by the mood board posts where a short fact
  sits on a close-up of food (dates, pumpkin seeds, walnuts, blueberries).
  We wrote our own facts and set them in our own fonts.

  The photo sits on top and the words sit below on a light card. (Text laid over
  the photos was hard to read, so we keep them apart.)

  On phones the cards sit in a row you can swipe through (scroll-snap makes each
  card settle neatly). On wider screens they form a grid.
  Each card eases in a little after the one before it.
*/
import Image from "next/image";

const FACTS = [
  {
    src: "/images/dates-close.jpg",
    alt: "A close-up of soft, sticky dates",
    kicker: "Sugar cravings?",
    title: "Reach for two dates",
    text: "Dates are sweet, but they bring fibre with them, which slows the sugar down. Try them with a spoon of peanut butter and a pinch of salt.",
  },
  {
    src: "/images/pumpkin-close.jpg",
    alt: "A bowl full of green pumpkin seeds",
    kicker: "A handful a day",
    title: "Pumpkin seeds",
    text: "They're rich in magnesium and zinc, and each handful counts as another plant for the week. Sprinkle them on porridge, salads or soup.",
  },
  {
    src: "/images/walnuts.jpg",
    alt: "A ceramic bowl of walnuts on a wooden table",
    kicker: "Did you know?",
    title: "Walnuts feed your gut",
    text: "Walnuts carry plant omega-3 fats and fibre. Studies suggest a daily handful helps the bacteria that keep your gut lining happy.",
  },
  {
    src: "/images/green-juice.jpg",
    alt: "A glass of bright green juice with ice, seen from above",
    kicker: "Small swap",
    title: "Blend, don't juice",
    text: "A juicer throws away the fibre, and fibre is exactly what your gut bacteria eat. Blending keeps all of it in your glass.",
  },
];

export function FactStories() {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4 md:overflow-visible md:px-0">
      {FACTS.map((fact, i) => (
        <li
          key={fact.title}
          data-reveal
          style={{ "--delay": `${i * 120}ms` } as React.CSSProperties}
          className="group flex w-[78%] shrink-0 snap-center flex-col overflow-hidden rounded-[1.6rem] bg-porcelain ring-1 ring-cocoa/5 sm:w-[46%] md:w-auto"
        >
          {/* The photo on top, with no text over it. */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={fact.src}
              alt={fact.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 80vw"
              className="object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.06]"
            />
          </div>
          {/* The words below, dark on light, so they are easy to read. */}
          <div className="flex flex-1 flex-col p-6">
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-clay-deep">{fact.kicker}</p>
            <h3 className="display mt-2 text-[1.6rem] leading-[1.1]">{fact.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-cocoa-soft">{fact.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

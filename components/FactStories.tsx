/*
  "Did you know" story cards, inspired by the mood board posts where a short fact
  sits on a close-up of food (dates, pumpkin seeds, walnuts, blueberries).
  We wrote our own facts and set them in our own fonts.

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
    src: "/images/blueberries.jpg",
    alt: "A speckled bowl of blueberries on a linen cloth",
    kicker: "Good news",
    title: "Frozen berries count",
    text: "Frozen blueberries keep their goodness and are often cheaper than fresh. Stir a handful into yoghurt or oats straight from the freezer.",
  },
  {
    src: "/images/green-juice.jpg",
    alt: "A glass of bright green juice with ice, seen from above",
    kicker: "Small swap",
    title: "Blend, don't juice",
    text: "A juicer throws away the fibre, and fibre is exactly what your gut bacteria eat. Blending keeps all of it in your glass.",
  },
  {
    src: "/images/figs-top.jpg",
    alt: "Thick yoghurt with honey and fresh figs",
    kicker: "Read the label",
    title: "Look for live cultures",
    text: "Choose plain yoghurt that says 'live cultures' on the tub, then add fruit yourself. Flavoured ones usually hide a lot of sugar.",
  },
];

export function FactStories() {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
      {FACTS.map((fact, i) => (
        <li
          key={fact.title}
          data-reveal
          style={{ "--delay": `${(i % 3) * 120}ms` } as React.CSSProperties}
          className="group relative aspect-[3/4] w-[78%] shrink-0 snap-center overflow-hidden rounded-[1.6rem] sm:w-[46%] md:w-auto"
        >
          <Image
            src={fact.src}
            alt={fact.alt}
            fill
            sizes="(min-width: 768px) 33vw, 80vw"
            className="object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.06]"
          />
          {/* Darkens the photo towards the bottom so the white text is easy to read. */}
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/30 to-cocoa/5" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-porcelain">
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-porcelain/80">{fact.kicker}</p>
            <h3 className="display mt-2 text-[1.9rem] leading-[1.05]">{fact.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-porcelain/90">{fact.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

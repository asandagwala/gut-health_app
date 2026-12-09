/*
  "Ten plants, one plate": the stomach-shaped plate photo, centred on its own,
  with the ten plants named in a single quiet line underneath.

  Why so simple: labels, lines and lists beside the photo made it look like a
  diagram. The photo speaks for itself; the caption just names what's on it.

  The photo's white background was tinted to the page colour (linen, #f6f1ea),
  so it sits straight on the page. The photo is lit a little brighter at the top
  left, so its outer edges also fade out (the two gradient masks, combined with
  "intersect") to hide any hint of a box.
*/
import Image from "next/image";

// The ten plants on the plate. Kimchi counts through its cabbage.
const PLANTS = [
  "banana",
  "ginger",
  "blueberries",
  "raspberries",
  "papaya",
  "pomegranate",
  "kiwi",
  "chia seeds",
  "oats",
  "the cabbage in the kimchi",
];

export function GutPlate() {
  return (
    <figure className="mx-auto max-w-2xl text-center">
      <div data-reveal="zoom">
        <Image
          src="/images/plate-whole-linen.jpg"
          alt="A plate shaped like a stomach, filled with banana, ginger, blueberries, raspberries, papaya, pomegranate, oats, chia seeds and kimchi, with kiwi and yoghurt beside it"
          width={740}
          height={750}
          sizes="(min-width: 768px) 34rem, 90vw"
          className="mx-auto h-auto w-full max-w-[34rem] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent),linear-gradient(to_bottom,transparent,black_7%,black_93%,transparent)]"
        />
      </div>
      {/* One plain sentence naming the ten plants, with small terracotta dots between them. */}
      <figcaption data-reveal className="mx-auto mt-8 max-w-xl text-[1.05rem] leading-loose text-cocoa-soft">
        <span className="eyebrow mb-2 block">On the plate</span>
        {PLANTS.map((plant, i) => (
          <span key={plant}>
            {plant}
            {i < PLANTS.length - 1 ? <span className="mx-2 text-clay" aria-hidden="true">·</span> : null}
          </span>
        ))}
        <span className="mt-3 block text-[0.95rem]">Plus yoghurt, which isn&apos;t a plant, for its live cultures.</span>
      </figcaption>
    </figure>
  );
}

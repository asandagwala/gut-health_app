/*
  "Ten plants, one plate": the stomach-shaped plate photo, shown whole and clean,
  with a simple numbered list of what's on it beside it.

  Why no labels on the photo: lines and names drawn over the food made it busy
  and hard to read. A calm list next to the photo reads better on every screen.

  The photo's background was warmed slightly (plate-warm.jpg) to exactly #f7f5f1,
  and the card uses that same colour, so the photo has no visible box around it.
*/
import Image from "next/image";

// The ten plants on the plate. Kimchi counts through its cabbage.
const PLANTS = [
  "Banana",
  "Ginger",
  "Blueberries",
  "Raspberries",
  "Papaya",
  "Pomegranate",
  "Kiwi",
  "Chia seeds",
  "Oats",
  "Cabbage, in the kimchi",
];

export function GutPlate() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
      <div data-reveal="zoom" className="rounded-[2rem] bg-[#f7f5f1] p-6 md:p-10">
        <Image
          src="/images/plate-warm.jpg"
          alt="A plate shaped like a stomach, filled with banana, ginger, blueberries, raspberries, papaya, pomegranate, oats, chia seeds and kimchi, with kiwi and yoghurt beside it"
          width={590}
          height={690}
          sizes="(min-width: 768px) 30rem, 90vw"
          className="mx-auto h-auto w-full max-w-[28rem]"
        />
      </div>

      <div>
        <ol className="grid grid-cols-1 border-t border-cocoa/15 sm:grid-cols-2 sm:gap-x-10">
          {PLANTS.map((plant, i) => (
            <li
              key={plant}
              data-reveal
              style={{ "--delay": `${i * 60}ms` } as React.CSSProperties}
              className="flex items-baseline gap-4 border-b border-cocoa/15 py-3.5"
            >
              <span className="display w-7 text-[1.1rem] italic text-clay-deep">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[1.05rem]">{plant}</span>
            </li>
          ))}
        </ol>
        <p data-reveal className="mt-6 text-cocoa-soft">
          The yoghurt isn&apos;t a plant, so it doesn&apos;t count towards the ten. It&apos;s there for its live cultures,
          just like the kimchi.
        </p>
      </div>
    </div>
  );
}

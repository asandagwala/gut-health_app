/*
  The "ancient grains" band on the home page.
  Trimmed on 12 December 2026: just the grain names and a gluten note, no paragraphs.

  The sourdough photo has a deep, dark background, so the whole band is cocoa.
  That gives the page one rich, darker moment between lighter sections.
  On wider screens the heading moves up into the dark empty space at the top of the photo.

  Sourdough is here because it is a fermented food: the dough is left to rise slowly
  with wild yeasts and friendly bacteria, which is a natural partner for old grains.
*/
import Image from "next/image";
import { GRAINS } from "@/lib/grains";

export function AncientGrains() {
  return (
    <section className="mx-auto max-w-6xl px-3 py-16 md:px-8" aria-labelledby="grains-heading">
      <div className="relative overflow-hidden rounded-[2rem] bg-cocoa text-porcelain">
        {/* The photo, shown at its natural shape. */}
        <div className="relative">
          <Image
            src="/images/sourdough.jpg"
            alt="A round sourdough loaf cut into slices, with wheat, flour and a wooden mortar on a dark table"
            width={1800}
            height={1157}
            sizes="(min-width: 1152px) 72rem, 100vw"
            className="h-auto w-full"
          />

        </div>

        <div className="px-6 pb-12 md:px-14 md:pb-16">
          {/* One heading for every screen size. On phones it sits under the photo; on wider
              screens it moves up into the dark space at the top of the photo (md:absolute). */}
          <div data-reveal className="md:absolute md:inset-x-0 md:top-0 md:px-10 md:pt-14 md:text-center lg:pt-20">
            <h2 id="grains-heading" className="display text-[2.4rem] md:text-[3.4rem] lg:text-[4.2rem]">
              Old grains, <em className="text-[#f0c27a]">happy gut</em>
            </h2>
          </div>

          <p data-reveal className="mx-auto mt-6 max-w-2xl text-[1.05rem] text-porcelain/85 md:mt-0 md:text-center">
            Old grains, eaten whole, feed your gut bacteria. Real sourdough, slowly fermented, is gentler on the belly.
          </p>

          {/* Just the names, set large, with a gluten note. Kept short on purpose. */}
          <ul className="mt-10 grid grid-cols-2 gap-x-6 border-t border-porcelain/15 md:grid-cols-3">
            {GRAINS.map((grain, i) => (
              <li
                key={grain.name}
                data-reveal
                style={{ "--delay": `${(i % 3) * 110}ms` } as React.CSSProperties}
                className="border-b border-porcelain/15 py-5"
              >
                <h3 className="display text-[1.7rem] leading-tight">{grain.name}</h3>
                <p className="mt-1 text-sm text-porcelain/65">{grain.gluten ? "Has gluten" : "Gluten-free"}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

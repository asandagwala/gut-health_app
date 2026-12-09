/*
  The "ancient grains" band on the home page.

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
          {/* Blends the bottom of the photo into the cocoa band. */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cocoa to-transparent" />

        </div>

        <div className="px-6 pb-12 md:px-14 md:pb-16">
          {/* One heading for every screen size. On phones it sits under the photo; on wider
              screens it moves up into the dark space at the top of the photo (md:absolute). */}
          <div data-reveal className="md:absolute md:inset-x-0 md:top-0 md:px-10 md:pt-14 md:text-center lg:pt-20">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/75">Ancient grains</p>
            <h2 id="grains-heading" className="display mt-3 text-[2.4rem] md:mt-4 md:text-[3.4rem] lg:text-[4.2rem]">
              Old grains, <em className="text-[#e3c2a8]">happy gut</em>
            </h2>
          </div>

          <p data-reveal className="mx-auto mt-6 max-w-2xl text-[1.05rem] text-porcelain/85 md:mt-0 md:text-center">
            Ancient grains have changed very little over thousands of years. They&apos;re eaten whole, so they bring plenty
            of fibre for your gut bacteria, and each different one counts towards your thirty plants a week.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GRAINS.map((grain, i) => (
              <li
                key={grain.name}
                data-reveal
                style={{ "--delay": `${(i % 3) * 110}ms` } as React.CSSProperties}
                className="rounded-[1.3rem] bg-porcelain/[0.06] p-6 ring-1 ring-porcelain/10 transition duration-500 hover:bg-porcelain/[0.1]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="display text-[1.6rem]">
                    {grain.name}
                    {grain.also ? <span className="ml-2 text-[1.05rem] italic text-porcelain/65">{grain.also}</span> : null}
                  </h3>
                  <span className="shrink-0 rounded-full px-2.5 py-1 text-[0.66rem] uppercase tracking-[0.14em] ring-1 ring-porcelain/20 text-porcelain/75">
                    {grain.gluten ? "Has gluten" : "Gluten-free"}
                  </span>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-porcelain/80">{grain.text}</p>
              </li>
            ))}
          </ul>

          {/* Why sourdough, and a clear note for people with coeliac disease. */}
          <div data-reveal className="mt-10 grid gap-6 border-t border-porcelain/15 pt-8 md:grid-cols-2">
            <div>
              <h3 className="display text-[1.5rem] italic text-[#e3c2a8]">Why real sourdough?</h3>
              <p className="mt-2 text-porcelain/80">
                The dough rises slowly with wild yeasts and friendly bacteria. That long ferment breaks down some of the
                carbohydrates that can cause bloating, so many people find it gentler. Look for bread made with just
                flour, water and salt.
              </p>
            </div>
            <div>
              <h3 className="display text-[1.5rem] italic text-[#e3c2a8]">A note on gluten</h3>
              <p className="mt-2 text-porcelain/80">
                Spelt and einkorn are old forms of wheat, so they contain gluten. Sourdough made from them does too. If
                you have coeliac disease, choose the gluten-free grains and check the label for a gluten-free mark.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

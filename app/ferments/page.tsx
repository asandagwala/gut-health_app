/*
  The ferments library. The recipes are listed like a menu, so the photo at the
  top carries the colour and the list stays calm.
*/
import type { Metadata } from "next";
import Link from "next/link";
import { PhotoHero } from "@/components/PhotoHero";
import { Icon } from "@/components/Icon";
import { FERMENTS } from "@/lib/ferments";

export const metadata: Metadata = { title: "Ferments" };

export default function FermentsPage() {
  return (
    <>
      <PhotoHero
        src="/images/ferment-shelf.jpg"
        alt="A row of glass jars with paper lids on a wooden shelf, filled with deep red and amber ferments"
        width={1800}
        height={1192}
        focus="40% 50%"
        fizz
        eyebrow="The ferment shelf"
        title={<>Live cultures, <em className="text-clay-deep">made at home</em></>}
      >
        {/* Ferments are step three of the two-week method: they make hard foods easier. */}
        <p>
          Fermenting lets good bacteria do some of the digesting before you eat, so foods that bloat you fresh often
          sit easier this way. Start with water kefir or milk kefir. Both are forgiving and quick.
        </p>
      </PhotoHero>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* The recipes as a simple list, like a menu: number, name, a line about it,
            and the practical details. Calm on the eye and easy to scan. */}
        <ul className="mt-16 border-t border-cocoa/15">
          {FERMENTS.map((ferment, index) => (
            <li key={ferment.slug} data-reveal style={{ "--delay": `${(index % 3) * 80}ms` } as React.CSSProperties}>
              <Link
                href={`/ferments/${ferment.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 border-b border-cocoa/15 py-7 transition-colors hover:bg-porcelain md:grid-cols-[4rem_1.2fr_1fr_auto] md:gap-x-8 md:px-4 md:py-9"
              >
                <span className="display text-[1.3rem] italic text-clay-deep">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display block text-[2rem] leading-tight transition-transform duration-500 group-hover:translate-x-1 md:text-[2.5rem]">
                    {ferment.name}
                  </span>
                  <span className="mt-1 block text-cocoa-soft">{ferment.kicker}</span>
                </span>
                {/* Practical details: on phones they sit under the name, on wider screens in their own column. */}
                <span className="col-start-2 mt-3 text-sm text-cocoa-soft md:col-start-3 md:mt-0">
                  {ferment.level} · Ready in {ferment.time} · Makes {ferment.makes}
                </span>
                <Icon
                  name="arrow"
                  className="col-start-3 row-start-1 h-5 w-5 self-center text-cocoa-soft transition group-hover:translate-x-1 group-hover:text-clay-deep md:col-start-4"
                />
              </Link>
            </li>
          ))}
        </ul>

        <aside data-reveal className="mt-16 overflow-hidden rounded-[1.75rem] bg-porcelain ring-1 ring-cocoa/5">
          <div className="p-8 md:p-12">
            <h2 className="display text-[1.8rem]">Before you start</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-cocoa-soft marker:text-clay">
              <li>Use clean glass jars, clean hands and clean utensils.</li>
              <li>Start with a small amount each day and build up slowly.</li>
              <li>If something looks fuzzy or smells rotten, throw it out. When in doubt, throw it out.</li>
              <li>If you&apos;re pregnant or have a weakened immune system, check with your doctor before trying homemade ferments.</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

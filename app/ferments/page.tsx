/*
  The ferments library. Each recipe is shown as a soft-coloured card,
  like labels on jars in a pantry.
*/
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PhotoHero } from "@/components/PhotoHero";
import { Icon } from "@/components/Icon";
import { FERMENTS } from "@/lib/ferments";

export const metadata: Metadata = { title: "Ferments" };

export default function FermentsPage() {
  return (
    <>
      <PhotoHero
        src="/images/figs-yoghurt.jpg"
        alt="Thick yoghurt with honey and fresh figs in a clay bowl"
        width={736}
        height={414}
        focus="50% 60%"
        eyebrow="The ferment shelf"
        title={<>Live cultures, <em className="text-clay-deep">made at home</em></>}
      >
        <p>
          Fermented foods are full of live cultures and gentle tang. Start with water kefir or milk kefir. Both are
          forgiving, quick and nearly impossible to get wrong.
        </p>
      </PhotoHero>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FERMENTS.map((ferment, index) => (
            <li key={ferment.slug} data-reveal style={{ "--delay": `${(index % 3) * 120}ms` } as React.CSSProperties}>
              <Link
                href={`/ferments/${ferment.slug}`}
                className="group flex h-full flex-col justify-between rounded-[1.5rem] p-7 transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgba(62,47,37,0.45)]"
                style={{ backgroundColor: ferment.tone }}
              >
                <div className="flex items-start justify-between">
                  <span className="display text-[3.2rem] italic leading-none text-cocoa/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-porcelain/70 px-3 py-1 text-[0.7rem] uppercase tracking-[0.16em] text-cocoa-soft">
                    {ferment.level}
                  </span>
                </div>
                <div className="mt-14">
                  <h2 className="display text-[2rem]">{ferment.name}</h2>
                  <p className="mt-1 text-cocoa-soft">{ferment.kicker}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-cocoa/10 pt-4 text-sm text-cocoa-soft">
                    <span>
                      Ready in {ferment.time} · Makes {ferment.makes}
                    </span>
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <aside data-reveal className="mt-16 grid overflow-hidden rounded-[1.75rem] bg-porcelain ring-1 ring-cocoa/5 md:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-[12rem]">
            <Image src="/images/banana-almonds.jpg" alt="Banana slices with cinnamon next to a pile of almonds" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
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

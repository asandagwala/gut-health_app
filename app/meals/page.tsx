/*
  The Meals tab.
  1. A photo opening and a one-line promise.
  2. Meal ideas from what's in your fridge (KitchenScan: a photo or a typed list).
  3. The ferment recipes, on a dark cocoa band with the sourdough photo. This is the one
     dark, rich moment in the app, so it isn't repeated anywhere else.

  Photos used here and nowhere else: bowl-in-hands, sourdough.
*/
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScreenTitle } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { FERMENTS } from "@/lib/ferments";
import { KitchenScan } from "./KitchenScan";

export const metadata: Metadata = { title: "Meals" };

export default function MealsPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
        <ScreenTitle
          title={
            <>
              What&apos;s for <em className="text-clay-deep">supper?</em>
            </>
          }
        >
          <p>Tell us what&apos;s in your fridge, and we&apos;ll suggest simple, gut-friendly meals you can make tonight.</p>
        </ScreenTitle>

        <figure className="rise mt-6 overflow-hidden rounded-[2rem]" style={{ animationDelay: "120ms" }}>
          <Image
            src="/images/bowl-in-hands.jpg"
            alt="Hands holding a bowl of salmon, tomatoes, broccoli and lime"
            width={736}
            height={345}
            priority
            sizes="(min-width: 768px) 44rem, 100vw"
            className="h-auto w-full"
          />
        </figure>

        <div className="mt-10">
          <KitchenScan />
        </div>
      </div>

      {/* ---------- Ferments, on the dark cocoa band ---------- */}
      <section id="ferments" className="mx-auto mt-20 max-w-6xl scroll-mt-20 px-3 md:px-8" aria-labelledby="ferments-title">
        <div className="overflow-hidden rounded-[2rem] bg-cocoa text-porcelain">
          {/* The sourdough photo has a deep, dark background, so it melts into the band. */}
          <Image
            src="/images/sourdough.jpg"
            alt="A round sourdough loaf cut into slices, with wheat, flour and a wooden mortar on a dark table"
            width={1800}
            height={1157}
            sizes="(min-width: 1152px) 72rem, 100vw"
            className="h-auto w-full"
          />

          <div className="px-6 pb-12 pt-4 md:px-14 md:pb-16">
            <h2 id="ferments-title" data-reveal className="display text-[2.4rem] leading-[1.05] md:text-[3.4rem]">
              Slow food, <em className="text-[#f0c27a]">made at home</em>
            </h2>
            <p data-reveal className="mt-4 max-w-xl text-porcelain/80">
              Fermenting lets good bacteria do some of the digesting for you. Start with water kefir or milk kefir. Both
              are forgiving and quick.
            </p>

            {/* The recipes as a menu: large serif names, a line about each, fine rules between. */}
            <ul className="mt-10 border-t border-porcelain/15">
              {FERMENTS.map((ferment) => (
                <li key={ferment.slug}>
                  <Link
                    href={`/ferments/${ferment.slug}`}
                    className="group flex items-center justify-between gap-4 border-b border-porcelain/15 py-6"
                  >
                    <span>
                      <span className="display block text-[1.9rem] leading-tight transition-transform duration-500 group-hover:translate-x-1 md:text-[2.3rem]">
                        {ferment.name}
                      </span>
                      <span className="mt-1 block text-porcelain/70">{ferment.kicker}</span>
                      <span className="mt-1 block text-sm text-porcelain/55">
                        {ferment.level}, ready in {ferment.time}
                      </span>
                    </span>
                    <Icon
                      name="arrow"
                      className="h-5 w-5 shrink-0 text-porcelain/60 transition group-hover:translate-x-1 group-hover:text-[#f0c27a]"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <details className="group mt-8">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4">
                <span className="display text-[1.4rem] italic text-[#f0c27a]">Before you start</span>
                <Icon name="plus" className="h-4 w-4 shrink-0 text-[#f0c27a] transition group-open:rotate-45" />
              </summary>
              <ul className="mt-3 space-y-2 text-porcelain/80">
                <li>Use clean glass jars, clean hands and clean utensils.</li>
                <li>Start with a small amount each day and build up slowly.</li>
                <li>If something looks fuzzy or smells rotten, throw it out. When in doubt, throw it out.</li>
                <li>
                  If you&apos;re pregnant or have a weakened immune system, check with your doctor before trying homemade
                  ferments.
                </li>
              </ul>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}

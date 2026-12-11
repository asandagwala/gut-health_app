/*
  The Meals tab.
  1. A photo opening and a one-line promise.
  2. Meal ideas from what's in your fridge (KitchenScan: a photo or a typed list).
  3. The word ribbon and the dark ancient grains band (both moved here from the home page).
  4. The ferment recipes, set like a menu.

  Photos used here and nowhere else: bowl-in-hands, sourdough (in AncientGrains).
*/
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScreenTitle } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { FERMENTS } from "@/lib/ferments";
import { AncientGrains } from "@/components/AncientGrains";
import { Marquee } from "@/components/motion/Marquee";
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

      {/* ---------- The word ribbon and the ancient grains band ---------- */}
      <div className="mt-20">
        <Marquee
          label="Simple food that helps"
          items={["No food left behind", "Warm meals first", "Pumpkin and rice", "Small portions", "Beans, slowly", "Rooibos", "Chew slowly", "Sauerkraut"]}
        />
      </div>
      <AncientGrains />

      {/* ---------- Ferments, set like a menu ---------- */}
      <section id="ferments" className="mx-auto mt-4 max-w-3xl scroll-mt-20 px-5 md:px-8" aria-labelledby="ferments-title">
        <h2 id="ferments-title" className="display text-[2.4rem] leading-[1.05] md:text-[3rem]">
          Slow food, <em className="text-clay-deep">made at home</em>
        </h2>
        <p className="mt-3 max-w-xl text-cocoa-soft">
          Fermenting lets good bacteria do some of the digesting for you. Start with water kefir or milk kefir.
        </p>

        {/* The recipes as a menu: large serif names, a line about each, fine rules between. */}
        <ul className="mt-8 border-t border-cocoa/15">
          {FERMENTS.map((ferment) => (
            <li key={ferment.slug}>
              <Link
                href={`/ferments/${ferment.slug}`}
                className="group flex items-center justify-between gap-4 border-b border-cocoa/15 py-6"
              >
                <span>
                  <span className="display block text-[1.9rem] leading-tight transition-transform duration-500 group-hover:translate-x-1 md:text-[2.3rem]">
                    {ferment.name}
                  </span>
                  <span className="mt-1 block text-cocoa-soft">{ferment.kicker}</span>
                  <span className="mt-1 block text-sm text-cocoa-soft/80">
                    {ferment.level}, ready in {ferment.time}
                  </span>
                </span>
                <Icon
                  name="arrow"
                  className="h-5 w-5 shrink-0 text-cocoa-soft transition group-hover:translate-x-1 group-hover:text-clay-deep"
                />
              </Link>
            </li>
          ))}
        </ul>

        <details className="group mt-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4">
            <span className="display text-[1.4rem] italic text-clay-deep">Before you start</span>
            <Icon name="plus" className="h-4 w-4 shrink-0 text-clay-deep transition group-open:rotate-45" />
          </summary>
          <ul className="mt-3 space-y-2 text-cocoa-soft">
            <li>Use clean glass jars, clean hands and clean utensils.</li>
            <li>Start with a small amount each day and build up slowly.</li>
            <li>If something looks fuzzy or smells rotten, throw it out. When in doubt, throw it out.</li>
            <li>
              If you&apos;re pregnant or have a weakened immune system, check with your doctor before trying homemade
              ferments.
            </li>
          </ul>
        </details>
      </section>
    </>
  );
}

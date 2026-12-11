import type { Metadata } from "next";
import Link from "next/link";
import { ScreenTitle } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { FERMENTS } from "@/lib/ferments";
import { KitchenScan } from "./KitchenScan";

export const metadata: Metadata = { title: "Meals" };

// The Meals tab: ideas from what's already in your kitchen, then simple fermented recipes.
export default function MealsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      <ScreenTitle title="Meals">
        <p>Tell us what&apos;s in your fridge, and we&apos;ll suggest simple, gut-friendly meals you can make tonight.</p>
      </ScreenTitle>

      <div className="mt-8">
        <KitchenScan />
      </div>

      {/* Fermented recipes: step 3 of the plan, and good any time. */}
      <section id="ferments" className="mt-16 scroll-mt-24" aria-labelledby="ferments-title">
        <h2 id="ferments-title" className="display text-[1.8rem]">
          Make your own ferments
        </h2>
        <p className="mt-1 text-cocoa-soft">Fermented foods are easier on the gut. Start with water kefir or milk kefir.</p>
        <ul className="mt-5 space-y-2">
          {FERMENTS.map((ferment) => (
            <li key={ferment.slug}>
              <Link
                href={`/ferments/${ferment.slug}`}
                className="flex min-h-16 items-center justify-between gap-4 rounded-[1.25rem] bg-porcelain px-5 py-4 ring-1 ring-cocoa/5 transition hover:ring-cocoa/25"
              >
                <span>
                  <span className="block font-medium text-cocoa">{ferment.name}</span>
                  <span className="block text-sm text-cocoa-soft">
                    {ferment.level}, ready in {ferment.time}
                  </span>
                </span>
                <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep" />
              </Link>
            </li>
          ))}
        </ul>

        <details className="mt-4 rounded-[1.25rem] bg-oat p-5">
          <summary className="cursor-pointer font-medium text-cocoa">Before you start fermenting</summary>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-cocoa-soft marker:text-clay">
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
    </div>
  );
}

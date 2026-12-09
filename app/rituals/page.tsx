/*
  Daily rituals, grouped by time of day, so the page reads like a gentle day.
*/
import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/ui";
import { RITUALS, type Ritual } from "@/lib/rituals";

export const metadata: Metadata = { title: "Rituals" };

const ORDER: Ritual["when"][] = ["Morning", "Midday", "Afternoon", "Evening", "All week"];

export default function RitualsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8 md:pt-16">
      <PageIntro eyebrow="Daily rituals" title={<>A kinder day, <em className="text-clay-deep">for your gut</em></>}>
        <p>None of these cost anything. Pick one that feels easy and do it for a week before adding another.</p>
      </PageIntro>

      <div className="relative mt-12 h-48 overflow-hidden rounded-[1.75rem] md:h-64">
        <Image src="/images/figs-yoghurt.jpg" alt="Fresh figs drizzled with honey in a clay bowl" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
      </div>

      <div className="mt-14 space-y-14">
        {ORDER.map((when) => {
          const items = RITUALS.filter((ritual) => ritual.when === when);
          if (items.length === 0) return null;
          return (
            <section key={when} aria-labelledby={`when-${when}`} className="grid gap-6 md:grid-cols-[12rem_1fr]">
              <h2 id={`when-${when}`} className="display text-[1.8rem] italic text-clay-deep">
                {when}
              </h2>
              <ul className="space-y-8">
                {items.map((ritual) => (
                  <li key={ritual.title} className="border-b border-cocoa/10 pb-8 last:border-0">
                    <h3 className="display text-[1.55rem]">{ritual.title}</h3>
                    <p className="mt-2">{ritual.why}</p>
                    <p className="mt-2 text-cocoa-soft">
                      <span className="eyebrow mr-2">Try</span>
                      {ritual.how}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

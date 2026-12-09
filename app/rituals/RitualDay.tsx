"use client";
/*
  The interactive part of the Rituals page.
  - Shows each time of day with its own photo and rituals.
  - Lets someone pick ONE ritual to try this week. We remember it on
    their device and count the days, so there's a gentle sense of progress.
*/
import { useEffect, useState } from "react";
import Image from "next/image";
import { SunArc } from "@/components/SunArc";
import { Icon } from "@/components/Icon";
import { RITUALS, type Ritual } from "@/lib/rituals";
import { loadRitual, saveRitual, type ChosenRitual } from "@/lib/storage";

// One block per time of day. Each photo keeps its real width and height,
// so the layout never chops it off.
const MOMENTS: {
  when: Ritual["when"];
  roughly: string;
  sun: number; // where the sun sits, 0 = sunrise, 1 = sunset
  mood: string;
  image: { src: string; alt: string; width: number; height: number };
}[] = [
  {
    when: "Morning",
    roughly: "Around 7am",
    sun: 0.15,
    mood: "Start slowly. The first hour sets the tone for your gut and your mood.",
    image: { src: "/images/green-juice.jpg", alt: "A glass of green juice with ice, beside fresh spinach leaves", width: 1122, height: 600 },
  },
  {
    when: "Midday",
    roughly: "Around 12pm",
    sun: 0.5,
    mood: "Lunch is a meal, not a task. Give it ten unhurried minutes.",
    image: { src: "/images/nourish-bowl.jpg", alt: "Hands holding a bright bowl of vegetables and salmon", width: 736, height: 290 },
  },
  {
    when: "Afternoon",
    roughly: "Around 3pm",
    sun: 0.72,
    mood: "The slump is real. Meet it with a walk and something kind to sip.",
    image: { src: "/images/walnuts.jpg", alt: "A ceramic bowl of walnuts on a wooden table", width: 736, height: 420 },
  },
  {
    when: "Evening",
    roughly: "Around 7pm",
    sun: 0.92,
    mood: "Close the kitchen early and let your gut rest while you do.",
    image: { src: "/images/blueberries.jpg", alt: "A speckled bowl of blueberries on linen", width: 356, height: 677 },
  },
  {
    when: "All week",
    roughly: "Little and often",
    sun: 0.5,
    mood: "These are the quiet habits that add up over seven days.",
    image: { src: "/images/gut-plate-linen.jpg", alt: "A plate shaped like a stomach, filled with fruit, kimchi, oats and seeds", width: 425, height: 580 },
  },
];

// Today's date as "YYYY-MM-DD" in the person's own time zone.
function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Which day of their week they're on (1 to 7).
function dayNumber(startedOn: string): number {
  const start = new Date(startedOn + "T00:00:00");
  const now = new Date(today() + "T00:00:00");
  const days = Math.round((now.getTime() - start.getTime()) / 86_400_000) + 1;
  return Math.min(Math.max(days, 1), 7);
}

export function RitualDay() {
  const [chosen, setChosen] = useState<ChosenRitual | null>(null);

  // Read their saved choice once the page has loaded in the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setChosen(loadRitual());
  }, []);

  function choose(title: string) {
    const next = { title, startedOn: today() };
    setChosen(next);
    saveRitual(next);
  }

  function clear() {
    setChosen(null);
    saveRitual(null);
  }

  const day = chosen ? dayNumber(chosen.startedOn) : 0;

  return (
    <>
      {/* This week's ritual: the one thing they're focusing on */}
      <section className="mx-auto max-w-4xl px-5 md:px-8" aria-live="polite">
        <div className="relative z-10 mt-8 rounded-[1.6rem] bg-porcelain p-6 shadow-[0_30px_60px_-35px_rgba(62,47,37,0.5)] ring-1 ring-cocoa/5 md:-mt-14 md:p-8">
          {chosen ? (
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="eyebrow">This week you&apos;re trying</p>
                <p className="display mt-2 text-[1.9rem]">{chosen.title}</p>
              </div>
              <div>
                {/* Seven little dots, one per day, filled in as the week goes on */}
                <div className="flex gap-2" role="img" aria-label={`Day ${day} of 7`}>
                  {Array.from({ length: 7 }, (_, i) => (
                    <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < day ? "bg-clay-deep" : "bg-cocoa/10"}`} />
                  ))}
                </div>
                <p className="mt-2 text-sm text-cocoa-soft">
                  Day {day} of 7.{" "}
                  <button type="button" onClick={clear} className="underline underline-offset-4 hover:text-cocoa">
                    Choose another
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p className="display text-[1.6rem]">Choose one ritual to try this week.</p>
              <p className="text-cocoa-soft">Tap &ldquo;I&apos;ll try this&rdquo; on any of them below.</p>
            </div>
          )}
        </div>
      </section>

      {/* The day, one moment at a time. Photos swap sides as you scroll. */}
      <div className="mx-auto mt-20 max-w-6xl space-y-24 px-5 md:mt-28 md:space-y-32 md:px-8">
        {MOMENTS.map((moment, index) => {
          const rituals = RITUALS.filter((r) => r.when === moment.when);
          const imageOnRight = index % 2 === 1;
          return (
            <section
              key={moment.when}
              aria-labelledby={`moment-${index}`}
              className="grid items-start gap-10 md:grid-cols-2 md:gap-16"
            >
              <figure data-reveal="zoom" className={`md:sticky md:top-24 ${imageOnRight ? "md:order-2" : ""}`}>
                <Image
                  src={moment.image.src}
                  alt={moment.image.alt}
                  width={moment.image.width}
                  height={moment.image.height}
                  sizes="(min-width: 768px) 34rem, 100vw"
                  className={`h-auto rounded-[1.75rem] ${moment.image.height > moment.image.width ? "mx-auto w-4/5 md:w-3/4" : "w-full"}`}
                />
              </figure>

              <div>
                <div data-reveal className="flex items-center gap-4">
                  <SunArc position={moment.sun} />
                  <span className="eyebrow">{moment.roughly}</span>
                </div>
                <h2 data-reveal id={`moment-${index}`} className="display mt-4 text-[2.8rem] italic text-clay-deep md:text-[3.4rem]">
                  {moment.when}
                </h2>
                <p className="mt-3 max-w-md text-[1.05rem] text-cocoa-soft">{moment.mood}</p>

                <ul className="mt-8 space-y-4">
                  {rituals.map((ritual, ritualIndex) => {
                    const isChosen = chosen?.title === ritual.title;
                    return (
                      <li
                        key={ritual.title}
                        data-reveal
                        style={{ "--delay": `${ritualIndex * 120}ms` } as React.CSSProperties}
                        className={`rounded-[1.4rem] p-6 transition ${
                          isChosen ? "bg-oat ring-1 ring-clay/40" : "bg-porcelain ring-1 ring-cocoa/5"
                        }`}
                      >
                        <h3 className="display text-[1.55rem]">{ritual.title}</h3>
                        <p className="mt-2">{ritual.why}</p>
                        <p className="mt-3 border-l-2 border-clay/60 pl-3 text-[0.95rem] text-cocoa-soft">
                          {ritual.how}
                        </p>
                        <button
                          type="button"
                          onClick={() => choose(ritual.title)}
                          disabled={isChosen}
                          className="mt-5 inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2 text-[0.72rem] uppercase tracking-[0.16em] text-cocoa transition hover:bg-oat disabled:border-transparent disabled:bg-clay-deep disabled:text-porcelain"
                        >
                          {isChosen ? (
                            <>
                              <Icon name="check" className="h-4 w-4" /> Your ritual this week
                            </>
                          ) : (
                            "I'll try this"
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

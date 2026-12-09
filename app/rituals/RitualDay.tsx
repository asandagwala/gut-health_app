"use client";
/*
  The interactive part of the Rituals page.
  - Shows each time of day with its own photo and rituals.
  - Lets someone pick ONE ritual to try this week. We remember it on
    their device and count the days, so there's a gentle sense of progress.
*/
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { RITUALS, type Ritual } from "@/lib/rituals";
import { loadRitual, saveRitual, type ChosenRitual } from "@/lib/storage";

// One block per time of day.
// Each moment gets a drawn panel: the sun's path across a sky tinted for that time of day.
// (Every photo on the site is used once only, and the photos we have are already placed
// elsewhere. When new photos arrive, a moment can show one again; see MomentPanel.)
type Moment = {
  when: Ritual["when"];
  roughly: string;
  sun: number; // where the sun sits, 0 = sunrise, 1 = sunset
  mood: string;
  sky: [string, string]; // top and bottom colours of the panel
};

const MOMENTS: Moment[] = [
  {
    when: "Morning",
    roughly: "Around 7am",
    sun: 0.15,
    mood: "Start slowly. The first hour sets the tone for your gut and your mood.",
    sky: ["#f3dfcf", "#fbf3ea"], // pale peach dawn
  },
  {
    when: "Midday",
    roughly: "Around 12pm",
    sun: 0.5,
    mood: "Lunch is a meal, not a task. Give it ten unhurried minutes.",
    sky: ["#f1e7d6", "#fcfaf6"], // bright, soft cream
  },
  {
    when: "Afternoon",
    roughly: "Around 3pm",
    sun: 0.72,
    mood: "The slump is real. Meet it with a walk and something kind to sip.",
    sky: ["#ead8c2", "#f6ece0"], // warm sand
  },
  {
    when: "Evening",
    roughly: "Around 7pm",
    sun: 0.92,
    mood: "Close the kitchen early and let your gut rest while you do.",
    sky: ["#c99a7c", "#efd9c8"], // dusky clay
  },
  {
    when: "All week",
    roughly: "Little and often",
    sun: 0.5,
    mood: "These are the quiet habits that add up over seven days.",
    sky: ["#e4e0d2", "#f6f1ea"], // soft sage-grey
  },
];

// A large drawing of the sun's path for one moment. The dot rises into place when
// the panel scrolls into view (the "sun-rise" animation in globals.css).
function MomentPanel({ moment }: { moment: Moment }) {
  // The arc is half a circle of radius 120, centred at (160, 170).
  const angle = Math.PI * (1 - moment.sun);
  const sunX = 160 + 120 * Math.cos(angle);
  const sunY = 170 - 120 * Math.sin(angle);
  return (
    <div
      className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] md:aspect-[4/3]"
      style={{ background: `linear-gradient(to bottom, ${moment.sky[0]}, ${moment.sky[1]})` }}
    >
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* The path of the sun, dashed. */}
        <path d="M40 170a120 120 0 0 1 240 0" fill="none" stroke="#8a5f44" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
        {/* The horizon. */}
        <line x1="0" y1="170.5" x2="320" y2="170.5" stroke="#8a5f44" strokeOpacity="0.3" strokeWidth="1" />
        {/* A soft glow around the sun, then the sun itself. */}
        <g className="sun-rise">
          <circle cx={sunX} cy={sunY} r="26" fill="#fcfaf6" opacity="0.55" />
          <circle cx={sunX} cy={sunY} r="11" fill="#b48a6b" />
        </g>
      </svg>
    </div>
  );
}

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
                <MomentPanel moment={moment} />
              </figure>

              <div>
                <p data-reveal className="eyebrow">
                  {moment.roughly}
                </p>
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

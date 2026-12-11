"use client";
/*
  "Your day": a slim strip on the home page, under the word ribbon.

  It only shows for people who have set up (or started a diary or plan). It answers two
  questions in one glance, so the home page stays the beautiful page it is, but still
  works as a daily starting point:
  - Left: have I logged today? (scores, or a "Log today" button)
  - Right: where am I in the plan, and what's next?

  No box: it sits between two fine rules, like a line of contents in a magazine.
  Everything is read from this device only (lib/storage.ts).
*/
import { useEffect, useState } from "react";
import Link from "next/link";
import { FOOD_FAMILIES, STEP_NAMES } from "@/lib/rebuild";
import { loadDiary, loadPlan, loadProfile, type DiaryEntry, type PlanProgress } from "@/lib/storage";
import { daysBetween, todayString } from "@/lib/dates";
import { Icon } from "@/components/Icon";

type Day = { show: boolean; entry: DiaryEntry | null; plan: PlanProgress | null };

export function YourDay() {
  const [day, setDay] = useState<Day>({ show: false, entry: null, plan: null });

  useEffect(() => {
    const diary = loadDiary();
    const plan = loadPlan();
    const hasProfile = Boolean(loadProfile()?.ageGroup);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setDay({
      show: hasProfile || Boolean(plan) || Boolean(diary),
      entry: diary?.entries[todayString()] ?? null,
      plan,
    });
  }, []);

  // First-time visitors see the home page exactly as designed, with nothing extra.
  if (!day.show) return null;

  return (
    <section aria-labelledby="your-day" className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h2 id="your-day" className="display text-[1.3rem] italic text-clay-deep">
        Your day
      </h2>
      <div className="mt-3 grid border-y border-cocoa/15 md:grid-cols-2 md:divide-x md:divide-cocoa/15">
        {/* Today's diary */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 md:pr-8">
          {day.entry ? (
            <>
              <p className="display text-[1.6rem] leading-tight">
                Belly {day.entry.belly}, energy {day.entry.energy}, sleep {day.entry.sleep}
              </p>
              <Link href="/diary" className="text-clay-deep underline underline-offset-4">
                Edit today
              </Link>
            </>
          ) : (
            <>
              <p className="display text-[1.6rem] leading-tight">
                How do you <em>feel</em> today?
              </p>
              <Link
                href="/diary"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-clay-deep px-6 font-medium text-porcelain transition hover:bg-cocoa"
              >
                <Icon name="plus" className="h-4 w-4" />
                Log today
              </Link>
            </>
          )}
        </div>

        {/* Where they are in the plan */}
        <Link
          href="/plan"
          className="group flex items-center justify-between gap-4 border-t border-cocoa/15 py-6 md:border-t-0 md:pl-8"
        >
          <PlanLine plan={day.plan} />
          <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep transition group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

// One line for the plan: the step in italics, its name, and what's next.
function PlanLine({ plan }: { plan: PlanProgress | null }) {
  if (!plan) {
    return (
      <span>
        <span className="display block text-[1.6rem] leading-tight">Start your plan</span>
        <span className="block text-cocoa-soft">It begins with a week of warm, simple meals.</span>
      </span>
    );
  }

  let next = "";
  if (plan.step === 1) {
    const dayNumber = daysBetween(plan.startedOn, todayString()) + 1;
    next = dayNumber >= 7 ? `Day ${dayNumber}. Ready for step 2?` : `Day ${dayNumber} of about 7`;
  } else if (plan.step === 2) {
    const family = FOOD_FAMILIES.find((item) => !plan.families[item.family]);
    next = family ? `Next: ${family.family.toLowerCase()}` : "Every food group tried";
  } else {
    next = "One fermented food this week";
  }

  return (
    <span>
      <span className="display block text-[1rem] italic text-clay-deep">Step {plan.step}</span>
      <span className="display block text-[1.6rem] leading-tight">{STEP_NAMES[plan.step]}</span>
      <span className="block text-cocoa-soft">{next}</span>
    </span>
  );
}

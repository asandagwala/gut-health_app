"use client";
/*
  The Today tab: the screen people see every time they open the app.

  Like a fitness app's home screen, it answers three questions at a glance:
  1. Have I logged today? (and a big button to do it)
  2. What should I do in my plan right now?
  3. Where do I go for meal ideas, my daily habit, reminders?

  First-time visitors (nothing saved yet) see a short welcome with one button instead.
  Everything is read from this device only (lib/storage.ts).
*/
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FOOD_FAMILIES, STEP_NAMES } from "@/lib/rebuild";
import {
  loadDiary,
  loadPlan,
  loadProfile,
  loadRitual,
  type ChosenRitual,
  type Diary,
  type PlanProgress,
} from "@/lib/storage";
import { addDays, daysBetween, fromDateString, todayString } from "@/lib/dates";
import { Icon, type IconName } from "@/components/Icon";

type Saved = { diary: Diary | null; plan: PlanProgress | null; ritual: ChosenRitual | null; hasProfile: boolean };

// "Good morning" and friends, from the device's clock.
function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// The three shortcuts at the bottom of Today.
const SHORTCUTS: { href: string; label: string; icon: IconName }[] = [
  { href: "/meals", label: "Meal ideas from my fridge", icon: "camera" },
  { href: "/habits", label: "Pick a daily habit", icon: "sun" },
  { href: "/reminders", label: "Set reminders", icon: "bell" },
];

export function TodayView() {
  // null until we've read the device, so nothing flashes the wrong screen.
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setSaved({
      diary: loadDiary(),
      plan: loadPlan(),
      ritual: loadRitual(),
      hasProfile: Boolean(loadProfile()?.ageGroup),
    });
  }, []);

  if (!saved) return <div className="min-h-[60vh]" aria-busy="true" />;

  const isNew = !saved.hasProfile && !saved.plan && !saved.diary;
  if (isNew) return <Welcome />;

  const today = todayString();
  const todayEntry = saved.diary?.entries[today];
  const lastSeven = Array.from({ length: 7 }, (_, index) => addDays(today, index - 6));
  const loggedThisWeek = lastSeven.filter((day) => saved.diary?.entries[day]).length;

  return (
    <div className="space-y-5">
      <h1 className="display rise text-[2.2rem] leading-tight md:text-[2.8rem]">{greeting()}</h1>

      {/* ---------- 1. Today's diary ---------- */}
      <section aria-labelledby="today-log" className="rounded-[1.75rem] bg-porcelain p-5 ring-1 ring-cocoa/5 md:p-7">
        <h2 id="today-log" className="font-medium text-cocoa-soft">
          Today&apos;s diary
        </h2>
        {todayEntry ? (
          <>
            <p className="display mt-1 text-[1.5rem]">
              Belly {todayEntry.belly}, energy {todayEntry.energy}, sleep {todayEntry.sleep}
            </p>
            <Link href="/diary" className="mt-3 inline-block text-clay-deep underline underline-offset-4">
              Edit today
            </Link>
          </>
        ) : (
          <>
            <p className="display mt-1 text-[1.5rem]">How do you feel today?</p>
            <Link
              href="/diary"
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-clay-deep px-6 font-medium text-porcelain transition hover:bg-cocoa"
            >
              <Icon name="plus" className="h-4 w-4" />
              Log today
            </Link>
          </>
        )}

        {/* The week at a glance: a filled dot for each day logged. */}
        <div className="mt-5 flex items-center gap-3">
          <ol className="flex gap-1.5" aria-hidden="true">
            {lastSeven.map((day) => (
              <li
                key={day}
                title={fromDateString(day).toLocaleDateString("en-ZA", { weekday: "short" })}
                className={`h-2.5 w-2.5 rounded-full ${saved.diary?.entries[day] ? "bg-clay-deep" : "bg-cocoa/15"}`}
              />
            ))}
          </ol>
          <p className="text-sm text-cocoa-soft">Logged {loggedThisWeek} of the last 7 days</p>
        </div>
      </section>

      {/* ---------- 2. Your plan, right now ---------- */}
      <section aria-labelledby="today-plan" className="rounded-[1.75rem] bg-oat p-5 md:p-7">
        <h2 id="today-plan" className="font-medium text-cocoa-soft">
          Your plan
        </h2>
        <PlanNow plan={saved.plan} />
      </section>

      {/* This week's habit, if they picked one. */}
      {saved.ritual ? (
        <Link
          href="/habits"
          className="flex items-center justify-between gap-4 rounded-[1.75rem] bg-porcelain p-5 ring-1 ring-cocoa/5 transition hover:ring-cocoa/25 md:p-7"
        >
          <span>
            <span className="block font-medium text-cocoa-soft">This week&apos;s habit</span>
            <span className="display mt-1 block text-[1.4rem]">{saved.ritual.title}</span>
          </span>
          <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep" />
        </Link>
      ) : null}

      {/* ---------- 3. Shortcuts ---------- */}
      <nav aria-label="Shortcuts">
        <ul className="grid gap-2 sm:grid-cols-3">
          {SHORTCUTS.map((shortcut) => (
            <li key={shortcut.href}>
              <Link
                href={shortcut.href}
                className="flex min-h-14 items-center gap-3 rounded-[1.25rem] bg-porcelain px-4 py-3 ring-1 ring-cocoa/5 transition hover:ring-cocoa/25"
              >
                <Icon name={shortcut.icon} className="h-5 w-5 shrink-0 text-clay-deep" />
                <span className="text-cocoa">{shortcut.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// What to do in the plan today, in one or two lines and one link.
function PlanNow({ plan }: { plan: PlanProgress | null }) {
  if (!plan) {
    return (
      <>
        <p className="display mt-1 text-[1.5rem]">You haven&apos;t started yet.</p>
        <p className="mt-1 text-cocoa-soft">It begins with a week of simple, warm meals.</p>
        <PlanLink>See the plan</PlanLink>
      </>
    );
  }

  if (plan.step === 1) {
    const day = daysBetween(plan.startedOn, todayString()) + 1;
    return (
      <>
        <p className="display mt-1 text-[1.5rem]">
          Step 1: {STEP_NAMES[1]}, day {day}
        </p>
        <p className="mt-1 text-cocoa-soft">
          {day >= 7 ? "Feeling calmer? You can move on to step 2." : "Keep meals warm, simple and cooked."}
        </p>
        <PlanLink>{day >= 7 ? "Go to step 2" : "See what to eat"}</PlanLink>
      </>
    );
  }

  if (plan.step === 2) {
    const next = FOOD_FAMILIES.find((family) => !plan.families[family.family]);
    return (
      <>
        <p className="display mt-1 text-[1.5rem]">Step 2: {STEP_NAMES[2]}</p>
        <p className="mt-1 text-cocoa-soft">
          {next ? `Next to try: ${next.family.toLowerCase()}. ${next.tryThis}` : "You've tried every food group. Well done."}
        </p>
        <PlanLink>{next ? "Mark how it went" : "Go to step 3"}</PlanLink>
      </>
    );
  }

  return (
    <>
      <p className="display mt-1 text-[1.5rem]">Step 3: {STEP_NAMES[3]}</p>
      <p className="mt-1 text-cocoa-soft">Add one fermented food this week, like sauerkraut or kefir.</p>
      <PlanLink>See fermented swaps</PlanLink>
    </>
  );
}

function PlanLink({ children }: { children: React.ReactNode }) {
  return (
    <Link href="/plan" className="mt-3 inline-flex items-center gap-2 text-clay-deep underline underline-offset-4">
      {children}
      <Icon name="arrow" className="h-4 w-4" />
    </Link>
  );
}

// The first-visit screen: what this is, in two sentences, and one button.
function Welcome() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
      <div className="rise">
        <h1 className="display text-[2.6rem] leading-[1.05] md:text-[3.6rem]">
          Heal your gut with <em className="text-clay-deep">simple food.</em>
        </h1>
        <p className="mt-4 max-w-md text-[1.08rem] text-cocoa-soft">
          Eat warm, simple meals for a week. Then bring everyday foods back one at a time, and log how you feel. No
          strict diet, and no cutting foods out for good.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            href="/setup"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-clay-deep px-7 font-medium text-porcelain transition hover:bg-cocoa"
          >
            Get started
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <Link href="/plan" className="text-cocoa-soft underline underline-offset-4 hover:text-cocoa">
            Look around first
          </Link>
        </div>
        <p className="mt-4 text-sm text-cocoa-soft">Setting up takes about a minute. Your answers stay on this device.</p>
      </div>
      <figure className="rise overflow-hidden rounded-[2rem]">
        <Image
          src="/images/bowl-in-hands.jpg"
          alt="Hands holding a bowl of salmon, tomatoes, broccoli and lime"
          width={736}
          height={345}
          priority
          sizes="(min-width: 768px) 28rem, 100vw"
          className="h-auto w-full"
        />
      </figure>
    </div>
  );
}

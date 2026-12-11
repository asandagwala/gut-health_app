"use client";
/*
  The Today tab: the screen people see every time they open the app.

  Two versions:
  - First visit (nothing saved yet): <Welcome />, a full-screen photo opening, the three steps
    in a line each, and "Happy gut, happy life." on the beach photo. One clear button: Get started.
  - Every visit after that: the daily screen, laid out like a magazine cover rather than a dashboard.
    Date and greeting, a cover photo, then three quiet sections divided by fine lines:
    1. Have I logged today? (and the button to do it)
    2. What should I do in my plan right now? (on the sculpted linen photo)
    3. Where else can I go? (a menu-style list)

  Photos used here and nowhere else: ferment-board, beach-twirl, pumpkin-close, sculpted-linen.
  Everything shown is read from this device only (lib/storage.ts).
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
import { Icon } from "@/components/Icon";
import { ButtonLink } from "@/components/ui";
import { Parallax } from "@/components/motion/Parallax";

type Saved = { diary: Diary | null; plan: PlanProgress | null; ritual: ChosenRitual | null; hasProfile: boolean };

// "morning", "afternoon" or "evening", from the device's clock.
function partOfDay(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

// The menu at the bottom of Today: plain rows, like a restaurant menu.
const SHORTCUTS: { href: string; label: string; hint: string }[] = [
  { href: "/meals", label: "Meal ideas", hint: "From what's in your fridge" },
  { href: "/habits", label: "Daily habits", hint: "One small thing this week" },
  { href: "/reminders", label: "Reminders", hint: "A gentle nudge at times you choose" },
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

  if (!saved) return <div className="min-h-[80vh]" aria-busy="true" />;

  const isNew = !saved.hasProfile && !saved.plan && !saved.diary;
  if (isNew) return <Welcome />;

  const today = todayString();
  const todayEntry = saved.diary?.entries[today];
  const lastSeven = Array.from({ length: 7 }, (_, index) => addDays(today, index - 6));
  const loggedThisWeek = lastSeven.filter((day) => saved.diary?.entries[day]).length;
  const dateLine = fromDateString(today).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      {/* ---------- The cover: date, greeting, photo ---------- */}
      <header className="rise">
        <p className="text-cocoa-soft">{dateLine}</p>
        <h1 className="display mt-1 text-[2.8rem] leading-[1.05] md:text-[3.6rem]">
          Good <em className="text-clay-deep">{partOfDay()}</em>
        </h1>
      </header>
      <figure className="rise mt-6 overflow-hidden rounded-[2rem]" style={{ animationDelay: "120ms" }}>
        <Image
          src="/images/pumpkin-close.jpg"
          alt="A bowl of green pumpkin seeds"
          width={736}
          height={360}
          priority
          sizes="(min-width: 768px) 44rem, 100vw"
          className="aspect-[2/1] h-auto w-full object-cover"
        />
      </figure>

      {/* ---------- 1. Today's diary ---------- */}
      <section aria-labelledby="today-log" className="mt-10 border-t border-cocoa/15 pt-6">
        <h2 id="today-log" className="text-cocoa-soft">
          Today&apos;s diary
        </h2>
        {todayEntry ? (
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            {/* Three scores side by side, set large like the numbers in a magazine spread. */}
            <dl className="flex gap-8">
              {(["belly", "energy", "sleep"] as const).map((key) => (
                <div key={key}>
                  <dt className="text-sm capitalize text-cocoa-soft">{key}</dt>
                  <dd className="display text-[2.4rem] leading-none">
                    {todayEntry[key]}
                    <span className="text-[1rem] text-cocoa-soft">/5</span>
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/diary" className="text-clay-deep underline underline-offset-4">
              Edit today
            </Link>
          </div>
        ) : (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <p className="display text-[1.8rem] leading-tight">
              How do you <em>feel</em> today?
            </p>
            <Link
              href="/diary"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-clay-deep px-6 font-medium text-porcelain transition hover:bg-cocoa"
            >
              <Icon name="plus" className="h-4 w-4" />
              Log today
            </Link>
          </div>
        )}

        {/* The week at a glance: a filled dot for each day logged. */}
        <div className="mt-5 flex items-center gap-3">
          <ol className="flex gap-1.5" aria-hidden="true">
            {lastSeven.map((day) => (
              <li
                key={day}
                className={`h-2 w-2 rounded-full ${saved.diary?.entries[day] ? "bg-clay-deep" : "bg-cocoa/15"}`}
              />
            ))}
          </ol>
          <p className="text-sm text-cocoa-soft">Logged {loggedThisWeek} of the last 7 days</p>
        </div>
      </section>

      {/* ---------- 2. Your plan, on the sculpted linen photo ---------- */}
      <section aria-labelledby="today-plan" className="relative mt-10 overflow-hidden rounded-[2rem]">
        <Image src="/images/sculpted-linen.jpg" alt="" fill sizes="(min-width: 768px) 44rem, 100vw" className="object-cover" />
        {/* A pale wash over the fabric keeps the words easy to read. */}
        <div className="absolute inset-0 bg-linen/70" />
        <div className="relative px-6 py-10 md:px-10 md:py-12">
          <h2 id="today-plan" className="text-cocoa-soft">
            Your plan
          </h2>
          <PlanNow plan={saved.plan} />
        </div>
      </section>

      {/* This week's habit, if they picked one. */}
      {saved.ritual ? (
        <section aria-labelledby="today-habit" className="mt-10 border-t border-cocoa/15 pt-6">
          <h2 id="today-habit" className="text-cocoa-soft">
            This week&apos;s habit
          </h2>
          <Link href="/habits" className="group mt-1 flex items-center justify-between gap-4">
            <span className="display text-[1.8rem] leading-tight">{saved.ritual.title}</span>
            <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep transition group-hover:translate-x-1" />
          </Link>
        </section>
      ) : null}

      {/* ---------- 3. The menu ---------- */}
      <nav aria-label="Shortcuts" className="mt-10 border-t border-cocoa/15">
        <ul>
          {SHORTCUTS.map((shortcut) => (
            <li key={shortcut.href} className="border-b border-cocoa/10">
              <Link href={shortcut.href} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                <span>
                  <span className="display block text-[1.35rem] leading-tight">{shortcut.label}</span>
                  <span className="block text-sm text-cocoa-soft">{shortcut.hint}</span>
                </span>
                <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// What to do in the plan today: the step, one line of advice, one link.
function PlanNow({ plan }: { plan: PlanProgress | null }) {
  let title = "You haven't started yet";
  let advice = "It begins with a week of simple, warm meals.";
  let link = "See the plan";

  if (plan?.step === 1) {
    const day = daysBetween(plan.startedOn, todayString()) + 1;
    title = STEP_NAMES[1];
    advice =
      day >= 7
        ? `Day ${day}. Feeling calmer? You can move on to step 2.`
        : `Day ${day} of about 7. Keep meals warm, simple and cooked.`;
    link = day >= 7 ? "Go to step 2" : "See what to eat";
  } else if (plan?.step === 2) {
    const next = FOOD_FAMILIES.find((family) => !plan.families[family.family]);
    title = STEP_NAMES[2];
    advice = next ? `Next to try: ${next.family.toLowerCase()}. ${next.tryThis}` : "You've tried every food group. Well done.";
    link = next ? "Mark how it went" : "Go to step 3";
  } else if (plan?.step === 3) {
    title = STEP_NAMES[3];
    advice = "Add one fermented food this week, like sauerkraut or kefir.";
    link = "See fermented swaps";
  }

  return (
    <>
      {plan ? <p className="display mt-3 text-[1.2rem] italic text-clay-deep">Step {plan.step}</p> : null}
      <p className="display mt-1 text-[2rem] leading-tight md:text-[2.4rem]">{title}</p>
      <p className="mt-2 max-w-md text-cocoa">{advice}</p>
      <Link
        href="/plan"
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/25 bg-porcelain/70 px-5 font-medium text-cocoa transition hover:bg-porcelain"
      >
        {link}
        <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </>
  );
}

// The three steps, as the welcome describes them.
const WELCOME_STEPS = [
  { title: "Calm your gut", text: "A week of warm, simple, cooked meals." },
  { title: "Bring foods back", text: "One food group at a time, in small amounts." },
  { title: "Ferment and keep going", text: "Fermented foods for the ones that still bother you." },
];

// The first-visit screen: a full-screen opening, the three steps, and the beach band.
function Welcome() {
  return (
    <>
      {/* Full screen below the 4rem header. "svh" ignores the phone's sliding address bar.
          The flat cocoa shade keeps the white headline easy to read on the photo. */}
      <section className="relative h-[calc(100svh-4rem)] min-h-[34rem] overflow-hidden bg-cocoa text-porcelain">
        <Image
          src="/images/ferment-board.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-cocoa/55" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-28 md:px-8 md:pb-20">
          <h1 className="display rise max-w-3xl text-[2.8rem] leading-[1.05] sm:text-[3.8rem] lg:text-[5rem]">
            Heal your gut with <em className="text-[#f0c9a8]">simple food.</em>
          </h1>
          <p className="rise mt-5 max-w-md text-[1.08rem] text-porcelain/85" style={{ animationDelay: "120ms" }}>
            Eat warm, simple meals for a week. Then bring everyday foods back, one at a time, and notice how you feel.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "200ms" }}>
            <ButtonLink href="/setup">Get started</ButtonLink>
            <ButtonLink href="/plan" variant="onDark">
              Look around first
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* The three steps, each a line, divided by fine rules. */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24" aria-labelledby="welcome-steps">
        <h2 id="welcome-steps" data-reveal className="display max-w-xl text-[2.2rem] leading-tight md:text-[2.8rem]">
          No strict diet. <em className="text-clay-deep">Just three steps.</em>
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {WELCOME_STEPS.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--delay": `${index * 140}ms` } as React.CSSProperties}
              className="border-t border-cocoa/15 pt-5"
            >
              <h3 className="display text-[1.6rem] leading-tight">{step.title}</h3>
              <p className="mt-2 text-cocoa-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Happy gut, happy life. The words sit in the open sky, so they never cover the dancer. */}
      <section className="mx-auto max-w-6xl px-3 md:px-8">
        <Parallax strength={50} className="h-[26rem] rounded-[2rem] md:h-[34rem]">
          <Image
            src="/images/beach-twirl.jpg"
            alt="A woman twirling on the beach at sunset, arms open"
            fill
            sizes="(min-width: 1152px) 72rem, 100vw"
            className="object-cover object-[55%_100%]"
          />
          <div className="absolute inset-x-0 top-0 px-6 pt-20 text-center md:pt-24">
            <p data-reveal className="display text-[2.6rem] text-cocoa sm:text-[3.2rem] md:text-[4.4rem]">
              Happy gut,
            </p>
            <p
              data-reveal
              style={{ "--delay": "350ms" } as React.CSSProperties}
              className="mt-1 font-[family-name:var(--font-script)] text-[3rem] leading-tight text-clay-deep sm:text-[3.8rem] md:text-[5.4rem]"
            >
              happy life.
            </p>
          </div>
        </Parallax>
      </section>

      {/* One last, quiet invitation. */}
      <section className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8">
        <p data-reveal className="text-cocoa-soft">
          Setting up takes about a minute. Your answers stay on this device.
        </p>
        <div data-reveal className="mt-5 flex justify-center">
          <ButtonLink href="/setup">Get started</ButtonLink>
        </div>
      </section>
    </>
  );
}

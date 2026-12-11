"use client";
/*
  The Plan tab: three steps, with progress saved on this device (lib/storage.ts, "plan").

  Kept short on purpose. Each step shows one idea, a short list, and one clear action:
  1. Calm your gut: simple, warm meals for about a week. Action: "My gut feels calmer".
  2. Bring foods back: one food group at a time. Action: mark each "Went fine" or "Bothered me".
  3. Ferment and keep going: swap hard foods for fermented ones.

  People can open any step to read it, but the app remembers which one they're on,
  and Today shows that step.

  Look: editorial, not dashboard. Chapter-style tabs with a fine underline, a generous photo
  to open each step, serif headings with an italic turn, and lists divided by fine rules
  (like a menu) instead of boxes.
*/
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CALMING_FOODS,
  CALMING_HABITS,
  FERMENT_SWAPS,
  FLAVOUR_TIPS,
  FOOD_FAMILIES,
  STEP_NAMES,
} from "@/lib/rebuild";
import { loadPlan, savePlan, type FamilyResult, type PlanProgress, type PlanStep } from "@/lib/storage";
import { daysBetween, todayString } from "@/lib/dates";
import { RegionFoods } from "@/components/RegionFoods";
import { Icon } from "@/components/Icon";

// One photo per step, each used only here. "contain" is for the plate, which sits on white
// and must not be cropped.
const STEP_PHOTOS: Record<
  PlanStep,
  { src: string; alt: string; width: number; height: number; aspect: string; contain?: boolean }
> = {
  1: {
    src: "/images/cucumber-water.jpg",
    alt: "Slices of cucumber in a glass as water is poured over them",
    width: 732,
    height: 850,
    aspect: "aspect-[4/3]",
  },
  2: {
    src: "/images/gut-reset-plate.jpg",
    alt: "An apple-shaped plate with yoghurt, chia seeds, green apple, artichoke and a small bowl of miso",
    width: 680,
    height: 665,
    aspect: "aspect-[4/3]",
    contain: true,
  },
  3: {
    src: "/images/ferment-shelf.jpg",
    alt: "A row of glass jars on a wooden shelf, filled with red and amber ferments",
    width: 1800,
    height: 1192,
    aspect: "aspect-[3/2]",
  },
};

// The opening of each step: a large photo, then the headline under it (never over it).
function StepOpener({ step, children }: { step: PlanStep; children: React.ReactNode }) {
  const photo = STEP_PHOTOS[step];
  return (
    <header>
      <figure className={`rise overflow-hidden rounded-[2rem] ${photo.contain ? "bg-white" : ""}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 768px) 44rem, 100vw"
          className={`${photo.aspect} w-full ${photo.contain ? "object-contain p-4" : "object-cover"}`}
        />
      </figure>
      <div className="mt-7">{children}</div>
    </header>
  );
}

// A small heading for a part of a step, sitting on a fine rule.
function PartTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="display border-t border-cocoa/15 pt-5 text-[1.5rem] italic text-clay-deep">{children}</h3>;
}

// A tuck-away row (for extras), set between fine rules rather than in a box.
function Extra({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-cocoa/15 py-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-cocoa">
        <span className="display text-[1.3rem]">{title}</span>
        {/* Turns into a cross when open, so it's clear the row expands. */}
        <Icon name="plus" className="h-4 w-4 shrink-0 text-clay-deep transition group-open:rotate-45" />
      </summary>
      <div className="pt-3">{children}</div>
    </details>
  );
}

const solidButton =
  "min-h-12 w-full rounded-full bg-clay-deep px-7 text-[1rem] font-medium text-porcelain transition hover:bg-cocoa sm:w-auto";

export function PlanTracker() {
  const [plan, setPlan] = useState<PlanProgress | null>(null);
  const [viewing, setViewing] = useState<PlanStep>(1);

  // Load saved progress, and open the step they're on.
  useEffect(() => {
    const saved = loadPlan();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setPlan(saved);
    if (saved) setViewing(saved.step);
  }, []);

  // Save and show the new progress in one go.
  function update(next: PlanProgress) {
    savePlan(next);
    setPlan(next);
  }

  function start() {
    update({ step: 1, startedOn: todayString(), families: {} });
    setViewing(1);
  }

  function goToStep(step: PlanStep) {
    const base = plan ?? { step: 1 as PlanStep, startedOn: todayString(), families: {} };
    update({ ...base, step });
    setViewing(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function mark(family: string, result: FamilyResult) {
    const base = plan ?? { step: 2 as PlanStep, startedOn: todayString(), families: {} };
    const families = { ...base.families };
    // Tapping the same answer again clears it, in case someone tapped by mistake.
    if (families[family]?.result === result) delete families[family];
    else families[family] = { result, triedOn: todayString() };
    update({ ...base, families });
  }

  const triedCount = Object.keys(plan?.families ?? {}).length;
  const nextFamily = FOOD_FAMILIES.find((family) => !plan?.families[family.family]);
  const daysIn = plan ? daysBetween(plan.startedOn, todayString()) + 1 : 0;

  return (
    <div className="space-y-10">
      {/* ---------- The three steps, as chapter tabs with a fine underline ---------- */}
      <div role="tablist" aria-label="Plan steps" className="grid grid-cols-3 border-b border-cocoa/15">
        {([1, 2, 3] as PlanStep[]).map((step) => {
          const isOpen = viewing === step;
          const isCurrent = plan?.step === step;
          const isDone = plan ? step < plan.step : false;
          return (
            <button
              key={step}
              type="button"
              role="tab"
              aria-selected={isOpen}
              onClick={() => setViewing(step)}
              className={`-mb-px flex min-h-20 flex-col items-start justify-end border-b-2 pb-3 pr-2 text-left transition ${
                isOpen ? "border-clay-deep text-cocoa" : "border-transparent text-cocoa-soft hover:text-cocoa"
              }`}
            >
              {/* A dot marks where you are and a tick marks a finished step. The words are there
                  for screen readers, which can't see the dot. */}
              <span className="display flex items-center gap-1.5 text-[0.95rem] italic text-clay-deep">
                Step {step}
                {isCurrent ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" /> : null}
                {isDone ? <Icon name="check" className="h-3.5 w-3.5" /> : null}
                <span className="sr-only">{isDone ? ", done" : isCurrent ? ", you're here" : ""}</span>
              </span>
              <span className="display mt-1 text-[1.1rem] leading-tight md:text-[1.3rem]">{STEP_NAMES[step]}</span>
            </button>
          );
        })}
      </div>

      {/* A gentle start, only before someone has begun. */}
      {!plan ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cocoa/15 pb-8">
          <p className="display max-w-xs text-[1.4rem] leading-snug">
            Ready? Start step 1 today, and <em>we&apos;ll count the days.</em>
          </p>
          <button type="button" onClick={start} className={solidButton}>
            Start today
          </button>
        </div>
      ) : null}

      {/* ---------- Step 1 ---------- */}
      {viewing === 1 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[1]} className="space-y-10">
          <StepOpener step={1}>
            {plan?.step === 1 ? <p className="text-clay-deep">Day {daysIn} of about 7</p> : null}
            <h2 className="display mt-1 text-[2.4rem] leading-[1.05] md:text-[3rem]">
              Eat simply, <em className="text-clay-deep">for about a week</em>
            </h2>
            <p className="mt-4 max-w-xl text-cocoa-soft">
              Warm, cooked, plain food is easy to digest, so your gut gets a rest and bloating settles.
            </p>
          </StepOpener>

          {/* What to eat, set like a menu: two columns, fine rules, no boxes. */}
          <div>
            <PartTitle>What to eat</PartTitle>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7">
              {CALMING_FOODS.map((group) => (
                <div key={group.title}>
                  <h4 className="font-medium text-cocoa">{group.title}</h4>
                  <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-snug text-cocoa-soft">
                    {group.foods.map((food) => (
                      <li key={food}>{food}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <PartTitle>How to eat</PartTitle>
            <ul className="mt-4 space-y-2.5 text-cocoa">
              {CALMING_HABITS.map((habit) => (
                <li key={habit} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>{habit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Start close to home: your gut is used to the food that grows near you.
              (This section used to be on the home page.) */}
          <section aria-labelledby="home-food-title" className="border-t border-cocoa/15 pt-8">
            <h3 id="home-food-title" data-reveal className="display text-[2.2rem] leading-[1.05] md:text-[2.8rem]">
              Your gut knows <em className="text-clay-deep">where you grew up</em>
            </h3>
            <p data-reveal className="mt-4 text-cocoa-soft">
              Your gut bacteria are used to the food that grows near you. Start there, then add the rest slowly.
            </p>
            <div data-reveal className="mt-8">
              <RegionFoods />
            </div>
          </section>

          {/* An extra that not everyone needs: tucked away, one tap to open. */}
          <div className="border-t border-cocoa/15">
            <Extra title="Cooking without onion and garlic">
              <ul className="space-y-2 text-cocoa-soft">
                {FLAVOUR_TIPS.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </Extra>
          </div>

          <button type="button" onClick={() => goToStep(2)} className={solidButton}>
            My gut feels calmer. Go to step 2
          </button>
        </section>
      ) : null}

      {/* ---------- Step 2 ---------- */}
      {viewing === 2 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[2]} className="space-y-10">
          <StepOpener step={2}>
            <p className="text-clay-deep">
              {triedCount} of {FOOD_FAMILIES.length} tried
            </p>
            <h2 className="display mt-1 text-[2.4rem] leading-[1.05] md:text-[3rem]">
              Bring foods back, <em className="text-clay-deep">one at a time</em>
            </h2>
            <p className="mt-4 max-w-xl text-cocoa-soft">
              Try a small portion of one food group. The next day, eat simply again and notice how you feel. Then mark
              how it went.
            </p>
          </StepOpener>

          {/* One row per food group, divided by fine rules. */}
          <ul className="border-t border-cocoa/15">
            {FOOD_FAMILIES.map((family) => {
              const result = plan?.families[family.family]?.result;
              const isNext = nextFamily?.family === family.family;
              return (
                <li key={family.family} className="border-b border-cocoa/15 py-6">
                  {isNext ? <p className="display text-[1rem] italic text-clay-deep">Try this next</p> : null}
                  <h3 className="display text-[1.6rem] leading-tight">{family.family}</h3>
                  <p className="mt-1 text-cocoa-soft">Start with: {family.tryThis}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => mark(family.family, "fine")}
                      aria-pressed={result === "fine"}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/20 px-5 text-[0.95rem] transition hover:border-cocoa/45 aria-pressed:border-clay-deep aria-pressed:bg-clay-deep aria-pressed:text-porcelain"
                    >
                      {result === "fine" ? <Icon name="check" className="h-4 w-4" /> : null}
                      Went fine
                    </button>
                    <button
                      type="button"
                      onClick={() => mark(family.family, "bothered")}
                      aria-pressed={result === "bothered"}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/20 px-5 text-[0.95rem] transition hover:border-cocoa/45 aria-pressed:border-cocoa aria-pressed:bg-cocoa aria-pressed:text-porcelain"
                    >
                      Bothered me
                    </button>
                  </div>

                  {result === "bothered" ? (
                    <p className="mt-3 text-sm text-cocoa">
                      Don&apos;t give it up. Wait a few days, then try half the amount, or try it fermented.
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <button type="button" onClick={() => goToStep(3)} className={solidButton}>
            Go to step 3
          </button>
        </section>
      ) : null}

      {/* ---------- Step 3 ---------- */}
      {viewing === 3 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[3]} className="space-y-10">
          <StepOpener step={3}>
            <h2 className="display text-[2.4rem] leading-[1.05] md:text-[3rem]">
              Ferment, <em className="text-clay-deep">and keep it simple</em>
            </h2>
            <p className="mt-4 max-w-xl text-cocoa-soft">
              Fermenting lets good bacteria do some of the digesting for you, so foods that still bother you often sit
              better fermented. From here, keep eating simple meals with lots of different plants.
            </p>
          </StepOpener>

          {/* The swaps, set like a menu: "instead of" above, the easier choice in serif. */}
          <div>
            <PartTitle>Easier swaps</PartTitle>
            <ul className="mt-2">
              {FERMENT_SWAPS.map((swap) => {
                const words = (
                  <span>
                    <span className="block text-sm text-cocoa-soft">Instead of {swap.hard.toLowerCase()}</span>
                    <span className="display block text-[1.45rem] leading-tight">{swap.easier}</span>
                  </span>
                );
                return (
                  <li key={swap.hard} className="border-b border-cocoa/10">
                    {swap.href ? (
                      <Link href={swap.href} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                        {words}
                        <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep transition group-hover:translate-x-1" />
                      </Link>
                    ) : (
                      // Something to buy, not a recipe: no arrow, so it doesn't look clickable.
                      <div className="flex min-h-16 items-center py-4">{words}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Safety, always visible but quiet. */}
      <p className="border-t border-cocoa/15 pt-5 text-sm text-cocoa-soft">
        If you have IBS, coeliac disease, Crohn&apos;s or colitis, or you&apos;re pregnant, do this with your doctor or a
        dietitian. See a doctor first if you have blood in your stool, weight loss you can&apos;t explain, or pain that
        wakes you at night.
      </p>
    </div>
  );
}

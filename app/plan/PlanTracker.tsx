"use client";
/*
  The Plan tab: three steps, with progress saved on this device (lib/storage.ts, "plan").

  Kept short on purpose. Each step shows one idea, a short list, and one clear action:
  1. Calm your gut: simple, warm meals for about a week. Action: "My gut feels calmer".
  2. Bring foods back: one food group at a time. Action: mark each "Went fine" or "Bothered me".
  3. Ferment and keep going: swap hard foods for fermented ones.

  People can open any step to read it, but the app remembers which one they're on,
  and Today shows that step.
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

// One photo per step. "contain" is for the plate, which sits on a white background and must not be cropped.
const STEP_PHOTOS: Record<PlanStep, { src: string; alt: string; width: number; height: number; contain?: boolean }> = {
  1: { src: "/images/cucumber-water.jpg", alt: "Slices of cucumber in a glass as water is poured over them", width: 732, height: 850 },
  2: {
    src: "/images/gut-reset-plate.jpg",
    alt: "An apple-shaped plate with yoghurt, chia seeds, green apple, artichoke and a small bowl of miso",
    width: 680,
    height: 665,
    contain: true,
  },
  3: {
    src: "/images/ferment-shelf.jpg",
    alt: "A row of glass jars on a wooden shelf, filled with red and amber ferments",
    width: 1800,
    height: 1192,
  },
};

function StepPhoto({ step }: { step: PlanStep }) {
  const photo = STEP_PHOTOS[step];
  return (
    <figure className={`overflow-hidden rounded-[1.5rem] ${photo.contain ? "bg-white" : ""}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 768px) 44rem, 100vw"
        className={`aspect-[16/7] w-full ${photo.contain ? "object-contain p-3" : "object-cover"}`}
      />
    </figure>
  );
}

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
    <div className="space-y-8">
      {/* ---------- The three steps, as tabs ---------- */}
      <div role="tablist" aria-label="Plan steps" className="grid grid-cols-3 gap-2">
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
              className={`flex min-h-20 flex-col items-start justify-between rounded-[1.25rem] p-3 text-left transition md:p-4 ${
                isOpen ? "bg-clay-deep text-porcelain" : "bg-porcelain text-cocoa ring-1 ring-cocoa/10 hover:ring-cocoa/25"
              }`}
            >
              <span className={`text-[0.8rem] ${isOpen ? "text-porcelain/80" : "text-cocoa-soft"}`}>
                Step {step}
                {isDone ? " (done)" : isCurrent ? " (you're here)" : ""}
              </span>
              <span className="mt-1 text-[0.95rem] font-medium leading-tight">{STEP_NAMES[step]}</span>
            </button>
          );
        })}
      </div>

      {/* A gentle start button, only before someone has begun. */}
      {!plan ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-oat p-5">
          <p className="text-cocoa">Ready? Start step 1 today, and we&apos;ll keep track of your days.</p>
          <button
            type="button"
            onClick={start}
            className="min-h-12 rounded-full bg-clay-deep px-6 text-[1rem] font-medium text-porcelain transition hover:bg-cocoa"
          >
            Start today
          </button>
        </div>
      ) : null}

      {/* ---------- Step 1 ---------- */}
      {viewing === 1 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[1]} className="space-y-6">
          <StepPhoto step={1} />
          <div>
            <h2 className="display text-[1.9rem]">Eat simply for about a week</h2>
            {plan?.step === 1 ? <p className="mt-1 text-clay-deep">Day {daysIn} of about 7</p> : null}
            <p className="mt-2 text-cocoa-soft">
              Warm, cooked, plain food is easy to digest, so your gut gets a rest and bloating settles.
            </p>
          </div>

          {/* Two across even on phones: the lists are short, so this halves the scrolling. */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {CALMING_FOODS.map((group) => (
              <div key={group.title} className="rounded-[1.25rem] bg-porcelain p-4 ring-1 ring-cocoa/5 md:p-5">
                <h3 className="font-medium text-cocoa">{group.title}</h3>
                <ul className="mt-2 space-y-1 text-[0.95rem] leading-snug text-cocoa-soft">
                  {group.foods.map((food) => (
                    <li key={food}>{food}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-[1.5rem] bg-oat p-5">
            <h3 className="font-medium text-cocoa">How to eat</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-cocoa-soft marker:text-clay">
              {CALMING_HABITS.map((habit) => (
                <li key={habit}>{habit}</li>
              ))}
            </ul>
          </div>

          {/* Extras that not everyone needs: tucked away, one tap to open. */}
          <details className="rounded-[1.5rem] bg-porcelain p-5 ring-1 ring-cocoa/5">
            <summary className="cursor-pointer font-medium text-cocoa">Foods from where you live</summary>
            <div className="mt-4">
              <RegionFoods />
            </div>
          </details>
          <details className="rounded-[1.5rem] bg-porcelain p-5 ring-1 ring-cocoa/5">
            <summary className="cursor-pointer font-medium text-cocoa">Cooking without onion and garlic</summary>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-cocoa-soft marker:text-clay">
              {FLAVOUR_TIPS.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </details>

          <button
            type="button"
            onClick={() => goToStep(2)}
            className="min-h-12 w-full rounded-full bg-clay-deep px-6 text-[1rem] font-medium text-porcelain transition hover:bg-cocoa sm:w-auto"
          >
            My gut feels calmer. Go to step 2
          </button>
        </section>
      ) : null}

      {/* ---------- Step 2 ---------- */}
      {viewing === 2 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[2]} className="space-y-6">
          <StepPhoto step={2} />
          <div>
            <h2 className="display text-[1.9rem]">Bring foods back, one at a time</h2>
            <p className="mt-1 text-clay-deep">
              {triedCount} of {FOOD_FAMILIES.length} tried
            </p>
            <p className="mt-2 text-cocoa-soft">
              Try a small portion of one food group. The next day, eat simply again and notice how you feel. Then mark
              how it went.
            </p>
          </div>

          <ul className="space-y-3">
            {FOOD_FAMILIES.map((family) => {
              const result = plan?.families[family.family]?.result;
              const isNext = nextFamily?.family === family.family;
              return (
                <li
                  key={family.family}
                  className={`rounded-[1.5rem] p-5 ${isNext ? "bg-porcelain ring-2 ring-clay-deep/60" : "bg-porcelain ring-1 ring-cocoa/5"}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-cocoa">{family.family}</h3>
                    {isNext ? <span className="text-sm text-clay-deep">Try this next</span> : null}
                  </div>
                  <p className="mt-1 text-cocoa-soft">Start with: {family.tryThis}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => mark(family.family, "fine")}
                      aria-pressed={result === "fine"}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/15 px-4 text-[0.95rem] transition hover:border-cocoa/40 aria-pressed:border-clay-deep aria-pressed:bg-clay-deep aria-pressed:text-porcelain"
                    >
                      {result === "fine" ? <Icon name="check" className="h-4 w-4" /> : null}
                      Went fine
                    </button>
                    <button
                      type="button"
                      onClick={() => mark(family.family, "bothered")}
                      aria-pressed={result === "bothered"}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cocoa/15 px-4 text-[0.95rem] transition hover:border-cocoa/40 aria-pressed:border-cocoa aria-pressed:bg-cocoa aria-pressed:text-porcelain"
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

          <button
            type="button"
            onClick={() => goToStep(3)}
            className="min-h-12 w-full rounded-full bg-clay-deep px-6 text-[1rem] font-medium text-porcelain transition hover:bg-cocoa sm:w-auto"
          >
            Go to step 3
          </button>
        </section>
      ) : null}

      {/* ---------- Step 3 ---------- */}
      {viewing === 3 ? (
        <section role="tabpanel" aria-label={STEP_NAMES[3]} className="space-y-6">
          <StepPhoto step={3} />
          <div>
            <h2 className="display text-[1.9rem]">Ferment, and keep it simple</h2>
            <p className="mt-2 text-cocoa-soft">
              Fermenting lets good bacteria do some of the digesting for you, so foods that still bother you often sit
              better fermented. From here, keep eating simple meals with lots of different plants.
            </p>
          </div>

          <ul className="space-y-3">
            {FERMENT_SWAPS.map((swap) => {
              const words = (
                <span>
                  <span className="block text-sm text-cocoa-soft">Instead of {swap.hard.toLowerCase()}</span>
                  <span className="block font-medium text-cocoa">{swap.easier}</span>
                </span>
              );
              return (
                <li key={swap.hard}>
                  {swap.href ? (
                    <Link
                      href={swap.href}
                      className="flex min-h-16 items-center justify-between gap-4 rounded-[1.5rem] bg-porcelain p-5 ring-1 ring-cocoa/5 transition hover:ring-cocoa/25"
                    >
                      {words}
                      <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep" />
                    </Link>
                  ) : (
                    // Something to buy, not a recipe: a plain card with no arrow, so it doesn't look clickable.
                    <div className="flex min-h-16 items-center rounded-[1.5rem] bg-porcelain p-5 ring-1 ring-cocoa/5">
                      {words}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {/* Safety, always visible but short. */}
      <p className="rounded-[1.5rem] border border-cocoa/10 p-5 text-sm text-cocoa-soft">
        If you have IBS, coeliac disease, Crohn&apos;s or colitis, or you&apos;re pregnant, do this with your doctor or a
        dietitian. See a doctor first if you have blood in your stool, weight loss you can&apos;t explain, or pain that
        wakes you at night.
      </p>
    </div>
  );
}

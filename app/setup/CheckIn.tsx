"use client";
/*
  Set up: three short steps on someone's first visit, then on to Today.

  Step 1: about you (age group, sex)
  Step 2: how you've been feeling (symptoms)
  Step 3: anything we should know (pregnancy, conditions, warning signs)
  Then: straight to Today. Coming back to this page later shows their personal tips
  (PlanView, built by buildPlan() in lib/guidance.ts), with a way to change their answers.

  Layout:
  - Wider screens: a panel on the left with the "gut reset" plate photo, the step number, and a
    "so far" card showing the answers given. The questions sit on the right.
  - Phones: a short band with the plate and step number on top, then the questions.

  Answers are saved in this browser only (see lib/storage.ts).
*/
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OptionCard } from "@/components/OptionCard";
import { PlanView } from "./PlanView";
import {
  AGE_OPTIONS,
  CONTEXT_OPTIONS,
  EMPTY_PROFILE,
  RED_FLAG_OPTIONS,
  SEX_OPTIONS,
  SYMPTOM_OPTIONS,
  type Profile,
} from "@/lib/guidance";
import { clearProfile, loadPlan, loadProfile, loadSettings, savePlan, saveProfile, saveSettings } from "@/lib/storage";
import { REGIONS } from "@/lib/rebuild";
import { buildPlan } from "@/lib/guidance";
import { todayString } from "@/lib/dates";
import { startingRegion } from "@/components/RegionFoods";

// Everything that changes from step to step, in one place.
const STEPS = [
  {
    short: "About you",
    title: (
      <>
        First, a little <em className="text-clay-deep">about you</em>
      </>
    ),
    intro: "This takes about a minute. Your answers stay on this device.",
  },
  {
    short: "Feelings",
    title: (
      <>
        How have you <em className="text-clay-deep">been feeling?</em>
      </>
    ),
    intro: "Pick everything that sounds like you lately. It's fine to pick none.",
  },
  {
    short: "Safety",
    title: (
      <>
        Anything we <em className="text-clay-deep">should know?</em>
      </>
    ),
    intro: "These help us keep the suggestions safe for you.",
  },
];

// Adds the item if it's missing, removes it if it's there.
function toggle<T>(list: T[], item: T): T[] {
  if (list.includes(item)) return list.filter((x) => x !== item);
  return [...list, item];
}

export function CheckIn() {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [step, setStep] = useState(0); // 0, 1, 2 are questions. 3 is the tips page.
  const [region, setRegion] = useState(REGIONS[0].id);
  const router = useRouter();

  // On first load, show the saved plan if there is one.
  useEffect(() => {
    const saved = loadProfile();
    if (saved && saved.ageGroup) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage can only happen after the page loads in the browser
      setProfile(saved);
      setStep(3);
    }
    setRegion(startingRegion());
  }, []);

  // Move between steps and scroll back to the top, so the new step is in view.
  function goTo(next: number) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Save the answers and the region, and start step 1 of the plan if it hasn't started yet.
  // Then go to Today. The one exception: if they ticked a warning sign, show the tips page
  // first, because it opens with "please see a doctor" and that must never be skipped.
  function finish() {
    saveProfile(profile);
    saveSettings({ ...loadSettings(), region });
    if (!loadPlan()) savePlan({ step: 1, startedOn: todayString(), families: {} });

    if (buildPlan(profile).hasRedFlags) {
      goTo(3);
    } else {
      router.push("/");
    }
  }

  function startOver() {
    clearProfile();
    setProfile(EMPTY_PROFILE);
    goTo(0);
  }

  if (step === 3) {
    return <PlanView profile={profile} onEdit={() => goTo(0)} onReset={startOver} />;
  }

  // Step 1 needs an age group, so the plan can be tailored.
  const canContinue = step !== 0 || profile.ageGroup !== null;
  const current = STEPS[step];

  return (
    <div className="mx-auto max-w-3xl px-5 pt-4 md:px-8 md:pt-10">
      {/* One calm column. The progress bar and "Step x of 3" show where you are, so no side panel is needed. */}
      {/* ---------- The questions ---------- */}
      <div>
        {/* Progress: three labelled steps with a line that fills as you go. */}
        <ol className="flex gap-3" aria-label="Progress">
          {STEPS.map((item, i) => (
            <li key={item.short} className="flex-1">
              <span className="block h-[3px] overflow-hidden rounded-full bg-cocoa/10">
                <span
                  className="block h-full rounded-full bg-clay-deep transition-[width] duration-700 ease-out"
                  style={{ width: i <= step ? "100%" : "0%" }}
                />
              </span>
              <span className={`mt-2 block text-[0.95rem] font-medium ${i === step ? "text-cocoa" : "text-cocoa-soft/70"}`}>
                <span className="sr-only">{i < step ? "Done: " : i === step ? "Current step: " : "Next: "}</span>
                {item.short}
              </span>
            </li>
          ))}
        </ol>

        {/* `key={step}` gives each step a fresh entrance animation. */}
        <div key={step} className="rise">
          <p className="label mt-10">Step {step + 1} of 3</p>
          <h1 className="display mt-3 text-[2.5rem] md:text-[3.3rem]">{current.title}</h1>
          <p className="mt-4 max-w-lg text-[1.05rem] text-cocoa-soft">{current.intro}</p>

          <form
            className="mt-10 space-y-12"
            onSubmit={(event) => {
              event.preventDefault(); // stay on this page; we handle the steps ourselves
              if (step < 2) goTo(step + 1);
              else finish();
            }}
          >
            {step === 0 && (
              <>
                <fieldset>
                  <legend className="label">Your age</legend>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {AGE_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="radio"
                        name="age"
                        label={option.label}
                        checked={profile.ageGroup === option.id}
                        onChange={() => setProfile({ ...profile, ageGroup: option.id })}
                      />
                    ))}
                  </div>
                </fieldset>
                {/* Where they live, so food lists start with foods from home. */}
                <label className="block">
                  <span className="label">Where do you live?</span>
                  <span className="mt-2 block text-sm text-cocoa-soft">
                    We&apos;ll start you on foods from your part of the world.
                  </span>
                  <select
                    value={region}
                    onChange={(event) => setRegion(event.target.value)}
                    className="mt-4 min-h-12 w-full rounded-[1rem] border border-cocoa/15 bg-porcelain px-4 text-cocoa focus:border-clay-deep sm:max-w-xs"
                  >
                    {REGIONS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset>
                  <legend className="label">Your sex</legend>
                  <p className="mt-2 text-sm text-cocoa-soft">Hormones affect digestion, so this helps us tailor a few notes.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {SEX_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="radio"
                        name="sex"
                        size="compact"
                        label={option.label}
                        checked={profile.sex === option.id}
                        onChange={() => setProfile({ ...profile, sex: option.id })}
                      />
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="sr-only">How you&apos;ve been feeling</legend>
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                  {SYMPTOM_OPTIONS.map((option, i) => (
                    <div key={option.id} className="rise" style={{ animationDelay: `${i * 40}ms` }}>
                      <OptionCard
                        type="checkbox"
                        name="symptoms"
                        label={option.label}
                        hint={option.hint}
                        checked={profile.symptoms.includes(option.id)}
                        onChange={() => setProfile({ ...profile, symptoms: toggle(profile.symptoms, option.id) })}
                      />
                    </div>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <>
                <fieldset>
                  <legend className="label">Does any of this apply to you?</legend>
                  <div className="mt-4 grid gap-3">
                    {CONTEXT_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="checkbox"
                        name="context"
                        size="compact"
                        label={option.label}
                        checked={profile.context.includes(option.id)}
                        onChange={() => setProfile({ ...profile, context: toggle(profile.context, option.id) })}
                      />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="rounded-[1.75rem] bg-oat p-5 md:p-8">
                  <legend className="sr-only">Warning signs</legend>
                  <p className="display text-[1.6rem]">Have you noticed any of these?</p>
                  <p className="mt-2 text-sm text-cocoa-soft">
                    These are worth checking with a doctor. Ticking one won&apos;t stop you seeing your plan.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {RED_FLAG_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="checkbox"
                        name="redFlags"
                        size="compact"
                        label={option.label}
                        checked={profile.redFlags.includes(option.id)}
                        onChange={() => setProfile({ ...profile, redFlags: toggle(profile.redFlags, option.id) })}
                      />
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            <div className="flex items-center justify-between border-t border-cocoa/10 pt-6">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className="text-[0.95rem] font-medium text-cocoa-soft hover:text-cocoa"
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={!canContinue}
                className="rounded-full bg-clay-deep px-7 py-3.5 text-[0.95rem] font-medium text-porcelain transition hover:bg-cocoa disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step < 2 ? "Continue" : "Finish"}
              </button>
            </div>
            {!canContinue && <p className="-mt-8 text-right text-sm text-cocoa-soft">Pick your age group to continue.</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

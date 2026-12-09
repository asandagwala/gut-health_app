"use client";
/*
  The check-in: three short steps, then a personal plan.

  Step 1: about you (age group, sex)
  Step 2: how you've been feeling (symptoms)
  Step 3: anything we should know (pregnancy, conditions, warning signs)
  Then: the plan, built by buildPlan() in lib/guidance.ts.

  Layout:
  - Wider screens: a photo panel on the left that changes with each step, with a
    "so far" card showing the answers given. The questions sit on the right.
  - Phones: a short photo band on top, then the questions.

  Answers are saved in this browser only (see lib/storage.ts).
*/
import Image from "next/image";
import { useEffect, useState } from "react";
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
import { clearProfile, loadProfile, saveProfile } from "@/lib/storage";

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
    photo: { src: "/images/arms-to-sun.jpg", focus: "50% 85%" },
  },
  {
    short: "Feelings",
    title: (
      <>
        How have you <em className="text-clay-deep">been feeling?</em>
      </>
    ),
    intro: "Pick everything that sounds like you lately. It's fine to pick none.",
    photo: { src: "/images/beach-twirl.jpg", focus: "55% 100%" },
  },
  {
    short: "Safety",
    title: (
      <>
        Anything we <em className="text-clay-deep">should know?</em>
      </>
    ),
    intro: "These help us keep the suggestions safe for you.",
    photo: { src: "/images/figs-yoghurt.jpg", focus: "50% 60%" },
  },
];

// Adds the item if it's missing, removes it if it's there.
function toggle<T>(list: T[], item: T): T[] {
  if (list.includes(item)) return list.filter((x) => x !== item);
  return [...list, item];
}

// Finds the label for an answer id, for the "so far" card.
function labelFor(options: { id: string; label: string }[], id: string | null) {
  return options.find((option) => option.id === id)?.label;
}

export function CheckIn() {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [step, setStep] = useState(0); // 0, 1, 2 are questions. 3 is the plan.

  // On first load, show the saved plan if there is one.
  useEffect(() => {
    const saved = loadProfile();
    if (saved && saved.ageGroup) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage can only happen after the page loads in the browser
      setProfile(saved);
      setStep(3);
    }
  }, []);

  // Move between steps and scroll back to the top, so the new step is in view.
  function goTo(next: number) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finish() {
    saveProfile(profile);
    goTo(3);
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

  // What we show in the "so far" card.
  const ageLabel = labelFor(AGE_OPTIONS, profile.ageGroup);
  const symptomLabels = profile.symptoms.map((id) => labelFor(SYMPTOM_OPTIONS, id)).filter(Boolean);

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-4 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:px-8 md:pt-10">
      {/* ---------- The photo panel ---------- */}
      <aside className="self-start md:sticky md:top-24">
        <div className="relative h-[11rem] overflow-hidden rounded-[2rem] bg-oat md:h-[34rem]">
          {/* All three photos are stacked; only the current one is visible, so changing step cross-fades. */}
          {STEPS.map((item, i) => (
            <Image
              key={item.photo.src}
              src={item.photo.src}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 30rem, 100vw"
              style={{ objectPosition: item.photo.focus }}
              className={`object-cover transition-opacity duration-1000 ${i === step ? "kenburns opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/70 via-cocoa/10 to-transparent" />

          {/* Big step number and name, in the corner of the photo. */}
          <div className="absolute bottom-0 left-0 p-6 text-porcelain md:p-8">
            <p className="display text-[3rem] italic leading-none md:text-[5rem]">0{step + 1}</p>
            <p className="mt-1 text-[0.72rem] uppercase tracking-[0.22em] text-porcelain/85">{current.short}</p>
          </div>

          {/* "So far": a frosted card that fills in as you answer. Wider screens only. */}
          {(ageLabel || symptomLabels.length > 0) && (
            <div className="glass notify-in absolute right-5 top-5 hidden max-w-[15rem] rounded-[1.2rem] px-4 py-3 md:block">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-cocoa-soft">So far</p>
              <ul className="mt-1.5 space-y-1 text-[0.88rem] text-cocoa">
                {ageLabel ? <li>Age: {ageLabel.toLowerCase()}</li> : null}
                {symptomLabels.length > 0 ? (
                  <li>
                    {symptomLabels.length === 1 ? "1 thing" : `${symptomLabels.length} things`} you&apos;d like to feel better
                  </li>
                ) : null}
              </ul>
            </div>
          )}
        </div>
      </aside>

      {/* ---------- The questions ---------- */}
      <div>
        {/* Progress: three labelled steps with a line that fills as you go. */}
        <ol className="flex gap-3" aria-label="Progress">
          {STEPS.map((item, i) => (
            <li key={item.short} className="flex-1">
              <span className="block h-[3px] overflow-hidden rounded-full bg-cocoa/10">
                <span
                  className="block h-full rounded-full bg-clay-deep transition-all duration-700 ease-out"
                  style={{ width: i <= step ? "100%" : "0%" }}
                />
              </span>
              <span className={`mt-2 block text-[0.68rem] uppercase tracking-[0.18em] ${i === step ? "text-cocoa" : "text-cocoa-soft/70"}`}>
                <span className="sr-only">{i < step ? "Done: " : i === step ? "Current step: " : "Next: "}</span>
                {item.short}
              </span>
            </li>
          ))}
        </ol>

        {/* `key={step}` gives each step a fresh entrance animation. */}
        <div key={step} className="rise">
          <p className="eyebrow mt-10">Step {step + 1} of 3</p>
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
                  <legend className="eyebrow">Your age</legend>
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
                <fieldset>
                  <legend className="eyebrow">Your sex</legend>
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
                  <legend className="eyebrow">Does any of this apply to you?</legend>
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
                  className="text-[0.78rem] uppercase tracking-[0.16em] text-cocoa-soft hover:text-cocoa"
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={!canContinue}
                className="rounded-full bg-clay-deep px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition hover:bg-cocoa disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step < 2 ? "Continue" : "See my plan"}
              </button>
            </div>
            {!canContinue && <p className="-mt-8 text-right text-sm text-cocoa-soft">Pick your age group to continue.</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

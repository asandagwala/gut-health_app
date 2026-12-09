"use client";
/*
  The check-in: three short steps, then a personal plan.

  Step 1: about you (age group, sex)
  Step 2: how you've been feeling (symptoms)
  Step 3: anything we should know (pregnancy, conditions, warning signs)
  Then: the plan, built by buildPlan() in lib/guidance.ts.

  Answers are saved in this browser only (see lib/storage.ts).
*/
import { useEffect, useState } from "react";
import { Chip } from "@/components/Chip";
import { PageIntro } from "@/components/ui";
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

const STEP_TITLES = ["About you", "How you've been feeling", "Anything we should know"];

// Adds the item if it's missing, removes it if it's there.
function toggle<T>(list: T[], item: T): T[] {
  if (list.includes(item)) return list.filter((x) => x !== item);
  return [...list, item];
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

  return (
    <>
      <PageIntro eyebrow={`Step ${step + 1} of 3`} title={STEP_TITLES[step]}>
        {step === 0 && <p>This takes about a minute. Your answers stay on this device.</p>}
        {step === 1 && <p>Pick everything that sounds like you lately. It&apos;s fine to pick none.</p>}
        {step === 2 && <p>These help us keep the suggestions safe for you.</p>}
      </PageIntro>

      {/* Progress: three thin lines that fill in as you go */}
      <div className="mt-8 flex gap-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[3px] flex-1 rounded-full ${i <= step ? "bg-clay-deep" : "bg-cocoa/10"}`} />
        ))}
      </div>

      <form
        className="mt-10 space-y-10"
        onSubmit={(event) => {
          event.preventDefault(); // stay on this page; we handle the steps ourselves
          if (step < 2) goTo(step + 1);
          else finish();
        }}
      >
        {step === 0 && (
          <>
            <fieldset>
              <legend className="display text-[1.4rem]">Your age</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {AGE_OPTIONS.map((option) => (
                  <Chip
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
              <legend className="display text-[1.4rem]">Your sex</legend>
              <p className="mt-1 text-sm text-cocoa-soft">Hormones affect digestion, so this helps us tailor a few notes.</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SEX_OPTIONS.map((option) => (
                  <Chip
                    key={option.id}
                    type="radio"
                    name="sex"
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
            <legend className="sr-only">Symptoms</legend>
            <div className="flex flex-wrap gap-2.5">
              {SYMPTOM_OPTIONS.map((option) => (
                <Chip
                  key={option.id}
                  type="checkbox"
                  name="symptoms"
                  label={option.label}
                  checked={profile.symptoms.includes(option.id)}
                  onChange={() => setProfile({ ...profile, symptoms: toggle(profile.symptoms, option.id) })}
                />
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <>
            <fieldset>
              <legend className="display text-[1.4rem]">Does any of this apply to you?</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {CONTEXT_OPTIONS.map((option) => (
                  <Chip
                    key={option.id}
                    type="checkbox"
                    name="context"
                    label={option.label}
                    checked={profile.context.includes(option.id)}
                    onChange={() => setProfile({ ...profile, context: toggle(profile.context, option.id) })}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="rounded-[1.5rem] bg-blush/70 p-6 md:p-8">
              <legend className="sr-only">Warning signs</legend>
              <p className="display text-[1.4rem]">Have you noticed any of these?</p>
              <p className="mt-1 text-sm text-cocoa-soft">
                These are worth checking with a doctor. Ticking one won&apos;t stop you seeing your plan.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {RED_FLAG_OPTIONS.map((option) => (
                  <Chip
                    key={option.id}
                    type="checkbox"
                    name="redFlags"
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
        {!canContinue && <p className="text-right text-sm text-cocoa-soft">Pick your age group to continue.</p>}
      </form>
    </>
  );
}

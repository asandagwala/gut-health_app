"use client";
/*
  Shows the personal plan built from someone's check-in answers.
  Order matters here: anything that needs a doctor comes first.
*/
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ButtonLink, Ornament } from "@/components/ui";
import { FOUNDATIONS, buildPlan, type Profile } from "@/lib/guidance";
import { getFerment } from "@/lib/ferments";

export function PlanView({
  profile,
  onEdit,
  onReset,
}: {
  profile: Profile;
  onEdit: () => void;
  onReset: () => void;
}) {
  const plan = buildPlan(profile);
  const ferments = plan.fermentSlugs.map(getFerment).filter((f) => f !== undefined);
  // Don't tell someone to "ferment most days" if ferments aren't a safe fit for them right now.
  const basics = plan.avoidFerments ? FOUNDATIONS.filter((item) => item.name !== "A ferment most days") : FOUNDATIONS;

  return (
    <div className="rise">
      <p className="eyebrow">Your gentle plan</p>
      <h1 className="display mt-4 text-[2.6rem] md:text-[3.6rem]">
        Here&apos;s where <em className="text-clay-deep">we&apos;d start.</em>
      </h1>
      {plan.headlines.map((line) => (
        <p key={line} className="mt-4 max-w-2xl text-[1.08rem] text-cocoa-soft">
          {line}
        </p>
      ))}

      {/* Warning signs always come first and are hard to miss. */}
      {plan.hasRedFlags && (
        <section role="alert" className="mt-10 rounded-[1.5rem] border border-clay-deep/30 bg-blush p-6 md:p-8">
          <h2 className="display text-[1.6rem]">Please see a doctor first</h2>
          <p className="mt-3 max-w-2xl text-cocoa">
            You mentioned something that should be checked by a doctor. It&apos;s often nothing serious, but it&apos;s
            important to rule things out. The ideas below are gentle extras, not a replacement for that visit.
          </p>
        </section>
      )}

      {plan.cautions.length > 0 && (
        <section className="mt-6 rounded-[1.5rem] bg-oat p-6 md:p-8">
          <h2 className="eyebrow">Good to know</h2>
          <ul className="mt-3 space-y-3">
            {plan.cautions.map((caution) => (
              <li key={caution} className="text-cocoa">
                {caution}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Foods */}
      <section className="mt-14" aria-labelledby="foods-title">
        <h2 id="foods-title" className="display text-[2rem]">
          Foods to welcome
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {(plan.foods.length > 0 ? plan.foods : basics).map((food) => (
            <li key={food.name} className="rounded-[1.25rem] bg-porcelain p-5 ring-1 ring-cocoa/5">
              <h3 className="display text-[1.3rem]">{food.name}</h3>
              <p className="mt-1.5 text-[0.97rem] text-cocoa-soft">{food.why}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Habits */}
      {plan.habits.length > 0 && (
        <section className="mt-14" aria-labelledby="habits-title">
          <h2 id="habits-title" className="display text-[2rem]">
            Habits to try
          </h2>
          <ul className="mt-6 space-y-3">
            {plan.habits.map((habit) => (
              <li key={habit} className="flex gap-3">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-clay-deep" />
                <span>{habit}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.easeOff.length > 0 && (
        <section className="mt-14" aria-labelledby="ease-title">
          <h2 id="ease-title" className="display text-[2rem]">
            Go easy on
          </h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-clay">
            {plan.easeOff.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* The basics are useful for everyone, so they always show. */}
      {plan.foods.length > 0 && (
        <section className="mt-14 rounded-[1.5rem] bg-oat p-6 md:p-10">
          <h2 className="display text-[1.8rem]">The quiet basics</h2>
          <ul className="mt-5 grid gap-6 md:grid-cols-3">
            {basics.map((item) => (
              <li key={item.name}>
                <h3 className="display text-[1.2rem]">{item.name}</h3>
                <p className="mt-1.5 text-[0.95rem] text-cocoa-soft">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.notes.length > 0 && (
        <section className="mt-14" aria-labelledby="notes-title">
          <h2 id="notes-title" className="display text-[2rem]">
            Just for you
          </h2>
          <ul className="mt-6 space-y-4">
            {plan.notes.map((note) => (
              <li key={note} className="border-l-2 border-clay pl-4 text-cocoa">
                {note}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Ferments, unless they aren't a safe fit right now */}
      {!plan.avoidFerments && ferments.length > 0 && (
        <section className="mt-14" aria-labelledby="ferment-title">
          <h2 id="ferment-title" className="display text-[2rem]">
            Ferments to try
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {ferments.map((ferment) => (
              <li key={ferment.slug}>
                <Link
                  href={`/ferments/${ferment.slug}`}
                  className="block rounded-[1.25rem] p-5 transition hover:-translate-y-0.5"
                  style={{ backgroundColor: ferment.tone }}
                >
                  <h3 className="display text-[1.35rem]">{ferment.name}</h3>
                  <p className="mt-1 text-sm text-cocoa-soft">{ferment.kicker}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-16">
        <Ornament />
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ButtonLink href="/kitchen">Cook from my kitchen</ButtonLink>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full border border-cocoa/20 px-6 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-cocoa transition hover:bg-oat"
        >
          Change my answers
        </button>
        <button
          type="button"
          onClick={onReset}
          className="text-[0.78rem] uppercase tracking-[0.16em] text-cocoa-soft underline-offset-4 hover:underline"
        >
          Clear my answers
        </button>
      </div>
    </div>
  );
}

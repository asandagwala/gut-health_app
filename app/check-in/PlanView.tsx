"use client";
/*
  Shows the personal plan built from someone's check-in answers.

  Order matters here: anything that needs a doctor comes first.
  The page uses colour and type rather than photos, because every photo
  on the site is used in one place only.
  Sections ease in as you scroll (the data-reveal attributes).
*/
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ButtonLink, Ornament } from "@/components/ui";
import { AGE_OPTIONS, FOUNDATIONS, SYMPTOM_OPTIONS, buildPlan, type Profile } from "@/lib/guidance";
import { getFerment } from "@/lib/ferments";

// A small delay for each item in a list, so they arrive one after another.
function stagger(index: number) {
  return { "--delay": `${(index % 3) * 110}ms` } as React.CSSProperties;
}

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
  const foods = plan.foods.length > 0 ? plan.foods : basics;

  // The answers this plan is based on, shown as small tags in the opener.
  const age = AGE_OPTIONS.find((option) => option.id === profile.ageGroup)?.label;
  const symptoms = profile.symptoms
    .map((id) => SYMPTOM_OPTIONS.find((option) => option.id === id)?.label)
    .filter((label): label is string => Boolean(label));
  const basedOn = [age ? `Age ${age.toLowerCase()}` : null, ...symptoms].filter((tag): tag is string => Boolean(tag));

  const [firstHeadline, ...otherHeadlines] = plan.headlines;

  return (
    <div className="pb-6">
      {/* ---------- Opener ---------- */}
      <section className="mx-auto max-w-6xl px-3 pt-4 md:px-8 md:pt-8">
        <div className="rise relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blush via-honey-soft to-sage-soft px-6 pb-12 pt-16 md:px-14 md:pb-16 md:pt-24">
          {/* A soft, slowly breathing glow in the corner, for a little life. */}
          <div aria-hidden="true" className="breathe absolute -right-24 -top-24 h-80 w-80 rounded-full bg-apricot blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="eyebrow">Your gentle plan</p>
            <h1 className="display mt-4 text-[2.8rem] md:text-[4.4rem]">
              Here&apos;s where <em className="text-clay-deep">we&apos;d start.</em>
            </h1>
            {firstHeadline ? <p className="mt-5 max-w-2xl text-[1.1rem] text-cocoa-soft">{firstHeadline}</p> : null}

            {basedOn.length > 0 && (
              <div className="mt-8">
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cocoa-soft">Based on</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {basedOn.map((tag) => (
                    <li key={tag} className="rounded-full bg-porcelain/80 px-3.5 py-1.5 text-[0.88rem] text-cocoa ring-1 ring-cocoa/10">
                      {tag}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onEdit}
                  className="mt-4 text-[0.75rem] uppercase tracking-[0.16em] text-clay-deep underline-offset-4 hover:underline"
                >
                  Change my answers
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Warning signs always come first and are hard to miss. */}
        {plan.hasRedFlags && (
          <section role="alert" className="mt-10 rounded-[1.5rem] border border-clay-deep/30 bg-blush p-6 md:p-8">
            <h2 className="display text-[1.7rem]">Please see a doctor first</h2>
            <p className="mt-3 max-w-2xl text-cocoa">
              You mentioned something that should be checked by a doctor. It&apos;s often nothing serious, but it&apos;s
              important to rule things out. The ideas below are gentle extras, not a replacement for that visit.
            </p>
          </section>
        )}

        {plan.cautions.length > 0 && (
          <section data-reveal className="mt-6 rounded-[1.5rem] bg-honey-soft p-6 md:p-8">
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

        {/* Any other kind words about their symptoms, as a quiet pull quote. */}
        {otherHeadlines.length > 0 && (
          <section data-reveal className="mx-auto mt-16 max-w-3xl space-y-4 text-center">
            {otherHeadlines.map((line) => (
              <p key={line} className="display text-[1.5rem] italic leading-snug text-cocoa md:text-[1.8rem]">
                {line}
              </p>
            ))}
          </section>
        )}

        {/* ---------- Foods ---------- */}
        <section className="mt-20" aria-labelledby="foods-title">
          <div data-reveal>
            <p className="eyebrow">On your plate</p>
            <h2 id="foods-title" className="display mt-3 text-[2.3rem] md:text-[2.8rem]">
              Foods to <em className="text-clay-deep">welcome</em>
            </h2>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {foods.map((food, i) => (
              <li
                key={food.name}
                data-reveal
                style={stagger(i)}
                className="rounded-[1.4rem] bg-porcelain p-6 ring-1 ring-cocoa/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(62,47,37,0.4)]"
              >
                <span className="display text-[1.6rem] italic text-clay-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-2 text-[1.45rem] leading-tight">{food.name}</h3>
                <p className="mt-2 text-[0.97rem] text-cocoa-soft">{food.why}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Habits, and what to go easy on, side by side on wider screens ---------- */}
        {(plan.habits.length > 0 || plan.easeOff.length > 0) && (
          <div className="mt-20 grid gap-6 md:grid-cols-[1.3fr_1fr]">
            {plan.habits.length > 0 && (
              <section data-reveal className="rounded-[1.75rem] bg-sage-soft p-7 md:p-10" aria-labelledby="habits-title">
                <p className="eyebrow">Every day</p>
                <h2 id="habits-title" className="display mt-3 text-[2rem]">
                  Habits to try
                </h2>
                <ol className="mt-6 space-y-5">
                  {plan.habits.map((habit, i) => (
                    <li key={habit} className="flex gap-4">
                      <span className="display w-8 shrink-0 text-[1.3rem] italic text-clay-deep">{i + 1}.</span>
                      <span className="pt-0.5">{habit}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {plan.easeOff.length > 0 && (
              <section
                data-reveal
                style={stagger(1)}
                className="rounded-[1.75rem] p-7 ring-1 ring-cocoa/10 md:p-10"
                aria-labelledby="ease-title"
              >
                <p className="eyebrow">For now</p>
                <h2 id="ease-title" className="display mt-3 text-[2rem]">
                  Go easy on
                </h2>
                <ul className="mt-6 space-y-3">
                  {plan.easeOff.map((item) => (
                    <li key={item} className="border-l-2 border-clay/50 pl-4 text-cocoa-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* The basics are useful for everyone, so they always show (unless they were already the food list). */}
        {plan.foods.length > 0 && (
          <section className="mt-20" aria-labelledby="basics-title">
            <div data-reveal className="mx-auto max-w-xl text-center">
              <Ornament />
              <h2 id="basics-title" className="display mt-8 text-[2.2rem]">
                The quiet <em className="text-clay-deep">basics</em>
              </h2>
              <p className="mt-3 text-cocoa-soft">These help almost everyone, whatever brought you here.</p>
            </div>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {basics.map((item, i) => (
                <li key={item.name} data-reveal style={stagger(i)} className="text-center">
                  <h3 className="display text-[1.35rem]">{item.name}</h3>
                  <p className="mt-2 text-[0.97rem] text-cocoa-soft">{item.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {plan.notes.length > 0 && (
          <section data-reveal className="mt-20 rounded-[1.75rem] bg-blush/60 p-7 md:p-10" aria-labelledby="notes-title">
            <p className="eyebrow">Just for you</p>
            <ul className="mt-5 space-y-5">
              {plan.notes.map((note) => (
                <li key={note} className="display text-[1.25rem] leading-snug text-cocoa md:text-[1.4rem]">
                  {note}
                </li>
              ))}
            </ul>
            <h2 id="notes-title" className="sr-only">
              Notes just for you
            </h2>
          </section>
        )}

        {/* Ferments, unless they aren't a safe fit right now */}
        {!plan.avoidFerments && ferments.length > 0 && (
          <section className="mt-20" aria-labelledby="ferment-title">
            <div data-reveal>
              <p className="eyebrow">From the ferment shelf</p>
              <h2 id="ferment-title" className="display mt-3 text-[2.3rem]">
                Ferments to <em className="text-clay-deep">try</em>
              </h2>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {ferments.map((ferment, i) => (
                <li key={ferment.slug} data-reveal style={stagger(i)}>
                  <Link
                    href={`/ferments/${ferment.slug}`}
                    className="group flex h-full flex-col justify-between rounded-[1.4rem] p-6 transition duration-500 hover:-translate-y-1"
                    style={{ backgroundColor: ferment.tone }}
                  >
                    <h3 className="display text-[1.5rem]">{ferment.name}</h3>
                    <p className="mt-1 text-sm text-cocoa-soft">{ferment.kicker}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.16em] text-clay-deep">
                      See the recipe <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* The next step for everyone: the Rebuild method (settle, then welcome food back). */}
        <section data-reveal className="mt-20 rounded-[1.75rem] bg-oat p-7 md:p-10" aria-labelledby="next-title">
          <p className="eyebrow">Your next step</p>
          <h2 id="next-title" className="display mt-3 text-[2rem] md:text-[2.4rem]">
            Settle for a week, <em className="text-clay-deep">then bring food back</em>
          </h2>
          <p className="mt-3 max-w-2xl text-cocoa-soft">
            The ideas above are a good start. To really rebuild your gut, start with easy foods, then bring the harder
            ones back in small amounts, at your own pace. That way you never have to cut food out for good.
          </p>
          <div className="mt-6">
            <ButtonLink href="/rebuild">Start rebuilding</ButtonLink>
          </div>
        </section>

        <div data-reveal className="mt-12 flex flex-wrap items-center gap-4 border-t border-cocoa/10 pt-10">
          <ButtonLink href="/kitchen" variant="quiet">
            Cook from my kitchen
          </ButtonLink>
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
    </div>
  );
}

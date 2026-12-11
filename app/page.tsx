/*
  Home ("Today").
  The page tells the app's one big idea: settle your gut with easy foods, then bring
  the harder foods back slowly, so nothing gets cut out for good.
  The flow of the page:
  1. A full-screen welcome photo with the headline.
  2. A slow ribbon of words, for movement.
  3. The three steps: settle, welcome back, ferment.
  4. The beach photo, drifting as you scroll.
  5. "Start close to home": begin with the food you grew up on.
  6. The labelled gut plate ("ten plants on one plate").
  7. Swipeable "did you know" cards.
  8. Ancient grains and sourdough, on a dark band.
  9. A taste of the daily rituals, over the sculpted linen photo.
  Sections marked `data-reveal` ease in as they scroll into view (see RevealObserver).
*/
import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { GutPlate } from "@/components/GutPlate";
import { FactStories } from "@/components/FactStories";
import { AncientGrains } from "@/components/AncientGrains";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink, Ornament } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { RITUALS } from "@/lib/rituals";
import { CLOSE_TO_HOME } from "@/lib/twoWeeks";

// The three steps of the method. Full details live on the "Your two weeks" page
// (app/two-weeks/page.tsx). These cards have no photos on purpose: every photo on the
// site is used once only, so the photos around them carry the colour.
const STEPS = [
  {
    number: "01",
    when: "Week one",
    title: "Settle",
    text: "Eat foods your gut finds easy, like pumpkin, sweet potato, pap and eggs. The bloating calms down.",
    href: "/two-weeks#week-one",
    cta: "See the easy foods",
  },
  {
    number: "02",
    when: "Week two",
    title: "Welcome back",
    text: "Bring back the harder foods, like onion, beans and milk, one at a time and in small amounts.",
    href: "/two-weeks#week-two",
    cta: "See how",
  },
  {
    number: "03",
    when: "After that",
    title: "Ferment",
    text: "Foods that still bloat you are often easier fermented. Cabbage becomes sauerkraut. Milk becomes amasi.",
    href: "/ferments",
    cta: "See the recipes",
  },
];

export default function HomePage() {
  const ritualPreview = RITUALS.slice(0, 3);

  return (
    <>
      {/* 1. Welcome: a full-screen video of a fermented drink foaming over (see HeroVideo). */}
      <HeroVideo />

      {/* 2. A ribbon of words, drifting slowly */}
      <Marquee
        label="Things this app helps with"
        items={["No food left behind", "Easy foods first", "Pap and pumpkin", "Small portions", "Sugar beans, slowly", "Sauerkraut", "Thirty plants a week", "Amasi", "Chew like you mean it"]}
      />

      {/* 3. The three steps */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="steps-title">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="steps-title" className="display text-[2.2rem] md:text-[2.8rem]">
            Settle first, <em className="text-clay-deep">then rebuild</em>
          </h2>
          <p className="max-w-sm text-cocoa-soft">
            Cutting foods out starves the bacteria that live on them. So we take a gentler route.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.number} data-reveal style={{ "--delay": `${i * 140}ms` } as React.CSSProperties}>
              <Link
                href={step.href}
                className="group flex h-full min-h-[19rem] flex-col justify-between rounded-[1.6rem] bg-porcelain p-7 ring-1 ring-cocoa/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(62,47,37,0.45)] md:p-8"
              >
                {/* The large number drifts up slightly on hover, a small sign that the card is alive. */}
                <span className="display text-[4.5rem] italic leading-none text-clay-deep opacity-70 transition duration-500 group-hover:-translate-y-1 group-hover:opacity-100">
                  {step.number}
                </span>
                <div>
                  <p className="eyebrow">{step.when}</p>
                  <h3 className="display mt-2 text-[1.75rem] leading-tight">{step.title}</h3>
                  <p className="mt-3 text-cocoa-soft">{step.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.16em] text-clay-deep">
                    {step.cta}
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        {/* The other ways in, kept as a quiet line so the three steps stay the main story. */}
        <p data-reveal className="mt-8 text-cocoa-soft">
          Not sure where you stand?{" "}
          <Link href="/check-in" className="text-clay-deep underline underline-offset-4">
            Take the check-in
          </Link>
          . Short on ideas for supper?{" "}
          <Link href="/kitchen" className="text-clay-deep underline underline-offset-4">
            Scan your kitchen
          </Link>
          .
        </p>
      </section>

      {/* 4. A feeling, not a feature. The photo drifts as you scroll.
             The words sit in the open sky, so they never cover the dancer. */}
      <section className="mx-auto max-w-6xl px-3 py-10 md:px-8">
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

      {/* 5. Start close to home: your gut is used to the food you grew up on, so begin there. */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="home-food-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div data-reveal>
            <p className="eyebrow">Start close to home</p>
            <h2 id="home-food-title" className="display mt-4 text-[2.2rem] md:text-[2.8rem]">
              Your gut knows <em className="text-clay-deep">where you grew up</em>
            </h2>
            <p className="mt-5 text-cocoa-soft">
              For most of history, people ate only what grew near them, and their gut bacteria grew used to it. Today
              our plates travel the world. You can still eat food from anywhere. Just start with the food of your own
              region, then add the rest slowly.
            </p>
            <p className="mt-4 text-cocoa-soft">
              The same goes if you move. Living in the Netherlands? Begin with the easy Dutch vegetables first, then work
              your way out.
            </p>
          </div>

          {/* The South African version, as two short lists. */}
          <div data-reveal style={{ "--delay": "150ms" } as React.CSSProperties} className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5">
              <p className="eyebrow">Start with</p>
              <ul className="mt-4 space-y-1.5">
                {CLOSE_TO_HOME.easy.map((food) => (
                  <li key={food} className="display text-[1.25rem]">
                    {food}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-oat p-7">
              <p className="eyebrow">Then bring back</p>
              <ul className="mt-4 space-y-1.5">
                {CLOSE_TO_HOME.bringBack.map((food) => (
                  <li key={food} className="display text-[1.25rem]">
                    {food}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The labelled gut plate */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8" aria-labelledby="plate-heading">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Did you know?</p>
          <h2 id="plate-heading" className="display mt-4 text-[2.2rem] md:text-[2.8rem]">
            Ten plants, <em className="text-clay-deep">one plate</em>
          </h2>
          <p className="mt-4 text-cocoa-soft">
            Every plant feeds its own kind of gut bacteria. People who eat thirty or more different plant foods a week
            tend to have more varied gut bacteria than people who eat ten or fewer. Fruit, grains, seeds, herbs and
            spices all count. This plate gets you a third of the way there.
          </p>
        </div>
        <div className="mt-10">
          <GutPlate />
        </div>
      </section>

      {/* 7. Little things worth knowing */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="facts-heading">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="facts-heading" className="display text-[2.2rem] md:text-[2.8rem]">
            Little things <em className="text-clay-deep">worth knowing</em>
          </h2>
          <p className="max-w-sm text-cocoa-soft">Small food facts you can use today. Swipe through them on your phone.</p>
        </div>
        <div className="mt-10">
          <FactStories />
        </div>
      </section>

      {/* 8. Ancient grains and sourdough, on a dark cocoa band */}
      <AncientGrains />

      {/* 9. Rituals preview, on the sculpted linen photo (used once on this page).
             The photo fills the card behind the words and drifts as you scroll. */}
      <section className="mx-auto max-w-6xl px-3 py-16 md:px-8" aria-labelledby="rituals-title">
        <div className="relative overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0">
            <Parallax strength={60} className="h-full">
              <Image src="/images/sculpted-linen.jpg" alt="" fill sizes="(min-width: 1152px) 72rem, 100vw" className="object-cover" />
            </Parallax>
            {/* A pale wash over the fabric keeps the text easy to read. */}
            <div className="absolute inset-0 bg-linen/60" />
          </div>

          <div className="relative px-6 py-16 md:px-12 md:py-24">
            <div data-reveal>
              <Ornament />
              <h2 id="rituals-title" className="display mt-10 text-center text-[2.2rem] md:text-[2.8rem]">
                Small rituals, <em>big difference</em>
              </h2>
            </div>
            <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
              {ritualPreview.map((ritual, index) => (
                <li
                  key={ritual.title}
                  data-reveal
                  style={{ "--delay": `${index * 140}ms` } as React.CSSProperties}
                  className="glass rounded-[1.5rem] p-7 text-center"
                >
                  <span className="eyebrow">
                    {String(index + 1).padStart(2, "0")} · {ritual.when}
                  </span>
                  <h3 className="display mt-3 text-[1.5rem]">{ritual.title}</h3>
                  <p className="mt-2 text-cocoa-soft">{ritual.why}</p>
                </li>
              ))}
            </ol>
            <div data-reveal className="mt-10 flex justify-center">
              <ButtonLink href="/rituals" variant="quiet">
                All rituals
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

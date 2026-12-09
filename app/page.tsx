/*
  Home ("Today").
  The flow of the page:
  1. A welcome, beside food photos with reminder notes arriving on them.
  2. A slow ribbon of words, for movement.
  3. Three ways to begin: check-in, kitchen scan, ferments.
  4. The beach photo, drifting as you scroll.
  5. The labelled gut plate ("ten plants on one plate").
  6. Swipeable "did you know" cards.
  7. A taste of the daily rituals, over the sculpted linen photo.
  Sections marked `data-reveal` ease in as they scroll into view (see RevealObserver).
*/
import Image from "next/image";
import Link from "next/link";
import { HeroNotes } from "@/components/HeroNotes";
import { GutPlate } from "@/components/GutPlate";
import { FactStories } from "@/components/FactStories";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink, Ornament } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { RITUALS } from "@/lib/rituals";

const WAYS_IN = [
  {
    number: "01",
    title: "Check in with your gut",
    text: "Tell us your age and how you've been feeling. We'll suggest whole foods and small habits that suit you.",
    href: "/check-in",
    cta: "Start the check-in",
    image: "/images/blueberries.jpg",
    alt: "A speckled bowl of blueberries on a linen cloth",
  },
  {
    number: "02",
    title: "Cook from what you have",
    text: "Take a photo of your fridge or pantry, and we'll suggest gut-friendly meals you can make today.",
    href: "/kitchen",
    cta: "Scan your kitchen",
    image: "/images/bowl-in-hands.jpg",
    alt: "Hands holding a bright bowl of salmon, tomatoes, broccoli and lime",
  },
  {
    number: "03",
    title: "Ferment at home",
    text: "Kefir, kombucha, sauerkraut and old-fashioned ginger beer, explained simply and safely.",
    href: "/ferments",
    cta: "See the recipes",
    image: "/images/green-juice.jpg",
    alt: "A glass of bright green juice with ice, seen from above",
  },
];

export default function HomePage() {
  const ritualPreview = RITUALS.slice(0, 3);

  return (
    <>
      {/* 1. Welcome */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:px-8 md:pt-20">
        <div className="rise">
          <p className="eyebrow">Gut care, made gentle</p>
          <h1 className="display mt-5 text-[2.9rem] text-cocoa sm:text-[3.6rem] lg:text-[4.4rem]">
            Look after your gut, <em className="text-clay-deep">and it will look after you.</em>
          </h1>
          <p className="mt-6 max-w-md text-[1.08rem] text-cocoa-soft">
            Tell us how you feel, and we&apos;ll suggest real foods, simple ferments and small daily habits that help.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/check-in">Start your check-in</ButtonLink>
            <ButtonLink href="/kitchen" variant="quiet">
              Scan your kitchen
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-cocoa-soft">
            Food first. No supplements to sell you. Your answers stay on your phone.
          </p>
        </div>

        {/* On phones the picture comes first, so the page opens on something beautiful. */}
        <div className="rise order-first md:order-none" style={{ animationDelay: "120ms" }}>
          <HeroNotes />
        </div>
      </section>

      {/* 2. A ribbon of words, drifting slowly */}
      <Marquee
        label="Things this app helps with"
        items={["Kefir", "Kombucha", "Thirty plants a week", "Water before coffee", "Sauerkraut", "Slow mornings", "Ginger beer", "Chew like you mean it"]}
      />

      {/* 3. Three ways to begin */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="ways-title">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="ways-title" className="display text-[2.2rem] md:text-[2.8rem]">
            Three gentle ways to begin
          </h2>
          <p className="max-w-sm text-cocoa-soft">Start wherever feels easiest. Everything links up as you go.</p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {WAYS_IN.map((way, i) => (
            <li key={way.href} data-reveal style={{ "--delay": `${i * 140}ms` } as React.CSSProperties}>
              <Link
                href={way.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-porcelain ring-1 ring-cocoa/5 transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgba(62,47,37,0.45)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={way.image}
                    alt={way.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="display text-[1.1rem] italic text-clay">{way.number}</span>
                  <h3 className="display mt-2 text-[1.6rem]">{way.title}</h3>
                  <p className="mt-3 flex-1 text-cocoa-soft">{way.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.16em] text-clay-deep">
                    {way.cta}
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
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
            <p data-reveal className="display text-[1.65rem] text-cocoa sm:text-[2.2rem] md:text-[3.2rem]">
              When your gut is happy,
            </p>
            <p
              data-reveal
              style={{ "--delay": "350ms" } as React.CSSProperties}
              className="font-[family-name:var(--font-script)] text-[2.2rem] leading-tight text-clay-deep sm:text-[3rem] md:text-[4.4rem]"
            >
              the rest of you follows.
            </p>
          </div>
        </Parallax>
      </section>

      {/* 5. The labelled gut plate */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8" aria-labelledby="plate-heading">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Did you know?</p>
          <h2 id="plate-heading" className="display mt-4 text-[2.2rem] md:text-[2.8rem]">
            Ten plants, <em className="text-clay-deep">one plate</em>
          </h2>
          <p className="mt-4 text-cocoa-soft">
            People who eat thirty or more different plant foods a week tend to have more varied gut bacteria than
            people who eat ten or fewer. Fruit, grains, seeds, herbs and spices all count. This plate gets you a third
            of the way there.
          </p>
        </div>
        <div className="mt-10">
          <GutPlate />
        </div>
      </section>

      {/* 6. Little things worth knowing */}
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

      {/* 7. Rituals preview, on the sculpted linen photo (used once on this page).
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

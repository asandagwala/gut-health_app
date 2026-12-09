/*
  Home ("Today").
  The flow of the page:
  1. A calm welcome, with today's note resting on a soft image.
  2. Three ways to begin: check-in, kitchen scan, ferments.
  3. One "did you know" fact.
  4. A taste of the daily rituals.
*/
import Image from "next/image";
import Link from "next/link";
import { NoteCard } from "@/components/NoteCard";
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
    image: "/images/banana-almonds.jpg",
    alt: "Banana slices with cinnamon next to a pile of almonds",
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
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pt-20">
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

        {/* The arch is our one decorative shape on this page. */}
        <div className="rise relative mx-auto w-full max-w-[26rem]" style={{ animationDelay: "120ms" }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[999px_999px_1.75rem_1.75rem] bg-oat">
            <Image
              src="/images/sculpted-linen.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 26rem, 90vw"
              className="object-cover"
            />
          </div>
          <NoteCard className="absolute inset-x-4 bottom-6 sm:inset-x-6" />
        </div>
      </section>

      {/* 2. Three ways to begin */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="ways-title">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="ways-title" className="display text-[2.2rem] md:text-[2.8rem]">
            Three gentle ways to begin
          </h2>
          <p className="max-w-sm text-cocoa-soft">Start wherever feels easiest. Everything links up as you go.</p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {WAYS_IN.map((way) => (
            <li key={way.href}>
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

      {/* 3. A feeling, not a feature: the beach photo with words in the open sky.
             The text sits where the sky is empty, so it never covers the dancer. */}
      <section className="mx-auto max-w-6xl px-3 py-10 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem]">
          <Image
            src="/images/beach-twirl.jpg"
            alt="A woman twirling on the beach at sunset, arms open"
            width={1122}
            height={505}
            sizes="(min-width: 1152px) 72rem, 100vw"
            className="h-[26rem] w-full object-cover object-[55%_100%] md:h-auto"
          />
          <div className="absolute inset-x-0 top-0 px-6 pt-10 text-center md:pt-14">
            <p className="display text-[1.65rem] text-cocoa sm:text-[2.2rem] md:text-[3.2rem]">When your gut is happy,</p>
            <p className="font-[family-name:var(--font-script)] text-[2.2rem] leading-tight text-clay-deep sm:text-[3rem] md:text-[4.4rem]">
              the rest of you follows.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Did you know.
             "mix-blend-multiply" makes the photo's white studio background take on the card's
             colour, so the plate looks like it is resting right on the card. */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid items-center overflow-hidden rounded-[1.75rem] bg-porcelain ring-1 ring-cocoa/5 md:grid-cols-2">
          <div className="flex justify-center p-8 md:p-12">
            <Image
              src="/images/gut-plate.jpg"
              alt="A plate shaped like a stomach, filled with banana, ginger, berries, kimchi, papaya, pomegranate, oats and chia"
              width={425}
              height={580}
              sizes="(min-width: 768px) 24rem, 80vw"
              className="h-auto w-4/5 max-w-[22rem] mix-blend-multiply"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-14">
            <p className="eyebrow">Did you know?</p>
            <p className="display mt-5 text-[1.9rem] md:text-[2.3rem]">
              Variety matters more than perfection.
            </p>
            <p className="mt-5 text-cocoa-soft">
              People who eat thirty or more different plant foods a week tend to have more varied gut bacteria than
              people who eat ten or fewer. Nuts, seeds, herbs and spices all count. The plate in this picture already has
              at least ten.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Rituals preview */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8" aria-labelledby="rituals-title">
        <Ornament />
        <h2 id="rituals-title" className="display mt-10 text-center text-[2.2rem] md:text-[2.8rem]">
          Small rituals, <em>big difference</em>
        </h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-3">
          {ritualPreview.map((ritual, index) => (
            <li key={ritual.title} className="text-center">
              <span className="eyebrow">
                {String(index + 1).padStart(2, "0")} · {ritual.when}
              </span>
              <h3 className="display mt-3 text-[1.5rem]">{ritual.title}</h3>
              <p className="mt-2 text-cocoa-soft">{ritual.why}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/rituals" variant="quiet">
            All rituals
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

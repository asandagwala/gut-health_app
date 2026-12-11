/*
  "Rebuild": the method at the heart of the app.

  It's deliberately not a challenge with an end date. Quick fixes don't rebuild a gut.
  It's three stages that people move through at their own pace, and the last one lasts for good.

  The story the page tells, top to bottom:
  1. The promise: we don't cut food out. We settle the gut, then bring food back.
  2. Why: every plant feeds its own bacteria, and the gut, like a muscle, gets used to work slowly.
  3. Settle (about a week): the easy, low-FODMAP foods, and how to cook without onion and garlic.
  4. Welcome back (a few weeks): one harder food family at a time, in small portions.
  5. Ferment and keep going: fermented swaps for foods that are still hard.
  6. The gut diary, so people can see how they feel.
  7. A safety note.

  All the words about foods live in lib/rebuild.ts. This file is only layout.
  The pumpkin seed photo is used here and nowhere else (one photo, one place).
*/
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro, Ornament } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { EASY_FOODS, FERMENT_SWAPS, FLAVOUR_TIPS, FOOD_FAMILIES } from "@/lib/rebuild";
import { RegionFoods } from "@/components/RegionFoods";
import { GutDiary } from "./GutDiary";

export const metadata: Metadata = {
  title: "Rebuild",
  description: "Settle your gut with easy foods, then bring the harder ones back, a little at a time and at your own pace.",
};

// A small delay for each item in a list, so they arrive one after another.
function stagger(index: number) {
  return { "--delay": `${(index % 4) * 100}ms` } as React.CSSProperties;
}

export default function RebuildPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-20">
      {/* ---------- 1. The promise ---------- */}
      <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
        <PageIntro
          title={
            <>
              Settle your gut first. <em className="text-clay-deep">Then bring food back.</em>
            </>
          }
        >
          <p>
            This isn&apos;t a diet or a quick fix. First you eat foods your gut finds easy, so the bloating calms down.
            Then you bring the harder foods back in small amounts, at your own pace. Bit by bit, your gut learns to
            handle them again, and you keep eating the foods you love.
          </p>
        </PageIntro>
        <figure data-reveal="zoom" className="overflow-hidden rounded-[1.75rem]">
          <Image
            src="/images/pumpkin-close.jpg"
            alt="A bowl full of green pumpkin seeds"
            width={736}
            height={360}
            sizes="(min-width: 768px) 28rem, 100vw"
            className="h-auto w-full"
          />
        </figure>
      </div>

      {/* ---------- 2. Why we never cut food out ---------- */}
      <section className="mt-24 grid gap-10 md:grid-cols-2 md:gap-16" aria-labelledby="why-title">
        <div data-reveal>
          <h2 id="why-title" className="display text-[2.2rem] md:text-[2.8rem]">
            No food <em className="text-clay-deep">left behind</em>
          </h2>
          <p className="mt-5 text-cocoa-soft">
            Your gut is home to trillions of bacteria. Each kind lives on different foods, and most of them live on
            plants: vegetables, beans, grains, fruit and seeds. When you cut a food out, the bacteria that eat it go
            hungry and slowly disappear. Then that food feels even harder to eat the next time.
          </p>
          <p className="mt-4 text-cocoa-soft">
            Bloating after onion or cabbage doesn&apos;t mean the food is bad for you. It usually means your gut is out
            of practice.
          </p>
        </div>
        {/* The exercise comparison, set as a quiet pull quote. */}
        <blockquote data-reveal style={{ "--delay": "150ms" } as React.CSSProperties} className="self-center border-l border-clay pl-6 md:pl-10">
          <p className="display text-[1.6rem] leading-snug md:text-[2rem]">
            When you start exercising, your muscles ache for days. Nobody tells you to stop moving for ever. You go
            again, a little lighter. <em className="text-clay-deep">Your gut works the same way.</em>
          </p>
        </blockquote>
      </section>

      <div className="my-24">
        <Ornament />
      </div>

      {/* ---------- 3. Settle ---------- */}
      <section id="settle" className="scroll-mt-24" aria-labelledby="settle-title">
        {/* Heading on the left, a calm "easy food" photo on the right (stacked on phones). */}
        <div className="grid gap-10 md:grid-cols-[1fr_18rem] md:items-end md:gap-14">
          <div data-reveal>
            <div>
              <h2 id="settle-title" className="display text-[2.2rem] md:text-[2.8rem]">
                First, <em className="text-clay-deep">settle</em>
              </h2>
              <p className="mt-3 max-w-2xl text-cocoa-soft">
                For about a week, eat mostly from the lists below. These are low-FODMAP foods: they have few of the sugars and fibres that
                ferment fast and cause gas. Keep portions normal, eat slowly, and drink plenty of water.
              </p>
            </div>
          </div>

          {/* Cucumber in water: a low-FODMAP food and the "drink plenty of water" advice in one picture. */}
          <figure data-reveal="zoom" className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/cucumber-water.jpg"
              alt="Slices of cucumber in a glass as water is poured over them"
              width={732}
              height={850}
              sizes="(min-width: 768px) 18rem, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover md:aspect-auto"
            />
          </figure>
        </div>

        {/*
          The client's "start close to home" idea: your gut bacteria are used to the food you grew up
          with, so stage one begins with the easy foods of your own region. The picker guesses the
          region from the device's time zone, and people can change it.
        */}
        <div data-reveal className="mt-14">
          <h3 className="display text-[1.7rem] md:text-[2rem]">Start with the food of home</h3>
          <p className="mt-3 max-w-2xl text-cocoa-soft">
            Your gut bacteria are used to the food you grew up with, so begin there. Choose your region to see its
            easy foods, and the harder ones you&apos;ll bring back later.
          </p>
          <div className="mt-8">
            <RegionFoods />
          </div>
        </div>

        <h3 data-reveal className="display mt-16 text-[1.7rem] md:text-[2rem]">
          Easy foods from anywhere
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EASY_FOODS.map((group, index) => (
            <div key={group.title} data-reveal style={stagger(index)} className="rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5">
              <h3 className="display text-[1.45rem]">{group.title}</h3>
              <ul className="mt-4 space-y-1.5 text-cocoa-soft">
                {group.foods.map((food) => (
                  <li key={food}>{food}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Cooking without onion and garlic is the hard part of settling, so it gets its own card. */}
          <div data-reveal style={stagger(EASY_FOODS.length)} className="rounded-[1.5rem] bg-oat p-7">
            <h3 className="display text-[1.45rem]">Flavour without onion</h3>
            <ul className="mt-4 space-y-3 text-cocoa-soft">
              {FLAVOUR_TIPS.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        <p data-reveal className="mt-8 max-w-2xl text-[0.95rem] text-cocoa-soft">
          Settling is short on purpose. Staying on low-FODMAP food for months can starve the very bacteria we want to
          grow. Once the bloating has calmed down, usually after about a week, move on.
        </p>
      </section>

      {/* ---------- 4. Welcome back ---------- */}
      <section id="welcome-back" className="mt-28 scroll-mt-24" aria-labelledby="welcome-title">
        {/* Heading on the left, the apple-shaped plate on the right (stacked on phones), like stage one. */}
        <div className="grid gap-10 md:grid-cols-[1fr_18rem] md:items-end md:gap-14">
          <div data-reveal>
            <h2 id="welcome-title" className="display text-[2.2rem] md:text-[2.8rem]">
              Then, <em className="text-clay-deep">welcome food back</em>
            </h2>
            <p className="mt-3 max-w-2xl text-cocoa-soft">
              Over the next few weeks, at your own pace, bring back the high-FODMAP foods one family at a time. Try a
              small portion one day. The next day, go back to your settle foods and notice how you feel. That way you
              know exactly which food did what. Then move on to the next family when you&apos;re ready.
            </p>
          </div>

          {/*
            Apple and artichoke are harder foods worth bringing back; yoghurt and miso are ferments that
            help. The photo has a white background, so it sits on a white rounded tile to look intentional.
          */}
          <figure data-reveal="zoom" className="overflow-hidden rounded-[1.75rem] bg-white p-4">
            <Image
              src="/images/gut-reset-plate.jpg"
              alt="An apple-shaped plate with yoghurt, chia seeds, sliced green apple, artichoke hearts and a small bowl of miso"
              width={680}
              height={665}
              sizes="(min-width: 768px) 18rem, 100vw"
              className="mx-auto h-auto w-full max-w-[22rem]"
            />
          </figure>
        </div>

        {/* The food families, in a suggested order, set like a numbered list. */}
        <ol className="mt-12 border-t border-cocoa/15">
          {FOOD_FAMILIES.map((family, index) => (
            <li
              key={family.family}
              data-reveal
              style={stagger(index)}
              className="grid gap-x-8 gap-y-2 border-b border-cocoa/15 py-8 md:grid-cols-[8rem_1fr_1.2fr]"
            >
              <span className="display pt-1 text-[1.3rem] italic text-clay-deep">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-[1.8rem] leading-tight">{family.family}</h3>
                <p className="mt-1 text-[0.95rem] text-cocoa-soft">{family.foods}</p>
              </div>
              <p className="text-cocoa md:pt-2">
                <span className="text-clay-deep">Start with: </span>
                {family.tryThis}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div data-reveal className="rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5">
            <h3 className="display text-[1.45rem]">If a food bothers you</h3>
            <p className="mt-3 text-cocoa-soft">
              Don&apos;t drop it. Wait a few days, then try half the amount. Or try it fermented (see below). A little
              discomfort is your gut adjusting. Real pain is a sign to slow down and speak to a doctor or dietitian.
            </p>
          </div>
          <div data-reveal style={stagger(1)} className="rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5">
            <h3 className="display text-[1.45rem]">How long does it take?</h3>
            <p className="mt-3 text-cocoa-soft">
              As long as your gut needs. With a rest day after each family, working through all seven takes a few
              weeks. If you need to go slower, that&apos;s fine. There&apos;s no finish line to race to. The goal is a gut that can enjoy a full, varied
              plate again.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 5. Ferment the hard ones ---------- */}
      <section className="mt-28" aria-labelledby="ferment-title">
        <div data-reveal>
          <div>
            <h2 id="ferment-title" className="display text-[2.2rem] md:text-[2.8rem]">
              Last, <em className="text-clay-deep">ferment and keep going</em>
            </h2>
            <p className="mt-3 max-w-2xl text-cocoa-soft">
              When food ferments, bacteria do part of the digesting for you. They break down some of the sugars that
              cause gas. So a food that bloats you fresh is often much kinder once it has been fermented. From here, keep
              adding new plants. Every one feeds a different kind of gut bacteria.
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {FERMENT_SWAPS.map((swap, index) => (
            <li key={swap.hard} data-reveal style={stagger(index)}>
              <Link
                href={swap.href}
                className="group flex h-full flex-col justify-between rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5 transition duration-500 hover:-translate-y-1"
              >
                <p className="text-cocoa-soft">
                  Instead of fresh <span className="text-cocoa">{swap.hard.toLowerCase()}</span>
                </p>
                <p className="display mt-6 flex items-center justify-between text-[1.8rem] leading-tight">
                  {swap.easier}
                  <Icon name="arrow" className="h-5 w-5 text-clay-deep transition group-hover:translate-x-1" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- 6. The gut diary ---------- */}
      <section className="mt-28" aria-labelledby="diary-title">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <h2 id="diary-title" className="display text-[2.2rem] md:text-[2.8rem]">
            Listen to your gut, <em className="text-clay-deep">literally</em>
          </h2>
          <p className="mt-4 text-cocoa-soft">
            Your gut talks to the rest of you. Many people notice their energy and sleep change before their belly
            does.
          </p>
        </div>
        <div data-reveal className="mx-auto mt-10 max-w-4xl">
          <GutDiary />
        </div>
      </section>

      {/* ---------- 7. Safety ---------- */}
      <aside data-reveal className="mx-auto mt-20 max-w-3xl rounded-[1.5rem] border border-cocoa/10 p-7 text-[0.95rem] text-cocoa-soft md:p-9">
        <h2 className="display text-[1.5rem] text-cocoa">Before you begin</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-clay">
          <li>
            If you have IBS, coeliac disease, Crohn&apos;s or colitis, or you&apos;re pregnant, do this with your doctor
            or a dietitian.
          </li>
          <li>
            See a doctor first if you have blood in your stool, weight loss you can&apos;t explain, fevers, or pain that
            wakes you up at night.
          </li>
          <li>
            Not sure where to begin? <Link href="/check-in" className="text-clay-deep underline underline-offset-4">Take the check-in</Link> for
            ideas that match how you feel.
          </li>
        </ul>
      </aside>
    </div>
  );
}

/*
  Daily habits (in More), laid out as a gentle walk through the day.
  The hero photo sets the mood. Each time of day then gets its own photo
  (shown whole, never cropped by the layout) and its rituals.

  Hero layout:
  - Phones: photo on top, title underneath, so the title never covers the dancer.
  - Wider screens: the title rests on the photo, over a soft shadow.
*/
import type { Metadata } from "next";
import Image from "next/image";
import { RitualDay } from "./RitualDay";

export const metadata: Metadata = { title: "Daily habits" };

export default function HabitsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-3 pt-4 md:px-8 md:pt-8">
        <div className="relative overflow-hidden rounded-[2rem]">
          <Image
            src="/images/arms-to-sun.jpg"
            alt="A woman raising her arms to the sun on a beach at golden hour"
            width={736}
            height={440}
            priority
            sizes="(min-width: 1152px) 72rem, 100vw"
            className="kenburns h-[19rem] w-full object-cover object-[50%_85%] md:h-[34rem] md:object-bottom"
          />
          {/* An even, flat shade on wider screens, where the text sits on the photo, so it stays readable. */}
          <div className="absolute inset-0 hidden bg-cocoa/35 md:block" />
          <div className="rise hidden md:absolute md:inset-y-0 md:left-0 md:flex md:max-w-xl md:flex-col md:justify-end md:px-14 md:pb-24 md:pt-14">
            <h1 className="display text-[4.4rem] text-porcelain">
              A kinder day, <em>for your gut</em>
            </h1>
            <p className="mt-4 text-[1.05rem] text-porcelain/90">
              Small habits that help your gut, and none of them cost a cent. Pick one, do it for a week, then add another.
            </p>
          </div>
        </div>

        {/* The same words for phones, sitting under the photo */}
        <div className="rise px-2 pt-8 md:hidden">
          <h1 className="display text-[2.7rem]">
            A kinder day, <em className="text-clay-deep">for your gut</em>
          </h1>
          <p className="mt-3 text-cocoa-soft">
            Small habits that help your gut, and none of them cost a cent. Pick one, do it for a week, then add another.
          </p>
        </div>
      </section>

      <RitualDay />
    </>
  );
}

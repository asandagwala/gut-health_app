import type { Metadata } from "next";
import Image from "next/image";
import { ScreenTitle } from "@/components/ui";
import { Parallax } from "@/components/motion/Parallax";
import { PlanTracker } from "./PlanTracker";

export const metadata: Metadata = { title: "Plan" };

// The Plan tab: three steps, with your progress saved on this device.
// It closes with "Happy gut, happy life." on the beach photo (moved here from the home page).
export default function PlanPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
        <ScreenTitle
          title={
            <>
              Your <em className="text-clay-deep">plan</em>
            </>
          }
        >
          <p>Three steps to a calmer gut. Go at your own pace.</p>
        </ScreenTitle>
        <div className="mt-8">
          <PlanTracker />
        </div>
      </div>

      {/* Happy gut, happy life. The words sit in the open sky, so they never cover the dancer. */}
      <section className="mx-auto mt-16 max-w-6xl px-3 md:px-8">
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
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ScreenTitle } from "@/components/ui";
import { RitualDay } from "./RitualDay";

export const metadata: Metadata = { title: "Daily habits" };

// Daily habits (in More): small, free habits for each part of the day. Pick one for the week.
export default function HabitsPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
        <ScreenTitle title="Daily habits">
          <p>Small habits that help your gut, and none of them cost a cent. Pick one, do it for a week, then add another.</p>
        </ScreenTitle>
        <figure className="mt-6 overflow-hidden rounded-[1.5rem]">
          <Image
            src="/images/arms-to-sun.jpg"
            alt="A woman raising her arms to the sun on a beach at golden hour"
            width={736}
            height={440}
            priority
            sizes="(min-width: 768px) 44rem, 100vw"
            className="aspect-[16/9] w-full object-cover object-bottom"
          />
        </figure>
      </div>
      <RitualDay />
    </>
  );
}

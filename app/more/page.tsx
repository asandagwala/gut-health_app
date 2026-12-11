import type { Metadata } from "next";
import Image from "next/image";
import { MoreList } from "./MoreList";

export const metadata: Metadata = { title: "More" };

// The More tab: everything that isn't a daily screen, as a menu.
// It opens on the sculpted linen photo (moved here from the home page), under a pale
// wash so the title is easy to read. The fabric is soft, so text on it stays calm.
export default function MorePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      <header className="rise relative overflow-hidden rounded-[2rem]">
        <Image
          src="/images/sculpted-linen.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 44rem, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linen/55" />
        <h1 className="display relative px-7 py-16 text-[2.6rem] leading-[1.05] md:px-10 md:py-20 md:text-[3.4rem]">
          A little <em className="text-clay-deep">more</em>
        </h1>
      </header>
      <div className="mt-10">
        <MoreList />
      </div>
    </div>
  );
}

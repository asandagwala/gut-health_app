/*
  A page opener: a wide photo with the page title.

  - Phones: the photo sits on top and the title goes underneath, so the words never
    cover the most important part of the picture.
  - Wider screens: the title rests on the photo, over a soft shadow on the left.
  - The photo zooms out very slowly when the page opens (the "kenburns" class in globals.css).
  - With `fizz`, small bubbles rise through the photo, like a fermenting drink.
*/
import Image from "next/image";
import { Bubbles } from "./motion/Bubbles";

export function PhotoHero({
  src,
  alt,
  width,
  height,
  eyebrow,
  title,
  children,
  focus = "50% 50%", // which part of the photo to keep when it has to be trimmed to fit
  fizz = false, // show rising bubbles over the photo (used on Ferments)
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  focus?: string;
  fizz?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-3 pt-4 md:px-8 md:pt-8">
      <div className="relative overflow-hidden rounded-[2rem]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          sizes="(min-width: 1152px) 72rem, 100vw"
          style={{ objectPosition: focus }}
          className="kenburns h-[17rem] w-full object-cover md:h-[30rem]"
        />
        {fizz ? <Bubbles /> : null}
        {/* Shadow behind the title, only on wider screens where the title sits on the photo. */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-cocoa/65 via-cocoa/20 to-transparent md:block" />
        <div className="rise hidden md:absolute md:inset-y-0 md:left-0 md:flex md:max-w-xl md:flex-col md:justify-end md:p-14">
          <p className="eyebrow !text-porcelain/85">{eyebrow}</p>
          <h1 className="display mt-4 text-[4rem] text-porcelain [&_em]:text-porcelain">{title}</h1>
          {children ? <div className="mt-4 text-[1.05rem] text-porcelain/90">{children}</div> : null}
        </div>
      </div>

      {/* The same words for phones, under the photo. */}
      <div className="rise px-2 pt-8 md:hidden">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-3 text-[2.6rem]">{title}</h1>
        {children ? <div className="mt-3 text-cocoa-soft">{children}</div> : null}
      </div>
    </section>
  );
}

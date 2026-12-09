"use client";
/*
  The home page hero picture, inspired by the mood board's "reminder on a bowl of food" posts.

  Food photos slowly cross-fade and zoom (a "Ken Burns" effect), and with each
  new photo a frosted reminder note slides in, like a notification arriving on a phone.

  Accessibility:
  - Anything that moves on its own for more than five seconds needs a pause button (WCAG 2.2.2).
  - If someone's phone is set to reduce motion, nothing changes on its own; they can tap "Next note".
  - The notes are not announced every few seconds, as that would be tiring for screen-reader users.
*/
import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

type Slide = { src: string; text: string };

// Each photo is paired with a note that suits it. Photos are decorative, so alt text is empty.
// Rule for the whole site: each photo appears in one place only.
const SLIDES: Slide[] = [
  { src: "/images/blueberries.jpg", text: "Frozen blueberries count. They're just as good as fresh, and often cheaper." },
  { src: "/images/figs-yoghurt.jpg", text: "Good morning. A glass of water before the coffee, please. Your gut will thank you all day." },
  { src: "/images/banana-almonds.jpg", text: "Your gut bacteria have asked for a plant. Any plant. They're not fussy." },
];

const SECONDS_PER_SLIDE = 6;

export function HeroNotes() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lessMotion, setLessMotion] = useState(false);

  // Read the phone's motion setting once, after the page loads in the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLessMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Move to the next slide every few seconds, unless paused.
  useEffect(() => {
    if (paused || lessMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, SECONDS_PER_SLIDE * 1000);
    return () => window.clearInterval(timer);
  }, [paused, lessMotion]);

  const slide = SLIDES[index];

  return (
    <div className="mx-auto w-full max-w-[22rem] md:max-w-[26rem]">
      {/* The photo and the note share this box, so the note always sits on the photo. */}
      <div className="relative">
        {/* Two soft glows of colour behind the arch, slowly breathing, so the hero feels warm and alive. */}
        <div aria-hidden="true" className="breathe absolute -left-10 top-10 h-56 w-56 rounded-full bg-apricot/70 blur-3xl" />
        <div aria-hidden="true" className="breathe absolute -right-8 bottom-16 h-48 w-48 rounded-full bg-sage-soft blur-2xl [animation-delay:-4s]" />
        {/* The arch is the one decorative shape on this page. */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[999px_999px_1.75rem_1.75rem] bg-oat">
          {SLIDES.map((item, i) => (
            <Image
              key={item.src}
              src={item.src}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 26rem, 90vw"
              className={`object-cover transition-opacity duration-[1400ms] ease-out ${
                i === index ? "kenburns opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* A soft shadow at the bottom so the note always reads well. */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cocoa/35 to-transparent" />
        </div>

        {/* The note. `key={index}` makes React draw a fresh card each time, which replays the slide-in animation. */}
        <figure key={index} className="notify-in glass absolute inset-x-4 bottom-4 overflow-hidden rounded-[1.4rem] sm:inset-x-6">
          <div className="flex items-center justify-between px-5 pt-4">
            <p className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-cocoa-soft">
              <Icon name="bell" className="h-3.5 w-3.5" />
              Reminder
            </p>
            <p className="text-[0.75rem] text-cocoa-soft">now</p>
          </div>
          <blockquote className="px-5 pb-4 pt-2 text-[0.98rem] leading-relaxed text-cocoa">{slide.text}</blockquote>
        </figure>
      </div>

      {/* Controls: progress dots, plus pause or next. */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <div className="flex gap-1.5" aria-hidden="true">
          {SLIDES.map((item, i) => (
            <span
              key={item.src}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-clay-deep" : "w-1.5 bg-cocoa/20"}`}
            />
          ))}
        </div>
        {lessMotion ? (
          <button
            type="button"
            onClick={() => setIndex((current) => (current + 1) % SLIDES.length)}
            className="text-[0.72rem] uppercase tracking-[0.18em] text-clay-deep underline-offset-4 hover:underline"
          >
            Next note
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="text-[0.72rem] uppercase tracking-[0.18em] text-clay-deep underline-offset-4 hover:underline"
          >
            {paused ? "Play notes" : "Pause notes"}
          </button>
        )}
      </div>
    </div>
  );
}

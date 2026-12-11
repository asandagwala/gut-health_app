"use client";
/*
  "Did you know?": small food facts in a pop-up, one at a time.

  Before, the facts were a full row of cards on the home page, which was a lot to take in.
  Now the page shows one slim line with a button. Tapping it opens a pop-up with a single
  fact, and people can step to the next one if they're curious.

  How the pop-up works: we use the browser's own <dialog> element with showModal(). It
  already does the hard accessibility work for us:
  - it traps keyboard focus inside the pop-up while it's open,
  - the Escape key closes it,
  - screen readers announce it as a dialog,
  - and focus goes back to the button when it closes.
  Clicking the dark area around the card also closes it.
*/
import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "./Icon";

// Each fact has an optional photo. Each photo is used here only (one photo, one place).
const FACTS: { src?: string; alt?: string; kicker: string; title: string; text: string }[] = [
  {
    kicker: "Every plant counts",
    title: "Thirty plants a week",
    text: "Each plant feeds its own kind of gut bacteria. People who eat thirty or more different plant foods a week tend to have more varied gut bacteria. Fruit, grains, seeds, herbs and spices all count.",
  },
  {
    src: "/images/dates-close.jpg",
    alt: "A close-up of soft, sticky dates",
    kicker: "Sugar cravings?",
    title: "Reach for two dates",
    text: "Dates are sweet, but they bring fibre with them, which slows the sugar down. Try them with a spoon of peanut butter and a pinch of salt.",
  },
  {
    src: "/images/walnuts.jpg",
    alt: "A ceramic bowl of walnuts on a wooden table",
    kicker: "A handful a day",
    title: "Walnuts feed your gut",
    text: "Walnuts carry plant omega-3 fats and fibre. Studies suggest a daily handful helps the bacteria that keep your gut lining happy.",
  },
  {
    src: "/images/green-juice.jpg",
    alt: "A glass of bright green juice with ice, seen from above",
    kicker: "Small swap",
    title: "Blend, don't juice",
    text: "A juicer throws away the fibre, and fibre is exactly what your gut bacteria eat. Blending keeps all of it in your glass.",
  },
];

export function DidYouKnow() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const fact = FACTS[index];

  function open() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  // Steps forward or back, wrapping around at either end.
  function step(direction: 1 | -1) {
    setIndex((current) => (current + direction + FACTS.length) % FACTS.length);
  }

  // A click on the dialog itself (not on the card inside it) means the backdrop was clicked.
  function closeOnBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) close();
  }

  return (
    <>
      {/* The slim line on the page that opens the pop-up. */}
      <div
        data-reveal
        className="flex flex-col items-start gap-4 rounded-[1.6rem] bg-porcelain p-7 ring-1 ring-cocoa/5 sm:flex-row sm:items-center sm:justify-between md:px-10"
      >
        <div>
          <p className="eyebrow">Did you know?</p>
          <p className="display mt-2 text-[1.6rem] leading-tight">A few small food facts, one at a time.</p>
        </div>
        <button
          type="button"
          onClick={open}
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-clay-deep px-6 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition-colors hover:bg-cocoa"
        >
          Show me one
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>

      {/* The pop-up itself. Styles for the dark backdrop and the opening fade are in globals.css (.fact-dialog). */}
      <dialog
        ref={dialogRef}
        onClick={closeOnBackdrop}
        aria-labelledby="fact-title"
        className="fact-dialog m-auto w-[min(92vw,30rem)] overflow-hidden rounded-[1.75rem] bg-porcelain p-0 text-cocoa"
      >
        {fact.src ? (
          <div className="relative aspect-[4/3]">
            <Image src={fact.src} alt={fact.alt ?? ""} fill sizes="30rem" className="object-cover" />
          </div>
        ) : null}

        <div className="p-7">
          <p className="pr-12 text-[0.7rem] uppercase tracking-[0.22em] text-clay-deep">{fact.kicker}</p>
          <h2 id="fact-title" className="display mt-2 text-[1.9rem] leading-[1.1]">
            {fact.title}
          </h2>
          <p className="mt-3 text-cocoa-soft">{fact.text}</p>

          <div className="mt-7 flex items-center justify-between gap-3">
            <p className="text-sm text-cocoa-soft" aria-live="polite">
              {index + 1} of {FACTS.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous fact"
                className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15 transition hover:bg-oat"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next fact"
                className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15 transition hover:bg-oat"
              >
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-porcelain/85 text-cocoa backdrop-blur transition hover:bg-porcelain"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      </dialog>
    </>
  );
}

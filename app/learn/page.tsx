/*
  How it works (opened from More).
  The two explainer sections that used to sit on the home page, unchanged in design:
  - Low FODMAP and high FODMAP, beside the stomach-shaped plate photo.
  - "Did you know?": food facts that open in a pop-up.
  They live here so the home page can be the hero alone.
*/
import type { Metadata } from "next";
import { FodmapExplainer } from "@/components/FodmapExplainer";
import { DidYouKnow } from "@/components/DidYouKnow";

export const metadata: Metadata = { title: "How it works" };

export default function LearnPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-8 md:pt-16" aria-labelledby="fodmap-heading">
        <div className="rise mx-auto max-w-2xl text-center">
          <h1 id="fodmap-heading" className="display text-[2.4rem] leading-[1.05] md:text-[3.2rem]">
            Low FODMAP, <em className="text-clay-deep">high FODMAP</em>
          </h1>
          <p className="mt-4 text-cocoa-soft">
            Some foods are easy for your gut to break down. Others take more work, and that work can feel like bloating.
          </p>
        </div>
        <div className="mt-12">
          <FodmapExplainer />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 md:px-8" aria-label="Did you know?">
        <DidYouKnow />
      </section>
    </>
  );
}

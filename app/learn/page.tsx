import type { Metadata } from "next";
import { ScreenTitle } from "@/components/ui";
import { FodmapExplainer } from "@/components/FodmapExplainer";
import { DidYouKnow } from "@/components/DidYouKnow";

export const metadata: Metadata = { title: "How it works" };

// "How it works" (in More): the why behind the plan, for people who want it.
// Kept out of the daily screens on purpose, so those stay short.
export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-8 md:px-8 md:pt-12">
      <ScreenTitle
        title={
          <>
            How it <em className="text-clay-deep">works</em>
          </>
        }
      />

      {/* Why we never cut food out for good: the client's exercise comparison. */}
      <section className="mt-8 max-w-2xl" aria-labelledby="why-title">
        <h2 id="why-title" className="display text-[1.8rem]">
          Why not just cut foods out?
        </h2>
        <p className="mt-3 text-cocoa-soft">
          Your gut is home to trillions of bacteria, and most of them live on plants. Cut a food out, and the bacteria
          that eat it slowly disappear, so that food gets even harder to eat.
        </p>
        <p className="mt-3 text-cocoa-soft">
          Think of exercise. When you start, your muscles ache. You don&apos;t stop moving for ever. You go again, a
          little lighter. Your gut works the same way.
        </p>
      </section>

      <section className="mt-16" aria-labelledby="fodmap-title">
        <h2 id="fodmap-title" className="display mb-8 text-[1.8rem]">
          Easy foods and harder foods
        </h2>
        <FodmapExplainer />
      </section>

      <div className="mt-16">
        <DidYouKnow />
      </div>
    </div>
  );
}

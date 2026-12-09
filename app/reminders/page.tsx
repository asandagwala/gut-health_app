import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { LockScreen } from "@/components/LockScreen";
import { BackendNotice } from "@/components/BackendNotice";
import { backendReady, VAPID_PUBLIC_KEY } from "@/lib/config";
import { REMINDERS } from "@/lib/reminderMessages";
import { ReminderSettings } from "./ReminderSettings";

export const metadata: Metadata = { title: "Reminders" };

export default function RemindersPage() {
  // A few examples of each style, so people know what they're signing up for.
  const kind = REMINDERS.filter((m) => m.tone === "kind").slice(0, 3);
  const funny = REMINDERS.filter((m) => m.tone === "funny").slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8 md:pt-16">
      <PageIntro eyebrow="Little nudges" title={<>Reminders that <em className="text-clay-deep">make your day</em></>}>
        <p>A few kind words, a few silly ones, and the occasional nudge to drink some water. You choose the times.</p>
      </PageIntro>

      <div className="mt-12 grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr]">
        {/* A phone lock screen showing what the reminders look like. */}
        <div data-reveal="zoom" className="md:sticky md:top-24">
          <LockScreen />
        </div>

        <div>
          {backendReady && VAPID_PUBLIC_KEY ? (
            <ReminderSettings />
          ) : (
            <BackendNotice feature="Phone reminders" />
          )}

          <div data-reveal className="mt-12 grid gap-8 sm:grid-cols-2">
            <section>
              <h2 className="eyebrow">Kind ones, like</h2>
              <ul className="mt-4 space-y-4">
                {kind.map((m) => (
                  <li key={m.text} className="display text-[1.15rem] italic leading-snug">
                    &ldquo;{m.text}&rdquo;
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="eyebrow">Funny ones, like</h2>
              <ul className="mt-4 space-y-4">
                {funny.map((m) => (
                  <li key={m.text} className="display text-[1.15rem] italic leading-snug">
                    &ldquo;{m.text}&rdquo;
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

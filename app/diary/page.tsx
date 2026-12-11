import type { Metadata } from "next";
import { ScreenTitle } from "@/components/ui";
import { DiaryView } from "./DiaryView";

export const metadata: Metadata = { title: "Diary" };

// The Diary tab: log how your gut, energy and sleep were today, and what you ate.
export default function DiaryPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      <ScreenTitle
        title={
          <>
            Your <em className="text-clay-deep">diary</em>
          </>
        }
      >
        <p>Log how you felt and what you ate. It takes about 30 seconds, and it stays on this device.</p>
      </ScreenTitle>
      <div className="mt-8">
        <DiaryView />
      </div>
    </div>
  );
}

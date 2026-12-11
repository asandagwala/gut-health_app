import type { Metadata } from "next";
import { ScreenTitle } from "@/components/ui";
import { PlanTracker } from "./PlanTracker";

export const metadata: Metadata = { title: "Plan" };

// The Plan tab: three steps, with your progress saved on this device.
export default function PlanPage() {
  return (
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
  );
}

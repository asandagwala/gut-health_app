import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { BackendNotice } from "@/components/BackendNotice";
import { backendReady } from "@/lib/config";
import { KitchenScan } from "./KitchenScan";

export const metadata: Metadata = { title: "Kitchen" };

export default function KitchenPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 md:px-8 md:pt-16">
      <PageIntro eyebrow="Cook from what you have" title={<>What&apos;s in <em className="text-clay-deep">your kitchen?</em></>}>
        <p>
          Take a photo of your fridge, pantry shelf or counter. We&apos;ll suggest gut-friendly meals you can make with
          what&apos;s already there.
        </p>
      </PageIntro>
      <div className="mt-10">{backendReady ? <KitchenScan /> : <BackendNotice feature="The kitchen scan" />}</div>
    </div>
  );
}

import type { Metadata } from "next";
import { PhotoHero } from "@/components/PhotoHero";
import { BackendNotice } from "@/components/BackendNotice";
import { backendReady } from "@/lib/config";
import { KitchenScan } from "./KitchenScan";

export const metadata: Metadata = { title: "Kitchen" };

export default function KitchenPage() {
  return (
    <>
      <PhotoHero
        src="/images/bowl-in-hands.jpg"
        alt="Hands holding a bright bowl of salmon, tomatoes, broccoli and lime"
        width={736}
        height={345}
        focus="50% 40%"
        eyebrow="Cook from what you have"
        title={<>What&apos;s in <em className="text-clay-deep">your kitchen?</em></>}
      >
        <p>
          Take a photo of your fridge, pantry shelf or counter. We&apos;ll suggest gut-friendly meals you can make with
          what&apos;s already there.
        </p>
      </PhotoHero>
      <div data-reveal className="mx-auto mt-10 max-w-4xl px-5 md:px-8">
        {backendReady ? <KitchenScan /> : <BackendNotice feature="The kitchen scan" />}
      </div>
    </>
  );
}

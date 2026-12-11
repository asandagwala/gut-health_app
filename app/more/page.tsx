import type { Metadata } from "next";
import { ScreenTitle } from "@/components/ui";
import { MoreList } from "./MoreList";

export const metadata: Metadata = { title: "More" };

// The More tab: everything that isn't a daily screen, as one plain list (like a phone's settings).
export default function MorePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      <ScreenTitle title={<>A little <em className="text-clay-deep">more</em></>} />
      <div className="mt-8">
        <MoreList />
      </div>
    </div>
  );
}

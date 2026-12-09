import type { Metadata } from "next";
import { CheckIn } from "./CheckIn";

export const metadata: Metadata = { title: "Check-in" };

// The page itself is simple. All the interactive parts live in CheckIn.tsx.
export default function CheckInPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 md:px-8 md:pt-16">
      <CheckIn />
    </div>
  );
}

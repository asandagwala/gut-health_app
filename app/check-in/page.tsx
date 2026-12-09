import type { Metadata } from "next";
import { CheckIn } from "./CheckIn";

export const metadata: Metadata = { title: "Check-in" };

// The page itself is simple. All the interactive parts, and the layout, live in CheckIn.tsx.
export default function CheckInPage() {
  return <CheckIn />;
}

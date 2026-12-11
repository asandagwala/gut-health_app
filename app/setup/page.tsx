import type { Metadata } from "next";
import { CheckIn } from "./CheckIn";

export const metadata: Metadata = { title: "Set up" };

// Set up: a few questions on the first visit. Once answered, this page shows your personal tips
// (and lets you change your answers). All the interactive parts live in CheckIn.tsx.
export default function SetupPage() {
  return <CheckIn />;
}

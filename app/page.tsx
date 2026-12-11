/*
  Home (the first tab): just the full-screen hero, nothing else.

  Asanda asked (12 December 2026) for the home page to be the hero alone, so it feels calm
  and opens like a magazine cover. The other designed sections were moved, unchanged, to
  the tabs they belong with:
  - "Your gut knows where you grew up" and "Happy gut, happy life." → Plan
  - The word ribbon and the ancient grains band → Meals
  - Low FODMAP / high FODMAP and "Did you know?" → How it works (in More)
  - The sculpted linen photo → the opening of More

  The hero's buttons change once someone has set up: "Log today" and "Your plan"
  instead of "Get started" (see components/HeroVideo.tsx).
*/
import { HeroVideo } from "@/components/HeroVideo";

export default function HomePage() {
  return <HeroVideo />;
}

/*
  "Low FODMAP, high FODMAP": the client's starting point, explained on the home page.

  FODMAP (say "fod-map") is a group of sugars and fibres that some guts find hard to break
  down. Low-FODMAP foods are easy to digest. High-FODMAP foods are harder, but they feed our
  gut bacteria, so we never cut them out: we bring them back slowly (see app/two-weeks).

  The stomach-shaped plate photo sits beside the two lists. Its background was warmed to
  exactly #f7f5f1 (plate-warm.jpg), and the card uses that same colour, so the photo has no
  visible box around it. Almost everything on the plate is low FODMAP, which the caption says.

  The food lists are short on purpose. The full lists, with portions, are on the Two weeks page.
*/
import Image from "next/image";
import { ButtonLink } from "./ui";

const LOW = ["Pumpkin", "Sweet potato", "Carrots", "Pap", "Rice", "Oats", "Eggs", "Bananas", "Naartjies"];
const HIGH = ["Onion", "Garlic", "Cabbage", "Broccoli", "Sugar beans", "Lentils", "Green peas", "Apples", "Milk"];

// One list of foods, set as soft pills so they're easy to scan.
function FoodPills({ foods }: { foods: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {foods.map((food) => (
        <li key={food} className="rounded-full border border-cocoa/15 px-3.5 py-1.5 text-[0.92rem]">
          {food}
        </li>
      ))}
    </ul>
  );
}

export function FodmapExplainer() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
      <figure data-reveal="zoom" className="rounded-[2rem] bg-[#f7f5f1] p-6 md:p-10">
        <Image
          src="/images/plate-warm.jpg"
          alt="A plate shaped like a stomach, filled with banana, ginger, blueberries, raspberries, papaya, pomegranate, oats, chia seeds and kimchi, with kiwi and yoghurt beside it"
          width={590}
          height={690}
          sizes="(min-width: 768px) 30rem, 90vw"
          className="mx-auto h-auto w-full max-w-[26rem]"
        />
        <figcaption className="mt-4 text-center text-[0.85rem] text-cocoa-soft">
          Most of this plate is low FODMAP, so it&apos;s gentle on a tired gut.
        </figcaption>
      </figure>

      <div>
        <div data-reveal className="border-t border-cocoa/15 pt-6">
          <p className="eyebrow">Easy to digest</p>
          <h3 className="display mt-2 text-[1.9rem]">Low FODMAP</h3>
          <p className="mt-2 text-cocoa-soft">Your gut breaks these down without much fuss. This is where we start.</p>
          <FoodPills foods={LOW} />
        </div>

        <div data-reveal style={{ "--delay": "150ms" } as React.CSSProperties} className="mt-10 border-t border-cocoa/15 pt-6">
          <p className="eyebrow">Harder, but worth it</p>
          <h3 className="display mt-2 text-[1.9rem]">High FODMAP</h3>
          <p className="mt-2 text-cocoa-soft">
            These can cause gas, bloating and cramps when your gut is out of practice. They also feed your good
            bacteria, so we bring them back slowly instead of cutting them out.
          </p>
          <FoodPills foods={HIGH} />
        </div>

        <div data-reveal className="mt-10">
          <ButtonLink href="/two-weeks">See the two-week plan</ButtonLink>
        </div>
      </div>
    </div>
  );
}

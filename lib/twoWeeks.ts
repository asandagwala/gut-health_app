/*
  The content for "Your two weeks", the heart of the app.

  The idea, in plain words:
  - Week one (Settle): eat mostly low-FODMAP foods. These are foods most guts break down
    easily, so bloating and cramps calm down.
  - Week two (Welcome back): bring the harder, high-FODMAP foods back one family at a time,
    in small portions, with a rest day in between to see how you feel.
  - After that: keep going, and lean on fermented versions of the foods that are still hard.

  What is FODMAP? A group of carbohydrates (types of sugar and fibre) that some guts find
  hard to break down. The letters stand for Fermentable Oligosaccharides, Disaccharides,
  Monosaccharides And Polyols. "High FODMAP" foods have lots of them, "low" have few.

  Why we don't stay low for long: the bacteria in our gut live on exactly these foods.
  Cutting them out for months starves the very bacteria we want to grow.

  Portions are rough household measures, kept small on purpose. Some foods (like butternut)
  are only low FODMAP in a small serving. If you change a food here, check it against a
  trusted FODMAP list (Monash University's app is the standard one).

  Everything here is plain data, so the pages stay simple and the words are easy to edit.
*/

// ---------- Week one: foods your gut finds easy ----------

export type FoodGroup = { title: string; foods: string[] };

export const EASY_FOODS: FoodGroup[] = [
  {
    title: "Vegetables",
    foods: [
      "Pumpkin",
      "Sweet potato (half a cup)",
      "Butternut (a quarter cup)",
      "Carrots",
      "Baby spinach",
      "Green beans",
      "Tomatoes",
      "Cucumber",
      "Red pepper",
      "Baby marrow (half a cup)",
    ],
  },
  {
    title: "Grains and starches",
    foods: ["Pap (maize meal)", "Mabele (sorghum)", "Rice", "Potatoes", "Oats (half a cup)", "Quinoa", "Millet"],
  },
  {
    title: "Fruit",
    foods: ["Naartjies and oranges", "Firm bananas", "Strawberries", "Pineapple", "Grapes", "Kiwi", "Blueberries"],
  },
  {
    title: "Protein and dairy",
    foods: ["Eggs", "Chicken", "Fish, including pilchards", "Beef", "Firm tofu", "Hard cheese", "Lactose-free milk"],
  },
  {
    title: "Nuts, seeds and drinks",
    foods: ["Peanuts", "Pumpkin seeds", "Walnuts", "Macadamias", "Rooibos", "Water, and plenty of it"],
  },
];

// Onion and garlic are in almost every pot, so people need another way to add flavour in week one.
export const FLAVOUR_TIPS = [
  "Use the green tops of spring onions and chives instead of onion.",
  "Garlic-infused oil gives you the taste of garlic without the part that bloats. Just don't eat the garlic pieces.",
  "Lean on fresh ginger, herbs, lemon, chilli and a good pinch of salt.",
];

// ---------- Week two: bringing foods back ----------

export type TestDay = {
  day: number;
  family: string; // the plain-language name of the FODMAP group
  foods: string; // which foods belong to it
  tryThis: string; // the small test portion
};

// One family every second day. The days in between are rest days: back to week-one food,
// so any reaction clearly belongs to the food you just tried.
export const TEST_DAYS: TestDay[] = [
  {
    day: 8,
    family: "Onion and garlic",
    foods: "Onion, garlic, leeks, and wheat bread in big portions.",
    tryThis: "Cook a tablespoon of onion or half a clove of garlic into your supper.",
  },
  {
    day: 10,
    family: "Beans and lentils",
    foods: "Sugar beans, lentils, chickpeas, and green peas.",
    tryThis: "Two tablespoons of well-cooked lentils or beans.",
  },
  {
    day: 12,
    family: "Milk",
    foods: "Fresh milk, soft cheese and ordinary yoghurt.",
    tryThis: "Half a cup of ordinary milk, or a small tub of yoghurt.",
  },
  {
    day: 14,
    family: "Fruit sugars",
    foods: "Apples, pears, mango, watermelon and honey.",
    tryThis: "Half an apple, or a few slices of mango.",
  },
];

// The families that still need their turn after day 14. Same method, same small portions.
export const LATER_FAMILIES = [
  "Cabbage and broccoli in big portions",
  "Mushrooms and cauliflower",
  "Wholewheat bread and pasta",
];

// ---------- After two weeks: ferment the hard ones ----------

// Fermenting lets bacteria break down some of the hard-to-digest carbohydrates before you eat
// the food. So a food that bloats you fresh is often kinder once it has been fermented.
export const FERMENT_SWAPS = [
  { hard: "Cabbage", easier: "Sauerkraut", href: "/ferments/sauerkraut" },
  { hard: "Wheat bread", easier: "Slow sourdough", href: "/ferments" },
  { hard: "Fresh milk", easier: "Amasi or milk kefir", href: "/ferments/milk-kefir" },
];

// ---------- Start close to home ----------

// The South African version of the method: begin with the foods you grew up eating.
export const CLOSE_TO_HOME = {
  easy: ["Pap", "Mabele porridge", "Sweet potato", "Pumpkin", "Naartjies", "Peanuts", "Pilchards", "Rooibos"],
  bringBack: ["Sugar beans", "Cabbage", "The onion in your stew", "Fresh milk", "Mango"],
};

// ---------- The daily check-in during the two weeks ----------

// Three things people can feel change, scored 1 to 5 each day.
export const JOURNAL_SCALES = [
  { id: "belly", label: "Belly comfort", low: "Sore and bloated", high: "Calm" },
  { id: "energy", label: "Energy", low: "Flat", high: "Bright" },
  { id: "sleep", label: "Sleep", low: "Restless", high: "Deep" },
] as const;

export type ScaleId = (typeof JOURNAL_SCALES)[number]["id"];

export const PLAN_LENGTH_DAYS = 14;

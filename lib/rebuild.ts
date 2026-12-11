/*
  The content for "Rebuild", the heart of the app.

  The idea, in plain words. It is not a quick fix or a challenge with an end date.
  It's a way of eating that people move through at their own pace:
  - Settle: eat mostly low-FODMAP foods for about a week. These are foods most guts break
    down easily, so bloating and cramps calm down.
  - Welcome back: bring the harder, high-FODMAP foods back one family at a time, in small
    portions, with a rest day after each to see how you feel. This takes a few weeks.
  - Ferment and keep going: lean on fermented versions of the foods that are still hard,
    and keep adding variety for good.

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

// ---------- Settle: foods your gut finds easy ----------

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
      "Courgette or zucchini (half a cup)",
    ],
  },
  {
    title: "Grains and starches",
    foods: ["Rice, brown or white", "Oats (half a cup)", "Potatoes", "Quinoa", "Sorghum", "Millet", "Buckwheat"],
  },
  {
    title: "Fruit",
    foods: ["Oranges and mandarins", "Firm bananas", "Strawberries", "Pineapple", "Grapes", "Kiwi", "Blueberries"],
  },
  {
    title: "Protein and dairy",
    foods: ["Eggs", "Chicken", "Fish, including sardines", "Beef", "Firm tofu", "Hard cheese", "Lactose-free milk"],
  },
  {
    title: "Nuts, seeds and drinks",
    foods: ["Peanuts", "Pumpkin seeds", "Walnuts", "Macadamias", "Rooibos or peppermint tea", "Water, and plenty of it"],
  },
];

// Onion and garlic are in almost every pot, so people need another way to add flavour while they settle.
export const FLAVOUR_TIPS = [
  "Use the green tops of spring onions and chives instead of onion.",
  "Garlic-infused oil gives you the taste of garlic without the part that bloats. Just don't eat the garlic pieces.",
  "Lean on fresh ginger, herbs, lemon, chilli and a good pinch of salt.",
];

// ---------- Welcome back: bringing foods back ----------

export type FoodFamily = {
  family: string; // the plain-language name of the FODMAP group
  foods: string; // which foods belong to it
  tryThis: string; // the small first portion
};

// The families in a suggested order: the everyday ones first. Each one gets a test day,
// then a rest day on settle foods, so any reaction clearly belongs to the food just tried.
// There is no deadline. People move on when they feel ready.
export const FOOD_FAMILIES: FoodFamily[] = [
  {
    family: "Onion and garlic",
    foods: "Onion, garlic and leeks.",
    tryThis: "Cook a tablespoon of onion or half a clove of garlic into your supper.",
  },
  {
    family: "Beans and lentils",
    foods: "Kidney beans, black beans, lentils, chickpeas and green peas.",
    tryThis: "Two tablespoons of well-cooked lentils or beans.",
  },
  {
    family: "Milk",
    foods: "Fresh milk, soft cheese and ordinary yoghurt.",
    tryThis: "Half a cup of ordinary milk, or a small tub of yoghurt.",
  },
  {
    family: "Fruit sugars",
    foods: "Apples, pears, mango, watermelon and honey.",
    tryThis: "Half an apple, or a few slices of mango.",
  },
  {
    family: "Wheat",
    foods: "Ordinary bread, pasta and wholewheat crackers.",
    tryThis: "One slice of ordinary bread.",
  },
  {
    family: "Cabbage and broccoli",
    foods: "Cabbage, broccoli stalks and Brussels sprouts in bigger portions.",
    tryThis: "Half a cup of cooked cabbage.",
  },
  {
    family: "Mushrooms and cauliflower",
    foods: "Mushrooms, cauliflower and sweetcorn.",
    tryThis: "A few slices of mushroom in a stir-fry.",
  },
];

// ---------- Ferment the hard ones ----------

// Fermenting lets bacteria break down some of the hard-to-digest carbohydrates before you eat
// the food. So a food that bloats you fresh is often kinder once it has been fermented.
export const FERMENT_SWAPS = [
  { hard: "Cabbage", easier: "Sauerkraut", href: "/ferments/sauerkraut" },
  { hard: "Wheat bread", easier: "Slow sourdough", href: "/ferments" },
  { hard: "Fresh milk", easier: "Milk kefir", href: "/ferments/milk-kefir" },
];

// ---------- Start close to home ----------

// The client's idea: your gut grew up on the food of your region, so begin there, then
// widen out. This works anywhere in the world, so people pick their region.
// "easy" foods are low FODMAP in normal portions; "bringBack" foods are high FODMAP.
// Keep each list short and check any new food against a trusted FODMAP list.
export type Region = { id: string; name: string; easy: string[]; bringBack: string[] };

export const REGIONS: Region[] = [
  {
    id: "southern-africa",
    name: "Southern Africa",
    easy: ["Sorghum porridge", "Sweet potato", "Pumpkin", "Naartjies", "Peanuts", "Pilchards", "Rooibos"],
    bringBack: ["Sugar beans", "Cabbage", "The onion in your stew", "Fresh milk", "Mango"],
  },
  {
    id: "west-africa",
    name: "West Africa",
    easy: ["Rice", "Yam", "Cassava", "Plantain", "Okra", "Fish", "Peanuts"],
    bringBack: ["Black-eyed beans", "Onion", "Garlic", "Ripe mango", "Fresh milk"],
  },
  {
    id: "east-africa",
    name: "East Africa",
    easy: ["Green bananas (matoke)", "Rice", "Sweet potato", "Potatoes", "Tilapia", "Eggs", "Ginger tea"],
    bringBack: ["Beans", "Green grams (ndengu)", "Onion", "Garlic", "Fresh milk"],
  },
  {
    id: "mediterranean",
    name: "The Mediterranean",
    easy: ["Olive oil", "Tomatoes", "Aubergine", "Olives", "Fish", "Feta", "Oranges"],
    bringBack: ["Chickpeas and hummus", "Garlic", "Onion", "Figs", "Artichokes"],
  },
  {
    id: "northern-europe",
    name: "Northern Europe",
    easy: ["Potatoes", "Carrots", "Oats", "Eggs", "Fish", "Strawberries", "Spelt sourdough"],
    bringBack: ["Rye bread", "Apples and pears", "Leeks", "Cabbage", "Fresh milk"],
  },
  {
    id: "south-asia",
    name: "South Asia",
    easy: ["Basmati rice", "Potatoes", "Spinach", "Carrots", "Eggs", "Ginger", "Asafoetida (hing)"],
    bringBack: ["Dal and chickpeas", "Onion", "Garlic", "Wheat roti", "Mango"],
  },
  {
    id: "east-asia",
    name: "East and Southeast Asia",
    easy: ["Rice and rice noodles", "Bok choy", "Firm tofu", "Bean sprouts", "Fish", "Eggs", "Ginger"],
    bringBack: ["Garlic", "Spring onion bulbs", "Shiitake mushrooms", "Soy milk", "Wheat noodles"],
  },
  {
    id: "americas",
    name: "The Americas",
    easy: ["Corn tortillas", "Rice", "Potatoes", "Quinoa", "Eggs", "Tomatoes", "Pineapple"],
    bringBack: ["Black beans", "Onion", "Garlic", "Avocado in big portions", "Apples"],
  },
];

// A best guess at someone's region from their device's time zone, so the right list shows
// first. Nothing is sent anywhere, and people can always pick another region.
export function guessRegion(timeZone: string): string {
  const zone = timeZone.toLowerCase();
  const southern = ["johannesburg", "harare", "maputo", "windhoek", "gaborone", "maseru", "mbabane", "lusaka", "blantyre"];
  const west = ["lagos", "accra", "abidjan", "dakar", "bamako", "freetown", "monrovia", "lome", "conakry", "ouagadougou"];
  const east = ["nairobi", "kampala", "dar_es_salaam", "addis_ababa", "kigali", "mogadishu", "bujumbura", "asmara"];
  // The Middle East shares most of its food with the Mediterranean, so it's grouped with it.
  const mediterranean = ["athens", "rome", "madrid", "lisbon", "istanbul", "beirut", "cairo", "tunis", "casablanca", "algiers", "nicosia", "malta", "tripoli", "jerusalem", "amman", "damascus", "baghdad", "riyadh", "dubai", "qatar", "kuwait", "bahrain", "muscat", "tehran"];
  const southAsia = ["kolkata", "calcutta", "karachi", "dhaka", "colombo", "kathmandu", "thimphu"];

  for (const city of southern) if (zone.includes(city)) return "southern-africa";
  for (const city of west) if (zone.includes(city)) return "west-africa";
  for (const city of east) if (zone.includes(city)) return "east-africa";
  for (const city of mediterranean) if (zone.includes(city)) return "mediterranean";
  for (const city of southAsia) if (zone.includes(city)) return "south-asia";
  if (zone.startsWith("europe/")) return "northern-europe";
  if (zone.startsWith("america/")) return "americas";
  if (zone.startsWith("asia/")) return "east-asia";
  return REGIONS[0].id;
}

// ---------- The gut diary ----------

// Three things people can feel change, scored 1 to 5 on the days they write in it.
export const JOURNAL_SCALES = [
  { id: "belly", label: "Belly comfort", low: "Sore and bloated", high: "Calm" },
  { id: "energy", label: "Energy", low: "Flat", high: "Bright" },
  { id: "sleep", label: "Sleep", low: "Restless", high: "Deep" },
] as const;

export type ScaleId = (typeof JOURNAL_SCALES)[number]["id"];

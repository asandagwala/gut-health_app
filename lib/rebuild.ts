/*
  The content for the Plan, the heart of the app.

  The thinking, in plain words. Healing the gut starts with simple eating, the way
  grandmothers and traditional food healers have always done it: warm, cooked, plain food
  from close to home, eaten slowly at regular times. Nothing fancy, nothing you need a
  speciality shop for.

  Three steps, at your own pace:
  1. Calm your gut: about a week of simple, warm, cooked meals that are easy to digest.
     (Most of these are also "low FODMAP": low in the sugars and fibres that cause gas.)
  2. Bring foods back: everyday foods like onion, beans and bread come back one group at a
     time, in small portions, so you can see what your gut is ready for. Nothing is cut out
     for good, because the good bacteria in your gut live on these foods.
  3. Ferment and keep going: fermented foods like sauerkraut and kefir make hard foods
     easier, and you keep eating a wide mix of plants.

  Keep the lists short. People should be able to read a list in a few seconds and cook from it
  tonight. Everything here is plain data, so the pages stay simple and the words are easy to edit.
*/

// The three steps' names, used by Today and Plan so they always match.
export const STEP_NAMES = {
  1: "Calm your gut",
  2: "Bring foods back",
  3: "Ferment and keep going",
} as const;

// ---------- Step 1: calm your gut ----------

export type FoodGroup = { title: string; foods: string[] };

// Simple, warm, whole foods most people can find anywhere. Cooked rather than raw,
// because cooked food takes less work to digest.
export const CALMING_FOODS: FoodGroup[] = [
  { title: "Warm grains", foods: ["Rice porridge (congee)", "Oats, cooked as porridge", "Sorghum or millet porridge", "Potatoes"] },
  { title: "Cooked vegetables", foods: ["Pumpkin", "Carrots", "Sweet potato", "Courgette", "Spinach, wilted"] },
  { title: "Gentle protein", foods: ["Eggs", "Fish", "Chicken, in a soup or stew"] },
  { title: "Soothing extras", foods: ["Broth, chicken or vegetable", "Fresh ginger", "Rooibos or peppermint tea", "A ripe banana"] },
];

// How to eat, not just what. These simple habits matter as much as the food.
export const CALMING_HABITS = [
  "Eat warm, cooked meals.",
  "Eat at the same times each day.",
  "Chew slowly, and put your fork down between bites.",
  "Stop when you're comfortably full, not stuffed.",
  "Sip warm water or tea instead of ice-cold drinks.",
];

// Onion and garlic are in almost every pot, so people need another way to add flavour for now.
export const FLAVOUR_TIPS = [
  "Fresh ginger, herbs, lemon and a pinch of salt.",
  "The green tops of spring onions instead of onion.",
  "Garlic-infused oil, for the taste of garlic without the part that bloats.",
];

// ---------- Step 2: bring foods back ----------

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
    family: "Sweet fruit",
    foods: "Apples, pears, mango, watermelon and honey.",
    tryThis: "Half an apple, or a few slices of mango.",
  },
  {
    family: "Bread and pasta",
    foods: "Ordinary wheat bread, pasta and crackers.",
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

// ---------- Step 3: ferment and keep going ----------

// Fermenting lets bacteria break down some of the hard-to-digest carbohydrates before you eat
// the food. So a food that bloats you fresh is often kinder once it has been fermented.
// href is the recipe page, or null when it's something to buy rather than make.
export const FERMENT_SWAPS: { hard: string; easier: string; href: string | null }[] = [
  { hard: "Cabbage", easier: "Sauerkraut", href: "/ferments/sauerkraut" },
  { hard: "Fresh milk", easier: "Milk kefir", href: "/ferments/milk-kefir" },
  { hard: "Ordinary bread", easier: "Real sourdough from a bakery", href: null },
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
    easy: ["Sorghum porridge", "Pumpkin", "Sweet potato", "Pilchards", "Rooibos tea"],
    bringBack: ["Sugar beans", "Cabbage", "Onion", "Amasi (sour milk)"],
  },
  {
    id: "west-africa",
    name: "West Africa",
    easy: ["Rice", "Yam", "Plantain", "Okra soup", "Fish"],
    bringBack: ["Black-eyed beans", "Onion", "Garlic", "Fresh milk"],
  },
  {
    id: "east-africa",
    name: "East Africa",
    easy: ["Matoke (green bananas)", "Rice", "Sweet potato", "Tilapia", "Ginger tea"],
    bringBack: ["Beans", "Green grams (ndengu)", "Onion", "Fresh milk"],
  },
  {
    id: "mediterranean",
    name: "The Mediterranean",
    easy: ["Fish", "Olive oil", "Cooked tomatoes", "Courgette", "Potatoes"],
    bringBack: ["Chickpeas", "Garlic", "Onion", "Fresh figs"],
  },
  {
    id: "northern-europe",
    name: "Northern Europe",
    easy: ["Oat porridge", "Potatoes", "Carrots", "Fish", "Eggs"],
    bringBack: ["Rye bread", "Apples", "Leeks", "Cabbage"],
  },
  {
    id: "south-asia",
    name: "South Asia",
    easy: ["Rice with ghee", "Potatoes", "Spinach", "Carrots", "Ginger tea"],
    bringBack: ["Dal", "Onion", "Garlic", "Wheat roti"],
  },
  {
    id: "east-asia",
    name: "East and Southeast Asia",
    easy: ["Rice porridge (congee)", "Bok choy", "Fish", "Eggs", "Ginger"],
    bringBack: ["Garlic", "Shiitake mushrooms", "Soy milk", "Wheat noodles"],
  },
  {
    id: "americas",
    name: "The Americas",
    easy: ["Rice", "Potatoes", "Squash", "Corn tortillas", "Eggs"],
    bringBack: ["Black beans", "Onion", "Garlic", "Apples"],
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
// "question" is what the diary asks; "label" is the short name used in summaries.
export const JOURNAL_SCALES = [
  { id: "belly", label: "Belly", question: "How did your belly feel?", low: "Sore and bloated", high: "Calm" },
  { id: "energy", label: "Energy", question: "How was your energy?", low: "Flat", high: "Bright" },
  { id: "sleep", label: "Sleep", question: "How did you sleep last night?", low: "Badly", high: "Deeply" },
] as const;

export type ScaleId = (typeof JOURNAL_SCALES)[number]["id"];

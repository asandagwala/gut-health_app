/*
  Ferment recipes.
  Each recipe is plain data, so pages can list and display them without
  any database. To add a recipe, copy one object and change the values.
  Measurements are metric, with cups where they help.
*/

export type Ferment = {
  slug: string; // used in the web address, e.g. /ferments/water-kefir
  name: string;
  kicker: string; // short description under the name
  tone: string; // soft background colour for the recipe card, taken from the colour of the ferment itself
  makes: string;
  time: string;
  level: "Easy" | "Gentle" | "Patient";
  intro: string;
  ingredients: string[];
  equipment: string[];
  steps: string[];
  ready: string; // how you know it worked
  binIt: string; // when to throw it away
  tip?: string;
  // Optional photo for the top of the recipe page. Each photo is used in one place only,
  // so recipes without their own photo simply show their colour.
  photo?: { src: string; alt: string; width: number; height: number };
};

export const FERMENTS: Ferment[] = [
  {
    slug: "water-kefir",
    name: "Water kefir",
    kicker: "Light, fizzy and dairy-free",
    tone: "#f6e6b0", // water kefir: lemon and honey
    makes: "1 litre",
    time: "1 to 3 days",
    level: "Easy",
    intro:
      "Water kefir is a gently fizzy drink made with small crystal-like grains. It tastes like a lighter, less sweet cooldrink, and it's the friendliest first ferment there is.",
    ingredients: [
      "1 litre water (filtered, or boiled and cooled)",
      "60 g (¼ cup) white or light brown sugar",
      "3 to 4 tablespoons water kefir grains",
      "A few raisins or a dried fig (optional, for minerals)",
    ],
    equipment: ["A large glass jar", "A cloth and an elastic band", "A plastic or stainless-steel sieve", "Swing-top bottles for the fizzy stage"],
    steps: [
      "Dissolve the sugar in a little warm water, then top up with cool water. Let it reach room temperature.",
      "Add the grains and the raisins, if using. Cover the jar with a cloth and an elastic band.",
      "Leave it somewhere warm, out of direct sun, for 24 to 48 hours.",
      "Taste it. When it's much less sweet and slightly tangy, strain out the grains. They're ready for your next batch.",
      "For fizz, pour the kefir into bottles with a little fruit or ginger. Seal and leave for 12 to 24 hours, then refrigerate.",
    ],
    ready: "It smells fresh and slightly yeasty, tastes less sweet than when you started, and has a few small bubbles.",
    binIt: "If you see fuzzy mould, or it smells rotten rather than sour, throw out the liquid and the grains.",
    tip: "Don't use honey. It is naturally antibacterial and can weaken the grains.",
  },
  {
    slug: "milk-kefir",
    name: "Milk kefir",
    kicker: "Tangy, creamy and full of live cultures",
    tone: "#f3d5dc", // milk kefir: blended with berries
    makes: "500 ml",
    time: "12 to 24 hours",
    level: "Easy",
    intro:
      "Milk kefir is like a drinking yoghurt with more variety of live cultures. Many people who struggle with lactose find it easier to digest, because the grains use up much of the lactose.",
    ingredients: ["1 to 2 tablespoons milk kefir grains", "500 ml full-cream milk (pasteurised is fine)"],
    equipment: ["A clean glass jar", "A cloth or a loose lid", "A plastic sieve"],
    steps: [
      "Put the grains in the jar and pour over the milk.",
      "Cover loosely and leave at room temperature for 12 to 24 hours.",
      "When it has thickened and smells tangy, give it a gentle stir.",
      "Strain out the grains and put them straight into fresh milk for the next batch.",
      "Keep your kefir in the fridge and drink it within a week.",
    ],
    ready: "It's thick like pouring yoghurt and smells pleasantly sour. A little separated whey just means it's very ready.",
    binIt: "Throw it out if you see pink, orange or fuzzy mould, or if it smells off rather than sour.",
    tip: "Start with half a glass a day and build up as your gut gets used to it.",
  },
  {
    slug: "kombucha",
    name: "Kombucha",
    kicker: "Sweet-sour fermented tea",
    photo: {
      src: "/images/kombucha-jar.jpg",
      alt: "A large glass jar of amber kombucha covered with a cloth tied with string",
      width: 935,
      height: 1500,
    },
    tone: "#f4d2b4", // kombucha: amber tea
    makes: "2 litres",
    time: "7 to 12 days",
    level: "Patient",
    intro:
      "Kombucha is sweet tea fermented by a SCOBY, the rubbery disc of bacteria and yeast that floats on top. It takes a little patience, and it rewards you with a sharp, sparkling drink.",
    ingredients: [
      "1.75 litres water",
      "4 bags of black or green tea",
      "100 g (½ cup) white sugar",
      "1 SCOBY",
      "250 ml (1 cup) kombucha from a previous batch",
    ],
    equipment: ["A 3-litre glass jar (not metal or glazed ceramic)", "A cloth and an elastic band", "Swing-top bottles"],
    steps: [
      "Boil 500 ml of the water, steep the tea for 10 minutes, then remove the bags and stir in the sugar.",
      "Add the rest of the water, which should be cold, and wait until the tea is at room temperature. Heat kills the SCOBY.",
      "Pour the tea into the jar, then add the SCOBY and the starter kombucha.",
      "Cover with a cloth and leave somewhere warm and out of the sun for 7 to 12 days.",
      "From day 7, taste it with a straw. When it's tart with a little sweetness left, it's ready.",
      "Keep the SCOBY and one cup of kombucha for your next batch. Bottle the rest with fruit for 2 to 3 days if you want fizz, then refrigerate.",
    ],
    ready: "A new, smooth, cream-coloured layer forms on top. Brown stringy bits underneath are normal yeast.",
    binIt: "Mould is dry and fuzzy, in blue, green, black or white spots. If you see it, throw out everything, including the SCOBY.",
    tip: "Kombucha contains a little alcohol and caffeine. It isn't suitable for children or during pregnancy.",
  },
  {
    slug: "sauerkraut",
    name: "Sauerkraut",
    kicker: "Two ingredients and a little time",
    photo: {
      src: "/images/ferment-board.jpg",
      alt: "A wooden board with jars of kimchi, sauerkraut, milk kefir and thick yoghurt, with garlic and chilli flakes",
      width: 736,
      height: 1160,
    },
    tone: "#dfe6c8", // sauerkraut: green cabbage
    makes: "1 large jar",
    time: "1 to 4 weeks",
    level: "Gentle",
    intro:
      "Just cabbage and salt. The salt pulls water out of the cabbage to make a brine, and the good bacteria do the rest. A spoonful next to almost any meal is a quiet gut win.",
    ingredients: ["1 kg green cabbage (about one small head)", "20 g salt (about 1 tablespoon plus 1 teaspoon)", "1 teaspoon caraway seeds (optional)"],
    equipment: ["A large bowl", "A clean 1-litre glass jar", "A small weight, like a small jar or a zip bag of water"],
    steps: [
      "Remove the outer leaves and keep one clean leaf aside. Quarter and core the cabbage, then slice it thinly.",
      "Weigh the cabbage. Use 20 g of salt per kilogram, which is 2%. Toss it together in the bowl.",
      "Squeeze and massage the cabbage for 5 to 10 minutes, until it is limp and sitting in its own liquid.",
      "Pack it tightly into the jar, pressing down until the brine rises above the cabbage. Leave a few centimetres of space at the top.",
      "Tuck the saved leaf on top and press it down with the weight so that everything stays under the brine.",
      "Cover loosely and leave at cool room temperature. Press it down each day for the first week, and start tasting from day 7.",
      "When you like the sourness, put a lid on it and refrigerate. It keeps for months.",
    ],
    ready: "It smells pleasantly sour, the cabbage turns pale and soft, and the brine looks slightly cloudy.",
    binIt: "A thin white film on top is harmless and can be scooped off. Throw it out if you see fuzzy coloured mould, or if the cabbage is pink and slimy.",
    tip: "The golden rule is that everything under the brine is safe.",
  },
  {
    slug: "ginger-bug",
    name: "Ginger beer",
    kicker: "A South African summer classic",
    tone: "#f5d79a", // ginger beer: golden ginger
    makes: "1.5 litres",
    time: "1 week",
    level: "Gentle",
    intro:
      "First you make a ginger bug, a bubbly starter of ginger, sugar and water. Then you use it to make a homemade ginger beer that's warming, fizzy and good for digestion.",
    ingredients: [
      "For the bug: fresh unpeeled ginger, sugar and water",
      "For the ginger beer: 100 g fresh ginger, grated",
      "1.5 litres water",
      "150 g sugar",
      "The juice of 1 lemon",
      "125 ml strained ginger bug",
    ],
    equipment: ["A small glass jar", "A saucepan", "Swing-top bottles"],
    steps: [
      "Start the bug. Mix 2 tablespoons of grated ginger, 2 tablespoons of sugar and 250 ml of water in a jar, and cover with a cloth.",
      "Feed it every day for 3 to 7 days with 1 tablespoon of ginger and 1 tablespoon of sugar, until it is bubbly and smells slightly yeasty.",
      "Make the ginger beer. Simmer the grated ginger in the water for 15 minutes, stir in the sugar, and let it cool completely.",
      "Strain, add the lemon juice and the ginger bug, then bottle it.",
      "Leave the bottles at room temperature for 2 to 3 days, opening them once a day to let out extra gas. Then refrigerate.",
    ],
    ready: "The bug fizzes when you stir it, and the bottles feel firm when you squeeze them.",
    binIt: "Throw it out if you see fuzzy mould on the bug, or if it smells unpleasant rather than gingery and yeasty.",
    tip: "Open the bottles over the sink. Ginger beer has a famous sense of humour.",
  },
  {
    slug: "beet-kvass",
    name: "Beet kvass",
    kicker: "Earthy, salty and a beautiful colour",
    tone: "#f2cbd3", // beet kvass: beet pink
    makes: "1 litre",
    time: "3 to 7 days",
    level: "Easy",
    intro:
      "Beet kvass is a savoury tonic from Eastern Europe. It tastes earthy and slightly salty, a bit like the brine from good pickles. Have a small glass before a meal.",
    ingredients: ["2 to 3 medium beetroot, peeled and cut into 2 cm cubes", "1 to 2 teaspoons salt", "1 litre water", "A few slices of fresh ginger (optional)"],
    equipment: ["A 1.5-litre glass jar", "A cloth or a loose lid"],
    steps: [
      "Dissolve the salt in the water.",
      "Put the beetroot and ginger in the jar and pour over the salty water. Leave some space at the top.",
      "Cover loosely and leave at room temperature for 3 to 7 days, stirring once a day.",
      "When it tastes pleasantly sour, strain it and refrigerate.",
    ],
    ready: "It's deep ruby, slightly cloudy and tangy.",
    binIt: "Throw it out if you see fuzzy mould, or if it's thick and slimy.",
    tip: "Cut the beetroot into cubes, don't grate it. Grated beetroot ferments too fast. Also, pink results in the bathroom tomorrow are normal. Please don't panic.",
  },
];

export function getFerment(slug: string): Ferment | undefined {
  return FERMENTS.find((ferment) => ferment.slug === slug);
}

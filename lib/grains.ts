/*
  Ancient grains: grains that have changed very little over thousands of years.

  Why they matter for the gut: they are eaten whole, so they bring plenty of fibre,
  which is what gut bacteria feed on. Each different grain also counts towards
  "thirty plants a week".

  Every line here is plain, general nutrition information. `gluten` is shown on
  each card because people with coeliac disease must avoid it.
*/

export type Grain = {
  name: string;
  also?: string; // another name people may know it by
  text: string;
  gluten: boolean;
};

export const GRAINS: Grain[] = [
  {
    name: "Sorghum",
    also: "mabele",
    text: "A South African staple. Fermented into ting, a tangy porridge, it brings live cultures along with its fibre.",
    gluten: false,
  },
  {
    name: "Millet",
    text: "Small, mild and quick to cook. Use it like rice, or simmer it into a soft breakfast porridge.",
    gluten: false,
  },
  {
    name: "Teff",
    text: "The tiny grain behind Ethiopian injera, a fermented flatbread. It's rich in fibre and iron.",
    gluten: false,
  },
  {
    name: "Buckwheat",
    text: "Despite the name, it isn't wheat at all. It's a seed, and it makes lovely pancakes and porridge.",
    gluten: false,
  },
  {
    name: "Spelt",
    text: "An old cousin of wheat with a nutty taste. It bakes beautifully into sourdough.",
    gluten: true,
  },
  {
    name: "Einkorn",
    text: "One of the very first grains people ever farmed. It's rich and nutty, and good in bread and pasta.",
    gluten: true,
  },
];

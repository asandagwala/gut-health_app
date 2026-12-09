/*
  Daily rituals: small, natural habits that help your gut.
  "when" groups them into a gentle shape for the day.
*/

export type Ritual = {
  title: string;
  when: "Morning" | "Midday" | "Afternoon" | "Evening" | "All week";
  why: string;
  how: string;
};

export const RITUALS: Ritual[] = [
  {
    title: "Water before coffee",
    when: "Morning",
    why: "You wake up a little dehydrated. A glass of water gets your gut moving before the caffeine arrives.",
    how: "Leave a glass by the kettle the night before, so it's the first thing you see.",
  },
  {
    title: "Ten minutes of daylight",
    when: "Morning",
    why: "Morning light sets your body clock, and that clock helps your gut keep a steady rhythm too.",
    how: "Have your tea outside, or take the long way to the car.",
  },
  {
    title: "Three breaths before you eat",
    when: "Midday",
    why: "Slow breathing moves your body into rest-and-digest mode, so it's ready for food.",
    how: "Breathe in for four counts and out for six, three times. Then pick up your fork.",
  },
  {
    title: "Chew like you mean it",
    when: "Midday",
    why: "Your stomach has no teeth. Chewing well takes pressure off the rest of your gut and helps with bloating.",
    how: "Put your fork down between bites. It feels strange for about two days.",
  },
  {
    title: "A walk after meals",
    when: "Afternoon",
    why: "A gentle walk helps food move through and keeps your blood sugar steady.",
    how: "Ten minutes is enough. Walking to make a phone call counts.",
  },
  {
    title: "Swap the third coffee for rooibos",
    when: "Afternoon",
    why: "Rooibos is caffeine-free, so it won't steal tonight's sleep.",
    how: "Keep a tin at work so that the easy choice is the kind one.",
  },
  {
    title: "Close the kitchen early",
    when: "Evening",
    why: "Your gut does some of its tidying-up between meals. An early dinner gives it time before bed.",
    how: "Aim to finish eating two to three hours before you go to sleep.",
  },
  {
    title: "Count thirty plants",
    when: "All week",
    why: "A wider variety of plants feeds a wider variety of gut bacteria.",
    how: "Vegetables, fruit, beans, whole grains, nuts, seeds, herbs and spices all count. A mixed seed jar is a sneaky shortcut.",
  },
  {
    title: "A ferment most days",
    when: "All week",
    why: "Fermented foods bring in live cultures and are linked to a more varied gut microbiome.",
    how: "A spoon of sauerkraut on your lunch, or a small glass of kefir, is enough.",
  },
];

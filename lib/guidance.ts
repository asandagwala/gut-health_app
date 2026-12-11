/*
  The gut guidance "brain" of the app.

  Why rules and not AI here?
  Health suggestions need to be predictable and safe. Every suggestion
  below was written by a person and checked against mainstream nutrition
  advice, so two people with the same answers always get the same plan,
  and nothing is made up on the spot.

  How it works:
  1. The check-in form collects a Profile (age group, sex, symptoms, notes).
  2. buildPlan(profile) looks up each symptom below, merges the foods and
     habits, adds age- and sex-specific notes, and returns a Plan.
  3. The results page shows the Plan.
*/

// ---------- The answers someone can give ----------

export type AgeGroup = "under-25" | "25-39" | "40-54" | "55-plus";
export type Sex = "female" | "male" | "unspecified";

export type SymptomId =
  | "fatigue"
  | "bloating"
  | "constipation"
  | "loose"
  | "cravings"
  | "low-mood"
  | "sleep"
  | "skin"
  | "brain-fog"
  | "stress"
  | "reflux";

// Things that change what is safe to suggest.
export type ContextId = "pregnant" | "immune" | "gut-condition";

// Symptoms that should be checked by a doctor before anything else.
export type RedFlagId =
  | "blood"
  | "weight-loss"
  | "swallowing"
  | "vomiting"
  | "severe-pain"
  | "night"
  | "lasting-change";

export type Profile = {
  ageGroup: AgeGroup | null;
  sex: Sex | null;
  symptoms: SymptomId[];
  context: ContextId[];
  redFlags: RedFlagId[];
};

export const EMPTY_PROFILE: Profile = {
  ageGroup: null,
  sex: null,
  symptoms: [],
  context: [],
  redFlags: [],
};

// ---------- Labels shown in the form ----------

export const AGE_OPTIONS: { id: AgeGroup; label: string }[] = [
  { id: "under-25", label: "Under 25" },
  { id: "25-39", label: "25 to 39" },
  { id: "40-54", label: "40 to 54" },
  { id: "55-plus", label: "55 and over" },
];

export const SEX_OPTIONS: { id: Sex; label: string }[] = [
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
  { id: "unspecified", label: "I'd rather not say" },
];

export const CONTEXT_OPTIONS: { id: ContextId; label: string }[] = [
  { id: "pregnant", label: "I'm pregnant or breastfeeding" },
  { id: "immune", label: "I have a weakened immune system" },
  { id: "gut-condition", label: "I have a diagnosed gut condition, like IBS or coeliac disease" },
];

export const RED_FLAG_OPTIONS: { id: RedFlagId; label: string }[] = [
  { id: "blood", label: "Blood in my stool, or black stools" },
  { id: "weight-loss", label: "Weight loss I can't explain" },
  { id: "swallowing", label: "Trouble swallowing" },
  { id: "vomiting", label: "Vomiting that keeps coming back" },
  { id: "severe-pain", label: "Severe belly pain, or pain that keeps getting worse" },
  { id: "night", label: "Symptoms that wake me up at night" },
  { id: "lasting-change", label: "A change in my bowel habits that has lasted more than three weeks" },
];

// ---------- What we know about each symptom ----------

export type Food = { name: string; why: string };

type SymptomGuide = {
  label: string; // shown on the chip
  headline: string; // one kind sentence for the results page
  foods: Food[];
  habits: string[];
  easeOff?: string[];
  note?: string; // when to get it checked
};

export const SYMPTOMS: Record<SymptomId, SymptomGuide> = {
  fatigue: {
    label: "Tired all the time",
    headline: "Steady energy starts with steady meals, so let's give your body fuel that lasts.",
    foods: [
      { name: "Lentils and beans", why: "They give you iron and fibre. Add a squeeze of lemon, because vitamin C helps your body absorb the iron." },
      { name: "Oats", why: "Their fibre releases energy slowly, so you avoid the mid-morning slump." },
      { name: "Pumpkin seeds", why: "A small handful gives you magnesium, iron and zinc." },
      { name: "Dark leafy greens", why: "Spinach and kale bring folate and iron." },
      { name: "Eggs", why: "They give you protein and vitamin B12, which your body uses to make energy." },
      { name: "Kefir or plain yoghurt", why: "Live cultures for your gut, with protein to keep you full." },
    ],
    habits: [
      "Eat a breakfast with some protein and fibre, like oats with yoghurt and seeds.",
      "Take a ten-minute walk after lunch to avoid the afternoon dip.",
      "Keep a water bottle nearby. Mild dehydration can feel a lot like tiredness.",
      "Have your last coffee before about 2pm so it doesn't steal tonight's sleep.",
    ],
    note: "Tiredness that lasts more than a few weeks is worth a blood test with your doctor. Low iron and thyroid problems are common and easy to check.",
  },
  bloating: {
    label: "Bloating",
    headline: "A calmer belly usually comes from eating a little slower and adding fibre gently.",
    foods: [
      { name: "Fresh ginger", why: "Ginger tea after a meal may help food move through your stomach." },
      { name: "Peppermint tea", why: "Peppermint can relax the muscles of the gut. Skip it if you get heartburn." },
      { name: "Fennel seeds", why: "A traditional after-meal chew in many kitchens, and it helps some people." },
      { name: "Kiwifruit", why: "Kiwi contains a natural enzyme that may help your body digest protein." },
      { name: "Cooked vegetables", why: "Cooked veg is usually gentler than a big raw salad when you feel bloated." },
      { name: "Kefir", why: "A small glass a day is a gentle way to bring in live cultures." },
    ],
    habits: [
      "Eat sitting down, and chew each bite well. Gulped air is a big cause of bloating.",
      "Add fibre slowly, one new food at a time, so your gut can adjust.",
      "Take a slow walk after your biggest meal.",
    ],
    easeOff: [
      "Fizzy drinks and chewing gum, because both add air.",
      "Onion, garlic, beans and wheat are common triggers. Don't cut them out for good: ease off for a week, then bring them back slowly (see Plan).",
    ],
  },
  constipation: {
    label: "Constipation",
    headline: "Fibre, water and movement work best together, so we'll gently build up all three.",
    foods: [
      { name: "Green kiwifruit", why: "Two a day is one of the best-studied natural helps for constipation." },
      { name: "Prunes", why: "They contain fibre and sorbitol, which draw water into the bowel." },
      { name: "Chia seeds or ground flaxseed", why: "Soak them first. They form a soft gel that keeps things moving." },
      { name: "Oats", why: "Gentle soluble fibre that softens stools." },
      { name: "Pears and apples, skin on", why: "The skin holds much of the fibre." },
      { name: "Beans and lentils", why: "They feed your good bacteria and add bulk." },
    ],
    habits: [
      "Drink more water as you add fibre. Fibre without water can make things worse.",
      "Have a warm drink after breakfast. This is when your bowel is naturally most active.",
      "Rest your feet on a low stool on the toilet. It straightens the path and helps.",
      "Move every day. Even a short walk helps your gut move too.",
    ],
  },
  loose: {
    label: "Loose or urgent stools",
    headline: "Let's keep things simple and soothing while your gut settles.",
    foods: [
      { name: "Ripe bananas", why: "Easy to digest, and they replace potassium you may have lost." },
      { name: "Plain rice and oats", why: "Simple starches and soluble fibre help firm things up." },
      { name: "Cooked carrots", why: "Soft, gentle and full of soluble fibre." },
      { name: "Clear soups and broths", why: "They put back fluid and salt." },
      { name: "Plain yoghurt with live cultures", why: "Once you feel a little better, it helps restore your gut bacteria." },
    ],
    habits: [
      "Sip fluids often, little and regularly.",
      "Eat small, simple meals until things calm down.",
    ],
    easeOff: [
      "Coffee, alcohol, and very spicy or fatty food for now.",
      "\"Sugar-free\" sweets and gum. Sweeteners like sorbitol can loosen stools.",
    ],
    note: "See a doctor if it lasts more than a week, or sooner if you have a fever, blood in your stool, or signs of dehydration.",
  },
  cravings: {
    label: "Sugar cravings",
    headline: "Cravings are usually a sign of hunger or tiredness, not a lack of willpower.",
    foods: [
      { name: "Dates with nut butter", why: "Sweet, but the fibre and fat make the energy last. Add a pinch of salt and thank us later." },
      { name: "Berries", why: "Naturally sweet and full of fibre and polyphenols your gut bacteria love." },
      { name: "Plain yoghurt with cinnamon", why: "It tastes like a treat, with protein to keep you full." },
      { name: "A handful of nuts", why: "Healthy fats and protein that settle a snacky afternoon." },
      { name: "A warm cup of cinnamon or rooibos tea", why: "A warm drink often settles a sweet craving, and both are caffeine-free." },
    ],
    habits: [
      "Eat regular meals. Skipping lunch is the fastest route to a 3pm biscuit raid.",
      "Pair carbs with some protein or fat so your blood sugar rises gently.",
      "Protect your sleep. Short nights make sweet cravings much stronger.",
    ],
  },
  "low-mood": {
    label: "Low mood",
    headline: "Your gut and brain are in constant conversation, so feeding one helps the other.",
    foods: [
      { name: "Oily fish", why: "Sardines, pilchards and salmon give you omega-3 fats, which your brain relies on." },
      { name: "Walnuts", why: "A plant source of omega-3 that is easy to snack on." },
      { name: "Fermented foods", why: "In a Stanford study, people who ate more fermented foods had a more varied gut microbiome." },
      { name: "Beans and lentils", why: "Fibre for your gut bacteria, and slow energy for you." },
      { name: "Lots of different plants", why: "More variety on your plate means more variety in your gut." },
    ],
    habits: [
      "Get some daylight within an hour of waking up.",
      "Move outdoors when you can. A walk counts.",
      "Share a meal with someone this week.",
    ],
    note: "If your low mood has lasted more than two weeks, or you ever feel unsafe, please talk to a doctor or someone you trust. In South Africa, the SADAG helpline is free on 0800 567 567. Elsewhere, your doctor can point you to a local helpline.",
  },
  sleep: {
    label: "Poor sleep",
    headline: "Good sleep and a happy gut help each other, so let's make evenings easier on both.",
    foods: [
      { name: "Kiwifruit", why: "In a small study, eating two kiwis before bed helped people fall asleep faster." },
      { name: "Pumpkin seeds and almonds", why: "They are rich in magnesium, which helps your body relax." },
      { name: "Oats", why: "A small bowl in the evening is warm, filling and calming." },
      { name: "Chamomile or rooibos tea", why: "Both are caffeine-free and make a good wind-down ritual." },
    ],
    habits: [
      "Finish dinner two to three hours before bed.",
      "Have your last coffee before about 2pm.",
      "Wake up at the same time each day, even on weekends.",
    ],
  },
  skin: {
    label: "Skin breakouts",
    headline: "Skin often reflects what is going on inside, so let's feed it from the gut out.",
    foods: [
      { name: "Colourful vegetables and berries", why: "Their polyphenols and antioxidants help calm inflammation." },
      { name: "Oily fish, walnuts or flaxseed", why: "Omega-3 fats support calmer skin." },
      { name: "Pumpkin seeds", why: "A good source of zinc, which your skin uses to repair itself." },
      { name: "Fermented foods", why: "They support a more varied gut microbiome." },
    ],
    habits: [
      "Drink water steadily through the day.",
      "Try cutting back on sugary drinks for two weeks and see what changes.",
    ],
    note: "Skin has many causes, including hormones and genetics. A dermatologist can help if breakouts are painful or leave scars.",
  },
  "brain-fog": {
    label: "Brain fog",
    headline: "A clearer head usually starts with water, regular meals and good fats.",
    foods: [
      { name: "Oily fish or walnuts", why: "Omega-3 fats are building blocks for your brain." },
      { name: "Blueberries", why: "They are rich in antioxidants that support healthy ageing." },
      { name: "Eggs", why: "They contain choline, which your brain uses for memory." },
      { name: "Leafy greens", why: "Folate and other B vitamins support focus." },
    ],
    habits: [
      "Drink a glass of water before you reach for more coffee.",
      "Don't skip meals. Your brain runs on a steady supply of fuel.",
      "Take a short walk outside when your focus fades.",
    ],
  },
  stress: {
    label: "Stress",
    headline: "Your gut can feel stress before you do, so let's give it some calm.",
    foods: [
      { name: "Magnesium-rich foods", why: "Pumpkin seeds, almonds and leafy greens help your body relax." },
      { name: "Fermented foods", why: "They support a healthy gut, which is closely linked to how you feel." },
      { name: "Rooibos tea", why: "A caffeine-free red tea from South Africa, now sold in most countries. It's rich in antioxidants." },
      { name: "Whole grains", why: "Oats and brown rice give you calm, steady energy." },
    ],
    habits: [
      "Take three slow breaths before you eat. It helps your body switch into digesting mode.",
      "Eat away from your desk and your phone when you can.",
      "Take a short walk to clear your head and get your gut moving.",
    ],
  },
  reflux: {
    label: "Heartburn or reflux",
    headline: "Smaller meals and earlier dinners can make a real difference to heartburn.",
    foods: [
      { name: "Oats", why: "Filling, gentle and unlikely to trigger heartburn." },
      { name: "Fresh ginger", why: "A gentle ginger tea soothes many people." },
      { name: "Bananas and melon", why: "Low-acid fruits that are kind to a sensitive stomach." },
      { name: "Lean protein and cooked vegetables", why: "These are easier to digest than rich, fatty meals." },
    ],
    habits: [
      "Eat smaller meals, more often.",
      "Wait about three hours after eating before you lie down.",
      "Raise the head of your bed slightly if heartburn wakes you up.",
    ],
    easeOff: [
      "Large late dinners, alcohol and coffee.",
      "Very spicy, fatty or fried food, chocolate and mint.",
    ],
    note: "If you have heartburn most days, or for more than three weeks, please see a doctor.",
  },
};

// A short, plain description under each symptom in the check-in, so people know what we mean.
const SYMPTOM_HINTS: Record<SymptomId, string> = {
  fatigue: "Tired even after a full night's sleep.",
  bloating: "Your belly feels full, tight or puffy.",
  constipation: "Going less often, or with effort.",
  loose: "Rushing to the loo more than usual.",
  cravings: "Reaching for sweet things a lot.",
  "low-mood": "Feeling flat or down lately.",
  sleep: "Trouble falling asleep or staying asleep.",
  skin: "Spots or flare-ups that come and go.",
  "brain-fog": "Finding it hard to focus.",
  stress: "Feeling stretched or on edge.",
  reflux: "A burning feeling after meals.",
};

export const SYMPTOM_OPTIONS = (Object.keys(SYMPTOMS) as SymptomId[]).map((id) => ({
  id,
  label: SYMPTOMS[id].label,
  hint: SYMPTOM_HINTS[id],
}));

// ---------- Extra notes by age and sex ----------

const AGE_NOTES: Record<AgeGroup, string> = {
  "under-25":
    "The habits you build now tend to stick. Regular meals and plenty of different plants will pay you back for years.",
  "25-39":
    "These are busy years. Batch-cooking a pot of beans or lentils, or making overnight oats, makes the good choice the easy one.",
  "40-54":
    "Your body changes in your forties. Aim for some protein at every meal, and fermented dairy like kefir and yoghurt helps with calcium too.",
  "55-plus":
    "As we age, we absorb less vitamin B12 and feel less thirsty. Drink regularly, eat protein at every meal, and ask your doctor about bowel screening.",
};

const SEX_NOTES: Partial<Record<Sex, string>> = {
  female:
    "Hormones affect your gut, so bloating or changes in your bowel habits around your period are common. If you have periods, you need more iron, so pair iron-rich foods with vitamin C.",
  male: "Men often eat fewer vegetables than they need. Try to include a plant food in every meal.",
};

// The basics that help almost everyone, whatever their answers.
export const FOUNDATIONS: Food[] = [
  { name: "Thirty plants a week", why: "People who eat 30 or more different plant foods a week tend to have more varied gut bacteria. Herbs, spices, nuts and seeds all count." },
  { name: "A ferment most days", why: "A spoon of sauerkraut or a small glass of kefir is enough." },
  { name: "Fibre, built up slowly", why: "Aim for about 30 grams a day, and add it gradually so your gut can keep up." },
];

// ---------- Safety notes ----------

const CONTEXT_NOTES: Record<ContextId, string> = {
  pregnant:
    "While you're pregnant or breastfeeding, choose pasteurised dairy, and check with your doctor or midwife before trying homemade ferments. Kombucha contains a little alcohol and caffeine, so it's best to skip it for now.",
  immune:
    "Homemade ferments carry a small risk of unwanted bacteria. With a weakened immune system, please check with your doctor before you try them.",
  "gut-condition":
    "If you have IBS, foods like onion, garlic, beans and wheat can be triggers. A dietitian can guide you through a low-FODMAP plan. If you have coeliac disease or IBD, follow your care team's advice first.",
};

// ---------- Putting a plan together ----------

export type Plan = {
  hasRedFlags: boolean;
  headlines: string[];
  foods: Food[];
  habits: string[];
  easeOff: string[];
  notes: string[]; // age, sex and "see a doctor if" notes
  cautions: string[]; // pregnancy, immunity, gut conditions
  fermentSlugs: string[];
  avoidFerments: boolean;
};

// Adds an item only if we don't already have one with the same key.
// This stops the same food showing up twice when two symptoms share it.
function addUnique<T>(list: T[], item: T, key: (x: T) => string) {
  const exists = list.some((existing) => key(existing) === key(item));
  if (!exists) list.push(item);
}

export function buildPlan(profile: Profile): Plan {
  const foods: Food[] = [];
  const habits: string[] = [];
  const easeOff: string[] = [];
  const notes: string[] = [];
  const headlines: string[] = [];

  // 1. Go through each symptom they picked.
  for (const id of profile.symptoms) {
    const guide = SYMPTOMS[id];
    if (!guide) continue; // ignore anything unexpected
    headlines.push(guide.headline);
    for (const food of guide.foods) addUnique(foods, food, (f) => f.name);
    for (const habit of guide.habits) addUnique(habits, habit, (h) => h);
    for (const item of guide.easeOff ?? []) addUnique(easeOff, item, (e) => e);
    if (guide.note) notes.push(guide.note);
  }

  // 2. No symptoms picked? Give them the foundations so the page is still useful.
  if (profile.symptoms.length === 0) {
    headlines.push("You're feeling fine, which is the perfect time to build good habits.");
  }

  // 3. Age and sex notes.
  if (profile.ageGroup) notes.unshift(AGE_NOTES[profile.ageGroup]);
  const sexNote = profile.sex ? SEX_NOTES[profile.sex] : undefined;
  if (sexNote) notes.unshift(sexNote);

  // 4. Safety notes, and whether to suggest homemade ferments at all.
  const cautions = profile.context.map((id) => CONTEXT_NOTES[id]);
  const avoidFerments = profile.context.includes("pregnant") || profile.context.includes("immune");

  // 5. Pick ferments that suit what they're feeling.
  const fermentSlugs: string[] = [];
  const wants = new Set(profile.symptoms);
  if (wants.has("bloating") || wants.has("reflux")) fermentSlugs.push("ginger-bug");
  if (wants.has("constipation") || wants.has("skin")) fermentSlugs.push("sauerkraut");
  if (wants.has("fatigue") || wants.has("sleep") || wants.has("brain-fog")) fermentSlugs.push("milk-kefir");
  if (wants.has("cravings")) fermentSlugs.push("water-kefir");
  fermentSlugs.push("water-kefir", "milk-kefir"); // easy starters for everyone
  const uniqueFerments = Array.from(new Set(fermentSlugs)).slice(0, 3);

  return {
    hasRedFlags: profile.redFlags.length > 0,
    headlines: headlines.slice(0, 2),
    foods: foods.slice(0, 8),
    habits: habits.slice(0, 6),
    easeOff,
    notes,
    cautions,
    fermentSlugs: uniqueFerments,
    avoidFerments,
  };
}

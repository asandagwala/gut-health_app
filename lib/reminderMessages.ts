/*
  Reminder messages.
  This file is shared by the website (for the in-app "note for today")
  and by Convex (for push notifications sent to phones).

  tone:  "kind" messages encourage, "funny" messages make people smile.
  slot:  which time of day it suits. "any" fits all times.
*/

export type Tone = "kind" | "funny";
export type Slot = "morning" | "midday" | "afternoon" | "evening";
export type ToneChoice = Tone | "both";

export type ReminderMessage = {
  text: string;
  tone: Tone;
  slot: Slot | "any";
};

// The local hour (24-hour clock) at which each slot is sent.
export const SLOT_HOURS: Record<Slot, number> = {
  morning: 8,
  midday: 12,
  afternoon: 15,
  evening: 19,
};

export const SLOT_LABELS: Record<Slot, string> = {
  morning: "Morning, 8:00",
  midday: "Midday, 12:00",
  afternoon: "Afternoon, 15:00",
  evening: "Evening, 19:00",
};

export const REMINDERS: ReminderMessage[] = [
  // Kind
  { tone: "kind", slot: "morning", text: "Good morning. Start with a glass of water before the coffee. Your body will quietly thank you all day." },
  { tone: "kind", slot: "morning", text: "Step outside for a few minutes of daylight if you can. It helps you sleep better tonight." },
  { tone: "kind", slot: "any", text: "You don't have to be perfect today. One good meal is a good start." },
  { tone: "kind", slot: "midday", text: "Take three slow breaths before lunch. It helps your body switch into digesting mode." },
  { tone: "kind", slot: "midday", text: "Add one plant you haven't eaten this week. A herb counts." },
  { tone: "kind", slot: "any", text: "You're doing better than you think you are." },
  { tone: "kind", slot: "afternoon", text: "A short walk now will help your digestion and your mood." },
  { tone: "kind", slot: "afternoon", text: "Feed your gut a little colour today, like berries, beetroot or a handful of greens." },
  { tone: "kind", slot: "evening", text: "An early dinner tonight means a calmer belly at bedtime." },
  { tone: "kind", slot: "evening", text: "Wind down gently. Rest is productive too." },
  { tone: "kind", slot: "any", text: "Small habits, repeated, do the heavy lifting. Today counts." },
  { tone: "kind", slot: "any", text: "Be as gentle with yourself as you would be with a friend." },

  // Funny
  { tone: "funny", slot: "any", text: "Your gut bacteria have asked for a vegetable. Any vegetable. They're not fussy." },
  { tone: "funny", slot: "midday", text: "Reminder: your stomach has no teeth. Chew like you mean it." },
  { tone: "funny", slot: "morning", text: "Hydration check. Coffee is a lovely friend, but it isn't water." },
  { tone: "funny", slot: "any", text: "Your kombucha called. It wants to know if you've forgotten about it." },
  { tone: "funny", slot: "any", text: "There are more bacteria in your gut than people on Earth. Feed the crowd well." },
  { tone: "funny", slot: "midday", text: "Eating lunch at your desk again? Your gut would like a change of scenery." },
  { tone: "funny", slot: "afternoon", text: "If your water bottle could talk, it would ask why you've been ignoring it." },
  { tone: "funny", slot: "afternoon", text: "3pm sugar craving? Try two dates with a spoon of peanut butter. You can thank us later." },
  { tone: "funny", slot: "evening", text: "Midnight snack plans? Your gut has clocked out for the day. Let it rest." },
  { tone: "funny", slot: "any", text: "Your plant count for the week is looking a little shy. A handful of seeds would help." },
  { tone: "funny", slot: "evening", text: "Your gut says thank you for the vegetables. It also says please drink more water." },
  { tone: "funny", slot: "morning", text: "Your gut is awake and would like breakfast. Something with fibre, if it's not too much to ask." },
];

// Returns the messages that fit a time of day and a tone preference.
export function messagesFor(slot: Slot | "any", tone: ToneChoice): ReminderMessage[] {
  return REMINDERS.filter((message) => {
    const toneMatches = tone === "both" || message.tone === tone;
    const slotMatches = slot === "any" || message.slot === "any" || message.slot === slot;
    return toneMatches && slotMatches;
  });
}

// Picks a message based on a number (like the day of the year),
// so the same day always shows the same "note for today".
export function pickMessage(list: ReminderMessage[], seed: number): ReminderMessage {
  const index = Math.abs(seed) % list.length;
  return list[index];
}

/*
  Saving things on the person's own device.

  Privacy choice: health answers (symptoms, pregnancy, etc.) are stored
  ONLY in this browser, using localStorage. They are never sent to our
  server. That way there's no health database to leak.

  localStorage can fail (private browsing, full storage), so every read
  and write is wrapped in try/catch and the app keeps working without it.
*/
import { EMPTY_PROFILE, type Profile } from "./guidance";

const PROFILE_KEY = "belly.profile.v1";
const DEVICE_KEY = "belly.device.v1";

export function loadProfile(): Profile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Profile>;
    // Merge with the empty profile so a missing field can't break the page.
    return { ...EMPTY_PROFILE, ...parsed };
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile): void {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Storage is unavailable. The plan still shows, it just won't be remembered.
  }
}

export function clearProfile(): void {
  try {
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // Nothing to do.
  }
}

// ---------- The ritual someone chose to try this week ----------

const RITUAL_KEY = "belly.ritual.v1";

export type ChosenRitual = { title: string; startedOn: string }; // startedOn is "YYYY-MM-DD"

export function loadRitual(): ChosenRitual | null {
  try {
    const raw = window.localStorage.getItem(RITUAL_KEY);
    return raw ? (JSON.parse(raw) as ChosenRitual) : null;
  } catch {
    return null;
  }
}

export function saveRitual(ritual: ChosenRitual | null): void {
  try {
    if (ritual) window.localStorage.setItem(RITUAL_KEY, JSON.stringify(ritual));
    else window.localStorage.removeItem(RITUAL_KEY);
  } catch {
    // Storage unavailable: the choice just won't be remembered.
  }
}

// ---------- The gut diary ----------
// How someone felt on the days they wrote in their diary. Like the check-in, this stays on their device.
// There's no end date: people can keep writing for as long as they find it useful.

const DIARY_KEY = "belly.diary.v1";

// "ate" is a short free-text list of what they ate, so they can spot links between food and feelings.
export type DiaryEntry = { belly: number; energy: number; sleep: number; ate: string; note: string };
export type Diary = { startedOn: string; entries: Record<string, DiaryEntry> }; // entries are keyed by date, "YYYY-MM-DD"

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Makes sure a score is a whole number from 1 to 5, whatever was stored.
function cleanScore(value: unknown): number {
  const number = Math.round(Number(value));
  if (number >= 1 && number <= 5) return number;
  return 3;
}

export function loadDiary(): Diary | null {
  try {
    const raw = window.localStorage.getItem(DIARY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Diary>;
    // Stored data can be old or edited by hand, so we check its shape before trusting it.
    if (typeof parsed.startedOn !== "string" || !DATE_PATTERN.test(parsed.startedOn)) return null;
    const entries: Record<string, DiaryEntry> = {};
    for (const [date, entry] of Object.entries(parsed.entries ?? {})) {
      if (!DATE_PATTERN.test(date) || !entry) continue;
      entries[date] = {
        belly: cleanScore(entry.belly),
        energy: cleanScore(entry.energy),
        sleep: cleanScore(entry.sleep),
        ate: String(entry.ate ?? "").slice(0, 200), // older entries have no "ate", so it becomes ""
        note: String(entry.note ?? "").slice(0, 140),
      };
    }
    return { startedOn: parsed.startedOn, entries };
  } catch {
    return null;
  }
}

export function saveDiary(diary: Diary | null): void {
  try {
    if (diary) window.localStorage.setItem(DIARY_KEY, JSON.stringify(diary));
    else window.localStorage.removeItem(DIARY_KEY);
  } catch {
    // Storage unavailable: the diary just won't be remembered.
  }
}

// ---------- Plan progress ----------
// Which step of the plan someone is on, and how each food family went when they brought it back.

const PLAN_KEY = "belly.plan.v1";

export type PlanStep = 1 | 2 | 3; // 1 calm your gut, 2 bring foods back, 3 ferment and keep going
export type FamilyResult = "fine" | "bothered";
export type PlanProgress = {
  step: PlanStep;
  startedOn: string; // the day they started step 1, "YYYY-MM-DD"
  families: Record<string, { result: FamilyResult; triedOn: string }>; // keyed by family name
};

export function loadPlan(): PlanProgress | null {
  try {
    const raw = window.localStorage.getItem(PLAN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlanProgress>;
    // Check the shape before trusting it, like the diary.
    const step = parsed.step === 2 || parsed.step === 3 ? parsed.step : 1;
    if (typeof parsed.startedOn !== "string" || !DATE_PATTERN.test(parsed.startedOn)) return null;
    const families: PlanProgress["families"] = {};
    for (const [name, value] of Object.entries(parsed.families ?? {})) {
      if (!value || (value.result !== "fine" && value.result !== "bothered")) continue;
      if (typeof value.triedOn !== "string" || !DATE_PATTERN.test(value.triedOn)) continue;
      families[name.slice(0, 60)] = { result: value.result, triedOn: value.triedOn };
    }
    return { step, startedOn: parsed.startedOn, families };
  } catch {
    return null;
  }
}

export function savePlan(plan: PlanProgress | null): void {
  try {
    if (plan) window.localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
    else window.localStorage.removeItem(PLAN_KEY);
  } catch {
    // Storage unavailable: progress just won't be remembered.
  }
}

// ---------- Settings ----------

const SETTINGS_KEY = "belly.settings.v1";

export type Settings = { region: string | null }; // a region id from lib/rebuild.ts, or null if not chosen

export function loadSettings(): Settings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Settings>) : {};
    const region = typeof parsed.region === "string" ? parsed.region.slice(0, 40) : null;
    return { region };
  } catch {
    return { region: null };
  }
}

export function saveSettings(settings: Settings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable.
  }
}

// ---------- Clear everything ----------

// Removes everything this app has saved on this device (used by "Clear all my data" in More).
// The device ID stays, because it only protects the daily photo limit and holds no personal data.
export function clearAllData(): void {
  for (const key of [PROFILE_KEY, RITUAL_KEY, DIARY_KEY, PLAN_KEY, SETTINGS_KEY]) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nothing to do.
    }
  }
}

// A random ID for this browser. It isn't linked to a name or email.
// The server uses it only to stop one device from using up the photo-scan limit.
export function getDeviceId(): string {
  try {
    const existing = window.localStorage.getItem(DEVICE_KEY);
    if (existing) return existing;
    const fresh = crypto.randomUUID();
    window.localStorage.setItem(DEVICE_KEY, fresh);
    return fresh;
  } catch {
    return crypto.randomUUID();
  }
}

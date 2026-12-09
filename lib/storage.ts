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

// Values that come from environment variables (see .env.example).
// NEXT_PUBLIC_ means the value is safe to show in the browser.

export const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";
export const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

// The photo scan and push reminders need the Convex backend.
// When it isn't set up yet, those pages show a friendly note instead of crashing.
export const backendReady = CONVEX_URL.length > 0;

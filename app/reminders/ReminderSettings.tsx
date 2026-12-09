"use client";
/*
  Lets someone turn phone reminders on or off and choose when and how.

  Steps when they tap "Turn on reminders":
  1. Ask the browser for permission to show notifications.
  2. Ask the browser for a push subscription (an address for this phone).
  3. Save it, with their choices, in Convex (convex/push.ts).
*/
import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { api } from "@/convex/_generated/api";
import { Chip } from "@/components/Chip";
import { VAPID_PUBLIC_KEY } from "@/lib/config";
import { SLOT_LABELS, type Slot, type ToneChoice } from "@/lib/reminderMessages";

const SETTINGS_KEY = "belly.reminders.v1";
const SLOTS = Object.keys(SLOT_LABELS) as Slot[];
const TONES: { id: ToneChoice; label: string }[] = [
  { id: "both", label: "A bit of both" },
  { id: "kind", label: "Kind and encouraging" },
  { id: "funny", label: "Make me laugh" },
];

// What the browser can do here. iPhones only allow push once the app is on the home screen.
type Support = "checking" | "supported" | "ios-needs-install" | "unsupported";

// Push keys are shared as text, but the browser wants raw bytes. This converts them.
function keyToBytes(base64Url: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64Url.length % 4)) % 4);
  const base64 = (base64Url + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

export function ReminderSettings() {
  const subscribe = useMutation(api.push.subscribe);
  const unsubscribe = useMutation(api.push.unsubscribe);

  const [support, setSupport] = useState<Support>("checking");
  const [active, setActive] = useState(false);
  const [slots, setSlots] = useState<Slot[]>(["morning", "afternoon"]);
  const [tone, setTone] = useState<ToneChoice>("both");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  // On load: check what this browser supports and whether reminders are already on.
  useEffect(() => {
    async function check() {
      const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const isInstalled = window.matchMedia("(display-mode: standalone)").matches;
      const canPush = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

      if (!canPush) {
        setSupport(isIos && !isInstalled ? "ios-needs-install" : "unsupported");
        return;
      }
      setSupport("supported");

      try {
        const saved = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? "null");
        if (saved?.slots) setSlots(saved.slots);
        if (saved?.tone) setTone(saved.tone);
      } catch {
        // No saved settings. The defaults are fine.
      }

      const registration = await navigator.serviceWorker.ready;
      const existing = await registration.pushManager.getSubscription();
      setActive(Boolean(existing));
    }
    check();
  }, []);

  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setMessage("Notifications are blocked. You can allow them for this site in your phone or browser settings.");
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription =
        (await registration.pushManager.getSubscription()) ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true, // browsers require that every push shows a notification
          applicationServerKey: keyToBytes(VAPID_PUBLIC_KEY),
        }));

      const json = subscription.toJSON();
      await subscribe({
        endpoint: subscription.endpoint,
        p256dh: json.keys?.p256dh ?? "",
        auth: json.keys?.auth ?? "",
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        slots,
        tone,
      });

      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ slots, tone }));
      } catch {
        // Not being able to remember settings locally isn't a problem.
      }
      setActive(true);
      setMessage("Lovely. Your reminders are on.");
    } catch (err) {
      setMessage(
        err instanceof ConvexError && typeof err.data === "string"
          ? err.data
          : "We couldn't turn reminders on. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function turnOff() {
    setBusy(true);
    setMessage("");
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await unsubscribe({ endpoint: subscription.endpoint, auth: subscription.toJSON().keys?.auth ?? "" });
        await subscription.unsubscribe();
      }
      setActive(false);
      setMessage("Reminders are off. We'll miss you a little.");
    } catch {
      setMessage("We couldn't turn reminders off. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (support === "checking") return <p className="text-cocoa-soft">Checking your device...</p>;

  if (support === "ios-needs-install") {
    return (
      <div className="rounded-[1.5rem] bg-oat p-6 md:p-8">
        <h2 className="display text-[1.6rem]">First, add belly. to your home screen</h2>
        <p className="mt-2 text-cocoa-soft">iPhones only allow reminders from apps on the home screen. It takes ten seconds:</p>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5 marker:text-clay">
          <li>Tap the Share button at the bottom of Safari.</li>
          <li>Choose &ldquo;Add to Home Screen&rdquo;.</li>
          <li>Open belly. from your home screen and come back to this page.</li>
        </ol>
      </div>
    );
  }

  if (support === "unsupported") {
    return (
      <p className="rounded-[1.5rem] bg-oat p-6 text-cocoa-soft">
        This browser can&apos;t show reminders. Try Chrome, Edge, Firefox or Safari on a recent device.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="display text-[1.4rem]">When should we nudge you?</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {SLOTS.map((slot) => (
            <Chip
              key={slot}
              type="checkbox"
              name="slots"
              label={SLOT_LABELS[slot]}
              checked={slots.includes(slot)}
              onChange={() =>
                setSlots(slots.includes(slot) ? slots.filter((s) => s !== slot) : [...slots, slot])
              }
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="display text-[1.4rem]">What style do you like?</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {TONES.map((option) => (
            <Chip
              key={option.id}
              type="radio"
              name="tone"
              label={option.label}
              checked={tone === option.id}
              onChange={() => setTone(option.id)}
            />
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={save}
          disabled={busy || slots.length === 0}
          className="rounded-full bg-clay-deep px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition hover:bg-cocoa disabled:opacity-40"
        >
          {active ? "Save my choices" : "Turn on reminders"}
        </button>
        {active && (
          <button
            type="button"
            onClick={turnOff}
            disabled={busy}
            className="text-[0.78rem] uppercase tracking-[0.16em] text-cocoa-soft underline-offset-4 hover:underline"
          >
            Turn off
          </button>
        )}
      </div>
      <p aria-live="polite" className="text-cocoa-soft">
        {message}
      </p>
    </div>
  );
}

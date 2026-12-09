"use node";
/*
  Sends the reminders. The cron job in crons.ts runs this once an hour.

  "use node" at the top tells Convex to run this file in Node.js, because
  the web-push library needs Node features to encrypt the messages.

  For each phone, we work out its local time. If it's the hour of a slot
  they picked (e.g. 8am for "morning") and we haven't already sent that
  slot today, we send a message in the tone they chose.
*/
// web-push v4 has no "default" export, so we import all its named functions as one object.
import * as webpush from "web-push";
import { internalAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { SLOT_HOURS, messagesFor, pickMessage, type Slot, type ToneChoice } from "../lib/reminderMessages";

// Returns the local date ("2026-12-09") and hour (0-23) in a time zone.
function localNow(timeZone: string): { date: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

export const sendDue = internalAction({
  args: {},
  handler: async (ctx) => {
    const publicKey = process.env.VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT;
    if (!publicKey || !privateKey || !subject) {
      console.log("Push keys aren't set in Convex yet, so no reminders were sent.");
      return;
    }
    webpush.setVapidDetails(subject, publicKey, privateKey);

    const subscriptions = await ctx.runQuery(internal.push.listAll, {});

    for (const sub of subscriptions) {
      const { date, hour } = localNow(sub.timeZone);

      // Which of their chosen slots is due right now, if any?
      const dueSlot = (sub.slots as Slot[]).find((slot) => SLOT_HOURS[slot] === hour);
      if (!dueSlot) continue;

      const key = `${date}-${dueSlot}`;
      if (sub.lastSent === key) continue; // already sent this one today

      // Pick a message. Mixing the date in gives each phone a different note each day.
      const options = messagesFor(dueSlot, sub.tone as ToneChoice);
      const seed = Number(date.replaceAll("-", "")) + sub._creationTime;
      const message = pickMessage(options, Math.floor(seed));

      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          JSON.stringify({ title: "belly.", body: message.text, url: "/" }),
          { TTL: 60 * 60 }, // if the phone is offline for over an hour, skip this one
        );
        await ctx.runMutation(internal.push.markSent, { id: sub._id, key });
      } catch (error) {
        const status = (error as { statusCode?: number }).statusCode;
        // 404 and 410 mean the phone unsubscribed or the app was removed. Tidy up.
        if (status === 404 || status === 410) {
          await ctx.runMutation(internal.push.remove, { id: sub._id });
        } else {
          console.error("Push failed", status);
        }
      }
    }
  },
});

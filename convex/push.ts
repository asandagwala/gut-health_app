/*
  Saving and removing phones that want reminders.

  How push notifications work, in short:
  1. The browser asks the person for permission.
  2. If they say yes, the browser gives us a "subscription": an address
     at Apple's or Google's push service, plus keys.
  3. We store it here. Every hour, pushSender.ts checks who is due a
     reminder and sends it to that address.

  Security: the subscription's endpoint is long and secret, like a
  password for that one phone. To change or delete a subscription you
  must send the endpoint AND its auth key, so nobody can switch off
  someone else's reminders.
*/
import { ConvexError, v } from "convex/values";
import { internalMutation, internalQuery, mutation } from "./_generated/server";
import { SLOT_HOURS } from "../lib/reminderMessages";

const VALID_SLOTS = Object.keys(SLOT_HOURS);
const VALID_TONES = ["kind", "funny", "both"];

// Checks everything the browser sends us, because anyone can call a public function.
function validate(args: { endpoint: string; p256dh: string; auth: string; timeZone: string; slots: string[]; tone: string }) {
  if (!args.endpoint.startsWith("https://") || args.endpoint.length > 1000) {
    throw new ConvexError("That reminder address doesn't look right.");
  }
  if (args.p256dh.length > 200 || args.auth.length > 100 || !args.p256dh || !args.auth) {
    throw new ConvexError("That reminder key doesn't look right.");
  }
  try {
    // Throws if the time zone name isn't real.
    new Intl.DateTimeFormat("en", { timeZone: args.timeZone });
  } catch {
    throw new ConvexError("We didn't recognise your time zone.");
  }
  if (args.slots.length === 0 || args.slots.some((slot) => !VALID_SLOTS.includes(slot))) {
    throw new ConvexError("Please pick at least one time of day.");
  }
  if (!VALID_TONES.includes(args.tone)) {
    throw new ConvexError("Please pick a reminder style.");
  }
}

const subscriptionArgs = {
  endpoint: v.string(),
  p256dh: v.string(),
  auth: v.string(),
  timeZone: v.string(),
  slots: v.array(v.string()),
  tone: v.string(),
};

// Saves a new phone, or updates its choices if we already have it.
export const subscribe = mutation({
  args: subscriptionArgs,
  handler: async (ctx, args) => {
    validate(args);
    const slots = Array.from(new Set(args.slots)); // remove duplicates
    const existing = await ctx.db
      .query("pushSubscriptions")
      .withIndex("by_endpoint", (q) => q.eq("endpoint", args.endpoint))
      .unique();

    if (existing) {
      if (existing.auth !== args.auth) throw new ConvexError("We couldn't update those reminders.");
      await ctx.db.patch(existing._id, { timeZone: args.timeZone, slots, tone: args.tone, p256dh: args.p256dh });
      return;
    }
    await ctx.db.insert("pushSubscriptions", { ...args, slots });
  },
});

// Turns reminders off for one phone.
export const unsubscribe = mutation({
  args: { endpoint: v.string(), auth: v.string() },
  handler: async (ctx, { endpoint, auth }) => {
    const existing = await ctx.db
      .query("pushSubscriptions")
      .withIndex("by_endpoint", (q) => q.eq("endpoint", endpoint))
      .unique();
    if (existing && existing.auth === auth) await ctx.db.delete(existing._id);
  },
});

// ---- Only used by our own server code (pushSender.ts) ----

export const listAll = internalQuery({
  args: {},
  handler: async (ctx) => {
    // Fine for thousands of subscribers. Past that, we'd page through them.
    return await ctx.db.query("pushSubscriptions").collect();
  },
});

export const markSent = internalMutation({
  args: { id: v.id("pushSubscriptions"), key: v.string() },
  handler: async (ctx, { id, key }) => {
    const existing = await ctx.db.get(id);
    if (existing) await ctx.db.patch(id, { lastSent: key });
  },
});

export const remove = internalMutation({
  args: { id: v.id("pushSubscriptions") },
  handler: async (ctx, { id }) => {
    const existing = await ctx.db.get(id);
    if (existing) await ctx.db.delete(id);
  },
});

/*
  The database tables.
  Notice what is NOT here: no names, no emails, no symptoms, no photos.
  We only keep what the server truly needs.
*/
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Counts photo scans per device per day, so one person (or a bot)
  // can't run up a big Gemini bill.
  scanUsage: defineTable({
    deviceId: v.string(), // random ID from the browser, not linked to a person
    day: v.string(), // e.g. "2026-12-09"
    count: v.number(),
  })
    .index("by_device_day", ["deviceId", "day"])
    .index("by_day", ["day"]),

  // Phones that asked for reminders.
  pushSubscriptions: defineTable({
    endpoint: v.string(), // the address the phone's push service gave us
    p256dh: v.string(), // encryption keys, so only that phone can read the message
    auth: v.string(),
    timeZone: v.string(), // e.g. "Africa/Johannesburg", so 8am means their 8am
    slots: v.array(v.string()), // which times of day they want
    tone: v.string(), // "kind", "funny" or "both"
    lastSent: v.optional(v.string()), // e.g. "2026-12-09-morning", stops double sends
  }).index("by_endpoint", ["endpoint"]),
});

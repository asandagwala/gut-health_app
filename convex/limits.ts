/*
  Rate limits for the photo scan.
  "internalMutation" means only our own server code can call this, not the browser.
*/
import { ConvexError, v } from "convex/values";
import { internalMutation } from "./_generated/server";

export const SCANS_PER_DEVICE_PER_DAY = 10;
export const SCANS_PER_DAY_TOTAL = 500; // a safety net for the whole app

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

// Records one scan, or refuses if a limit has been reached.
export const consumeScan = internalMutation({
  args: { deviceId: v.string() },
  handler: async (ctx, { deviceId }) => {
    const day = todayUtc();

    // 1. The whole app's daily total.
    const allToday = await ctx.db
      .query("scanUsage")
      .withIndex("by_day", (q) => q.eq("day", day))
      .collect();
    const total = allToday.reduce((sum, row) => sum + row.count, 0);
    if (total >= SCANS_PER_DAY_TOTAL) {
      throw new ConvexError("We're very popular today. Please try your kitchen scan again tomorrow.");
    }

    // 2. This device's daily total.
    const mine = await ctx.db
      .query("scanUsage")
      .withIndex("by_device_day", (q) => q.eq("deviceId", deviceId).eq("day", day))
      .unique();
    if (mine && mine.count >= SCANS_PER_DEVICE_PER_DAY) {
      throw new ConvexError(`You've used all ${SCANS_PER_DEVICE_PER_DAY} kitchen scans for today. Come back tomorrow.`);
    }

    if (mine) {
      await ctx.db.patch(mine._id, { count: mine.count + 1 });
    } else {
      await ctx.db.insert("scanUsage", { deviceId, day, count: 1 });
    }
  },
});

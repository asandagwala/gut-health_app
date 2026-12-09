/*
  Scheduled jobs. Convex runs these for us, like an alarm clock.
  Every hour, on the hour, we check who is due a reminder.
*/
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// "0 * * * *" is cron language for "at minute 0 of every hour".
crons.cron("send due reminders", "0 * * * *", internal.pushSender.sendDue, {});

export default crons;

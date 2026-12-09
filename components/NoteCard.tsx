"use client";
/*
  "A note for today": a frosted card that looks like a phone notification
  resting on a photo, inspired by the mood board.
  It picks one reminder per day, so it changes daily but stays put if you
  refresh the page.
*/
import { useState } from "react";
import { Icon } from "./Icon";
import { REMINDERS, pickMessage } from "@/lib/reminderMessages";

// Day number since 1970, so the note changes once a day.
function todaySeed() {
  return Math.floor(Date.now() / 86_400_000);
}

export function NoteCard({ className = "" }: { className?: string }) {
  // useState with a function runs once, so the note doesn't change while you're on the page.
  const [message] = useState(() => pickMessage(REMINDERS, todaySeed()));
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <div className={`glass rounded-[1.4rem] px-5 py-4 text-center text-sm text-cocoa-soft ${className}`} role="status">
        Lovely. See you tomorrow with a new one.
      </div>
    );
  }

  return (
    <figure className={`glass overflow-hidden rounded-[1.4rem] ${className}`}>
      <div className="flex items-center justify-between px-5 pt-4">
        <p className="display text-[1.05rem] text-cocoa">
          A note for <span className="font-[family-name:var(--font-script)] text-[1.5rem] text-clay-deep">today</span>
        </p>
        <Icon name="bell" className="h-[1.1rem] w-[1.1rem] text-cocoa-soft" />
      </div>
      <blockquote className="px-5 pb-4 pt-2 text-[1.02rem] leading-relaxed text-cocoa">{message.text}</blockquote>
      <div className="border-t border-cocoa/10">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="w-full py-3 text-[0.8rem] uppercase tracking-[0.18em] text-clay-deep transition hover:bg-white/40"
        >
          Got it
        </button>
      </div>
    </figure>
  );
}

"use client";
/*
  A phone lock screen, inspired by the mood board post with "08:00" over a bowl of food.
  It shows what our reminders will feel like: the time, then three notes arriving
  one after another as the screen scrolls into view.

  The clock shows the visitor's real time. It's worked out in the browser only,
  so the server and the browser never disagree about what to show.
*/
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const NOTES = [
  { when: "8:00", text: "Good morning. A glass of water before the coffee, please." },
  { when: "12:00", text: "Reminder: your stomach has no teeth. Chew like you mean it." },
  { when: "15:00", text: "If your water bottle could talk, it would ask why you've been ignoring it." },
];

// Formats the time as hours and minutes, like "08 : 14".
function clockText(date: Date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours} : ${minutes}`;
}

export function LockScreen() {
  // Starts as "08 : 00" (like the mood board), then switches to the real time in the browser.
  const [time, setTime] = useState("08 : 00");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(clockText(new Date()));
    const timer = window.setInterval(() => setTime(clockText(new Date())), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[22rem] overflow-hidden rounded-[2.6rem] bg-cocoa shadow-[0_40px_80px_-40px_rgba(62,47,37,0.6)] ring-[6px] ring-cocoa/90">
      {/* The wallpaper: a deep-to-soft sage gradient (the theme colour) with a soft glow, drawn in CSS so no photo is repeated. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#46512d] via-[#7d8c5a] to-[#dfe6cb]" />
      <div className="kenburns absolute -left-1/4 top-[55%] h-[70%] w-[150%] rounded-full bg-[#f6f1ea] opacity-60 blur-3xl" />
      {/* A little extra shade at the top so the clock reads clearly. */}
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-cocoa/40 to-transparent" />

      <div className="relative flex h-full flex-col px-5 pt-14">
        <p className="text-center text-[0.75rem] uppercase tracking-[0.24em] text-porcelain/80">Today</p>
        <p className="display mt-1 text-center text-[3.6rem] font-normal text-porcelain" aria-label="The current time">
          {time}
        </p>

        {/* The notes. data-reveal plus a growing delay makes them arrive one by one. */}
        <ul className="mt-8 space-y-3">
          {NOTES.map((note, i) => (
            <li
              key={note.when}
              data-reveal
              style={{ "--delay": `${400 + i * 550}ms` } as React.CSSProperties}
              className="glass rounded-[1.2rem] px-4 py-3"
            >
              <div className="flex items-center justify-between text-[0.68rem] uppercase tracking-[0.18em] text-cocoa-soft">
                <span className="flex items-center gap-1.5">
                  <Icon name="bell" className="h-3 w-3" /> belly.
                </span>
                <span>{note.when}</span>
              </div>
              <p className="mt-1.5 text-[0.9rem] leading-snug text-cocoa">{note.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

"use client";
/*
  The gut diary.

  On any day, people score three things from 1 to 5 (belly comfort, energy, sleep) and can
  jot down what they ate or tried. There's no end date and no streak to keep: it's there for
  as long as it helps. Once someone has written in it for over a week, we compare their first
  week with their most recent seven days, so they can see the change for themselves.

  Everything is saved only in this browser (see lib/storage.ts). Nothing goes to our server.

  Accessibility: each score is a real group of radio buttons inside a <fieldset>, so screen
  readers announce the question and keyboards can move through the choices with arrow keys.
*/
import { useEffect, useState } from "react";
import { JOURNAL_SCALES, type ScaleId } from "@/lib/rebuild";
import { loadDiary, saveDiary, type Diary, type DiaryEntry } from "@/lib/storage";

// ---------- Small date helpers ----------
// Dates are stored as "YYYY-MM-DD" in the person's local time. We build the text by hand,
// because toISOString() uses UTC and would give yesterday's date late at night in South Africa.

function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// Turns "YYYY-MM-DD" back into a Date at midnight, local time.
function fromDateString(text: string): Date {
  return new Date(`${text}T00:00:00`);
}

// The date a number of days before or after the given one.
function addDays(text: string, days: number): string {
  const date = fromDateString(text);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

// "Thu 11 Dec", for labels.
function prettyDate(text: string): string {
  return fromDateString(text).toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });
}

// The average of one score over the entries from one date to another (both included),
// or null if nothing was written in that time.
function average(diary: Diary, scale: ScaleId, fromDate: string, toDate: string): number | null {
  const scores: number[] = [];
  for (const [date, entry] of Object.entries(diary.entries)) {
    // "YYYY-MM-DD" text sorts in date order, so we can compare dates as plain text.
    if (date >= fromDate && date <= toDate) scores.push(entry[scale]);
  }
  if (scores.length === 0) return null;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return Math.round((total / scores.length) * 10) / 10;
}

const EMPTY_ENTRY: DiaryEntry = { belly: 3, energy: 3, sleep: 3, note: "" };

export function GutDiary() {
  // null until we've read the browser's storage (it doesn't exist on the server).
  const [diary, setDiary] = useState<Diary | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [today, setToday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [draft, setDraft] = useState<DiaryEntry>(EMPTY_ENTRY);
  const [savedMessage, setSavedMessage] = useState("");

  // Read the saved diary once, after the page has loaded in the browser.
  useEffect(() => {
    const saved = loadDiary();
    const now = toDateString(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage and the local date only exist in the browser, so we read them after the first render
    setDiary(saved);
    setToday(now);
    setSelectedDate(now);
    setDraft(saved?.entries[now] ?? EMPTY_ENTRY);
    setLoaded(true);
  }, []);

  function start() {
    const fresh: Diary = { startedOn: today, entries: {} };
    saveDiary(fresh);
    setDiary(fresh);
    setSelectedDate(today);
    setDraft(EMPTY_ENTRY);
  }

  function clearDiary() {
    const sure = window.confirm("Clear your gut diary? This removes every entry on this device.");
    if (!sure) return;
    saveDiary(null);
    setDiary(null);
    setSavedMessage("");
  }

  function pickDate(date: string) {
    if (!diary) return;
    setSelectedDate(date);
    setDraft(diary.entries[date] ?? EMPTY_ENTRY);
    setSavedMessage("");
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!diary) return;
    const updated: Diary = {
      ...diary,
      entries: { ...diary.entries, [selectedDate]: { ...draft, note: draft.note.slice(0, 140) } },
    };
    saveDiary(updated);
    setDiary(updated);
    setSavedMessage("Saved.");
  }

  // Avoid a flash of the wrong state before storage has been read.
  if (!loaded) return <div className="min-h-[20rem]" aria-hidden="true" />;

  // ---------- Not started yet ----------
  if (!diary) {
    return (
      <div className="rounded-[1.75rem] bg-porcelain p-8 text-center ring-1 ring-cocoa/5 md:p-12">
        <h3 className="display text-[1.9rem]">Keep a gut diary</h3>
        <p className="mx-auto mt-3 max-w-md text-cocoa-soft">
          It takes a minute. Score your belly, energy and sleep, and note what you ate. Over time you&apos;ll see
          which foods your gut has made friends with. It stays on this phone, and only you can see it.
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-8 rounded-full bg-clay-deep px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition-colors hover:bg-cocoa"
        >
          Start my diary
        </button>
      </div>
    );
  }

  // The last fourteen days, oldest first, so today is always the last dot.
  const recentDates = Array.from({ length: 14 }, (_, index) => addDays(today, index - 13));
  const entryCount = Object.keys(diary.entries).length;

  // Compare the first week with the last seven days, but only once they no longer overlap.
  const firstWeekEnds = addDays(diary.startedOn, 6);
  const lastWeekStarts = addDays(today, -6);
  const canCompare = lastWeekStarts > firstWeekEnds;

  return (
    <div className="rounded-[1.75rem] bg-porcelain p-6 ring-1 ring-cocoa/5 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="display text-[1.9rem]">Your gut diary</h3>
          <p className="mt-1 text-sm text-cocoa-soft">
            Started {prettyDate(diary.startedOn)} · {entryCount} {entryCount === 1 ? "entry" : "entries"}
          </p>
        </div>
        <button type="button" onClick={clearDiary} className="text-sm text-cocoa-soft underline underline-offset-4 hover:text-cocoa">
          Clear diary
        </button>
      </div>

      {/* The last two weeks at a glance. A filled dot means you wrote in your diary that day. */}
      <ol className="mt-6 grid max-w-sm grid-cols-7 gap-2" aria-label="The last fourteen days">
        {recentDates.map((date) => {
          const written = Boolean(diary.entries[date]);
          const isSelected = date === selectedDate;
          return (
            <li key={date}>
              <button
                type="button"
                onClick={() => pickDate(date)}
                aria-pressed={isSelected}
                aria-label={`${prettyDate(date)}${written ? ", written" : ""}${date === today ? ", today" : ""}`}
                className={`grid aspect-square w-full place-items-center rounded-full text-[0.85rem] transition
                  ${written ? "bg-clay-deep text-porcelain" : "bg-linen text-cocoa"}
                  ${isSelected ? "ring-2 ring-cocoa ring-offset-2 ring-offset-porcelain" : "hover:ring-1 hover:ring-cocoa/30"}`}
              >
                {fromDateString(date).getDate()}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-[0.8rem] text-cocoa-soft">The last two weeks. Tap a day to fill it in or change it.</p>

      {/* The form for the chosen day. */}
      <form onSubmit={save} className="mt-8 border-t border-cocoa/10 pt-8">
        <p className="eyebrow">{selectedDate === today ? "Today" : prettyDate(selectedDate)}</p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {JOURNAL_SCALES.map((scale) => (
            <fieldset key={scale.id}>
              <legend className="text-[0.95rem] text-cocoa">{scale.label}</legend>
              <div className="mt-3 flex gap-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <label key={score} className="cursor-pointer">
                    <input
                      type="radio"
                      name={scale.id}
                      value={score}
                      checked={draft[scale.id] === score}
                      onChange={() => setDraft({ ...draft, [scale.id]: score })}
                      className="peer sr-only"
                    />
                    <span
                      className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 text-[0.9rem] transition
                      hover:border-cocoa/40 peer-checked:border-clay-deep peer-checked:bg-clay-deep peer-checked:text-porcelain
                      peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep"
                    >
                      {score}
                    </span>
                  </label>
                ))}
              </div>
              {/* What 1 and 5 mean, so the numbers aren't guesswork. */}
              <p className="mt-2 flex justify-between text-[0.75rem] text-cocoa-soft" style={{ maxWidth: "14.5rem" }}>
                <span>1 · {scale.low}</span>
                <span>5 · {scale.high}</span>
              </p>
            </fieldset>
          ))}
        </div>

        <label className="mt-6 block">
          <span className="text-[0.95rem] text-cocoa">What did you eat or try?</span>
          <input
            type="text"
            value={draft.note}
            maxLength={140}
            onChange={(event) => setDraft({ ...draft, note: event.target.value })}
            placeholder="For example: lentils at lunch, a bit gassy by 4pm"
            className="mt-2 w-full rounded-[1rem] border border-cocoa/15 bg-linen px-4 py-3 text-cocoa placeholder:text-cocoa-soft/70 focus:border-clay-deep focus:outline-none"
          />
        </label>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="rounded-full bg-clay-deep px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition-colors hover:bg-cocoa"
          >
            Save
          </button>
          {/* aria-live tells screen readers when the save message appears. */}
          <p aria-live="polite" className="text-sm text-cocoa-soft">
            {savedMessage}
          </p>
        </div>
      </form>

      {/* Where you started against where you are now, once there's enough to compare. */}
      {canCompare ? (
        <div className="mt-10 border-t border-cocoa/10 pt-8">
          <p className="eyebrow">Your first week and your last seven days</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {JOURNAL_SCALES.map((scale) => {
              const then = average(diary, scale.id, diary.startedOn, firstWeekEnds);
              const now = average(diary, scale.id, lastWeekStarts, today);
              return (
                <div key={scale.id} className="rounded-[1.25rem] bg-linen p-5">
                  <dt className="text-sm text-cocoa-soft">{scale.label}</dt>
                  <dd className="display mt-1 text-[1.6rem]">
                    {then ?? "–"} <span className="text-cocoa-soft">→</span> {now ?? "–"}
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-sm text-cocoa-soft">
            A small dip while you welcome foods back is normal. Your gut is meeting foods it hasn&apos;t seen in a
            while. If a score drops a lot, go back to smaller portions rather than cutting the food out.
          </p>
        </div>
      ) : null}
    </div>
  );
}

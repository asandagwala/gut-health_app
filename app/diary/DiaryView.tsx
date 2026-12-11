"use client";
/*
  The Diary tab.

  How it works, top to bottom:
  1. A day switcher ("Today", with arrows for earlier days). You can't log days in the future.
  2. The log for that day: three 1-to-5 scores (belly, energy, sleep), what you ate, and a note.
     The first save starts the diary, so there's no separate "start" step.
  3. "Last 7 days": one small column per day, so you can see at a glance which days you logged
     and how your belly felt. Each column is a button that opens that day.
  4. Averages for the last 7 days, compared with the 7 days before, once there's enough to compare.
  5. Past days, newest first. Tap one to open it.

  Everything is saved only in this browser (see lib/storage.ts). Nothing goes to our server.

  Accessibility: each score is a real group of radio buttons inside a <fieldset>, so screen
  readers announce the question and keyboards can move through the choices with arrow keys.
*/
import { useEffect, useState } from "react";
import { JOURNAL_SCALES, type ScaleId } from "@/lib/rebuild";
import { loadDiary, saveDiary, type Diary, type DiaryEntry } from "@/lib/storage";
import { addDays, friendlyDate, fromDateString, shortDate, todayString } from "@/lib/dates";
import { Icon } from "@/components/Icon";

const EMPTY_ENTRY: DiaryEntry = { belly: 3, energy: 3, sleep: 3, ate: "", note: "" };

// The average of one score from one date to another (both included), or null if nothing was logged.
function average(diary: Diary, scale: ScaleId, fromDate: string, toDate: string): number | null {
  const scores: number[] = [];
  for (const [date, entry] of Object.entries(diary.entries)) {
    if (date >= fromDate && date <= toDate) scores.push(entry[scale]);
  }
  if (scores.length === 0) return null;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return Math.round((total / scores.length) * 10) / 10;
}

export function DiaryView() {
  const today = todayString();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [date, setDate] = useState(today);
  const [draft, setDraft] = useState<DiaryEntry>(EMPTY_ENTRY);
  const [savedMessage, setSavedMessage] = useState("");

  // Load the saved diary once the page is in the browser, and open today's entry if there is one.
  useEffect(() => {
    const saved = loadDiary();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setDiary(saved);
    if (saved?.entries[today]) setDraft(saved.entries[today]);
  }, [today]);

  // Open another day: show what was logged then, or a fresh form.
  function openDay(next: string) {
    if (next > today) return; // no logging the future
    setDate(next);
    setDraft(diary?.entries[next] ?? EMPTY_ENTRY);
    setSavedMessage("");
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stay on the page instead of reloading it
    const entries = { ...(diary?.entries ?? {}), [date]: draft };
    // The diary "starts" on the earliest day anyone has logged.
    const startedOn = diary && diary.startedOn < date ? diary.startedOn : date;
    const next: Diary = { startedOn, entries };
    saveDiary(next);
    setDiary(next);
    setSavedMessage(date === today ? "Saved. See you tomorrow." : `Saved for ${shortDate(date)}.`);
  }

  function removeDay() {
    if (!diary?.entries[date]) return;
    if (!window.confirm(`Remove what you logged for ${friendlyDate(date).toLowerCase()}?`)) return;
    const entries = { ...diary.entries };
    delete entries[date];
    const next: Diary | null = Object.keys(entries).length > 0 ? { ...diary, entries } : null;
    saveDiary(next);
    setDiary(next);
    setDraft(EMPTY_ENTRY);
    setSavedMessage("Removed.");
  }

  const alreadyLogged = Boolean(diary?.entries[date]);
  const lastSeven = Array.from({ length: 7 }, (_, index) => addDays(today, index - 6)); // oldest first
  const pastDays = Object.keys(diary?.entries ?? {})
    .sort()
    .reverse()
    .slice(0, 30);

  // Compare the last 7 days with the 7 before, once both have at least one entry.
  const weekStart = addDays(today, -6);
  const previousStart = addDays(today, -13);
  const previousEnd = addDays(today, -7);

  return (
    <div className="space-y-10">
      {/* ---------- 1 and 2: the day and its log ---------- */}
      <form onSubmit={save}>
        {/* Day switcher */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => openDay(addDays(date, -1))}
            aria-label="Previous day"
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15 transition hover:bg-oat"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <h2 className="display text-center text-[2rem] italic text-clay-deep" aria-live="polite">
            {friendlyDate(date)}
            {date === today || date === addDays(today, -1) ? (
              <span className="block text-[0.9rem] not-italic text-cocoa-soft">{shortDate(date)}</span>
            ) : null}
          </h2>
          <button
            type="button"
            onClick={() => openDay(addDays(date, 1))}
            disabled={date >= today}
            aria-label="Next day"
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15 transition hover:bg-oat disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>

        {/* The three scores */}
        <div className="mt-6">
          {JOURNAL_SCALES.map((scale) => (
            <fieldset key={scale.id} className="border-t border-cocoa/15 py-6">
              <legend className="float-left w-full display text-[1.45rem] leading-tight text-cocoa">{scale.question}</legend>
              <div className="clear-both grid grid-cols-5 gap-2 pt-4 sm:max-w-sm">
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
                      className="display grid h-12 place-items-center rounded-full border border-cocoa/20 text-[1.2rem] transition
                      hover:border-cocoa/40 peer-checked:border-clay-deep peer-checked:bg-clay-deep peer-checked:text-porcelain
                      peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep"
                    >
                      {score}
                    </span>
                  </label>
                ))}
              </div>
              {/* What 1 and 5 mean, so the numbers aren't guesswork. */}
              <p className="mt-1.5 flex justify-between text-[0.8rem] text-cocoa-soft sm:max-w-sm">
                <span>1: {scale.low}</span>
                <span>5: {scale.high}</span>
              </p>
            </fieldset>
          ))}
        </div>

        {/* What they ate, and anything else */}
        <label className="block border-t border-cocoa/15 pt-6">
          <span className="display text-[1.45rem] text-cocoa">What did you eat?</span>
          <textarea
            value={draft.ate}
            maxLength={200}
            rows={2}
            onChange={(event) => setDraft({ ...draft, ate: event.target.value })}
            placeholder="For example: oats porridge, pumpkin soup with rice"
            className="mt-3 w-full resize-y rounded-[1rem] border border-cocoa/15 bg-porcelain px-4 py-3 text-cocoa placeholder:text-cocoa-soft/70 focus:border-clay-deep"
          />
        </label>
        <label className="mt-5 block">
          <span className="display text-[1.45rem] text-cocoa">
            Anything else? <span className="font-sans text-[0.95rem] text-cocoa-soft">(optional)</span>
          </span>
          <input
            type="text"
            value={draft.note}
            maxLength={140}
            onChange={(event) => setDraft({ ...draft, note: event.target.value })}
            placeholder="For example: a bit gassy after lunch, better by evening"
            className="mt-3 w-full rounded-[1rem] border border-cocoa/15 bg-porcelain px-4 py-3 text-cocoa placeholder:text-cocoa-soft/70 focus:border-clay-deep"
          />
        </label>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="min-h-12 rounded-full bg-clay-deep px-8 py-3.5 text-[1rem] font-medium text-porcelain transition-colors hover:bg-cocoa"
          >
            {alreadyLogged ? "Update" : "Save"}
          </button>
          {alreadyLogged ? (
            <button type="button" onClick={removeDay} className="text-sm text-cocoa-soft underline underline-offset-4 hover:text-cocoa">
              Remove this day
            </button>
          ) : null}
          {/* aria-live tells screen readers when the save message appears. */}
          <p aria-live="polite" className="text-sm text-cocoa">
            {savedMessage}
          </p>
        </div>
      </form>

      {/* ---------- 3: the last 7 days ---------- */}
      <section aria-labelledby="week-title">
        <h2 id="week-title" className="display text-[1.9rem]">
          Last 7 days
        </h2>
        <p className="mt-1 text-sm text-cocoa-soft">The number is how your belly felt. Tap a day to open it.</p>
        <ol className="mt-4 grid grid-cols-7 gap-2">
          {lastSeven.map((day) => {
            const entry = diary?.entries[day];
            const isOpen = day === date;
            return (
              <li key={day}>
                <button
                  type="button"
                  onClick={() => openDay(day)}
                  aria-pressed={isOpen}
                  aria-label={`${shortDate(day)}: ${entry ? `belly ${entry.belly} out of 5` : "not logged"}`}
                  className={`flex w-full flex-col items-center gap-1.5 rounded-[1rem] py-3 transition ${
                    isOpen ? "bg-oat ring-1 ring-cocoa/20" : "hover:bg-oat/60"
                  }`}
                >
                  <span className="text-[0.75rem] text-cocoa-soft">
                    {fromDateString(day).toLocaleDateString("en-ZA", { weekday: "short" })}
                  </span>
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full text-[0.95rem] ${
                      entry ? "bg-clay-deep text-porcelain" : "border border-dashed border-cocoa/25 text-cocoa-soft"
                    }`}
                  >
                    {entry ? entry.belly : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* ---------- 4: averages ---------- */}
        {diary && average(diary, "belly", weekStart, today) !== null ? (
          <dl className="mt-8 grid grid-cols-3 divide-x divide-cocoa/15 border-y border-cocoa/15 py-5">
            {JOURNAL_SCALES.map((scale) => {
              const now = average(diary, scale.id, weekStart, today);
              const before = average(diary, scale.id, previousStart, previousEnd);
              return (
                <div key={scale.id} className="px-3 first:pl-0">
                  <dt className="text-sm text-cocoa-soft">{scale.label}</dt>
                  <dd className="display mt-1 text-[2.2rem] leading-none">{now ?? "–"}</dd>
                  {now !== null && before !== null ? (
                    <dd className="text-[0.8rem] text-cocoa-soft">
                      {now > before ? `Up from ${before}` : now < before ? `Down from ${before}` : "Same as the week before"}
                    </dd>
                  ) : null}
                </div>
              );
            })}
          </dl>
        ) : null}
      </section>

      {/* ---------- 5: past days ---------- */}
      {pastDays.length > 0 ? (
        <section aria-labelledby="past-title">
          <h2 id="past-title" className="display text-[1.9rem]">
            Past days
          </h2>
          <ul className="mt-4 border-t border-cocoa/15">
            {pastDays.map((day) => {
              const entry = diary!.entries[day];
              return (
                <li key={day}>
                  <button
                    type="button"
                    onClick={() => {
                      openDay(day);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full border-b border-cocoa/15 py-4 text-left transition hover:bg-porcelain/60"
                  >
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="display text-[1.25rem] text-cocoa">{friendlyDate(day)}</span>
                      <span className="text-sm text-cocoa-soft">
                        Belly {entry.belly}, energy {entry.energy}, sleep {entry.sleep}
                      </span>
                    </span>
                    {entry.ate ? <span className="mt-1 block text-sm text-cocoa-soft">Ate: {entry.ate}</span> : null}
                    {entry.note ? <span className="mt-1 block text-sm text-cocoa-soft">{entry.note}</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

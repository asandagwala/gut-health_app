"use client";
/*
  The two-week diary.

  Each day, people score three things from 1 to 5 (belly comfort, energy, sleep) and can jot
  down what they tried. After the two weeks, we compare week one with week two, so they can
  see for themselves how their gut handled the foods they brought back.

  Everything is saved only in this browser (see lib/storage.ts). Nothing goes to our server.

  Accessibility: each score is a real group of radio buttons inside a <fieldset>, so screen
  readers announce the question and keyboards can move through the choices with arrow keys.
*/
import { useEffect, useState } from "react";
import { JOURNAL_SCALES, PLAN_LENGTH_DAYS, TEST_DAYS, type ScaleId } from "@/lib/twoWeeks";
import { loadJournal, saveJournal, type Journal, type JournalEntry } from "@/lib/storage";

// Today's date on this device, as "YYYY-MM-DD". We build it by hand so it uses local time,
// not UTC (toISOString would give yesterday's date late at night in South Africa).
function todayString(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Which day of the plan it is today: 1 on the start date, 2 the next day, and so on.
function dayNumberToday(startedOn: string): number {
  const start = new Date(`${startedOn}T00:00:00`);
  const today = new Date(`${todayString()}T00:00:00`);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((today.getTime() - start.getTime()) / msPerDay) + 1;
}

// The average of one score over a range of days, or null if nothing was logged.
function average(journal: Journal, scale: ScaleId, fromDay: number, toDay: number): number | null {
  const scores: number[] = [];
  for (let day = fromDay; day <= toDay; day++) {
    const entry = journal.entries[String(day)];
    if (entry) scores.push(entry[scale]);
  }
  if (scores.length === 0) return null;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return Math.round((total / scores.length) * 10) / 10;
}

const EMPTY_ENTRY: JournalEntry = { belly: 3, energy: 3, sleep: 3, note: "" };

export function TwoWeekJournal() {
  // null until we've read the browser's storage (it doesn't exist on the server).
  const [journal, setJournal] = useState<Journal | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1);
  const [draft, setDraft] = useState<JournalEntry>(EMPTY_ENTRY);
  const [savedMessage, setSavedMessage] = useState("");

  // Read the saved journal once, after the page has loaded in the browser.
  useEffect(() => {
    const saved = loadJournal();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser, so we read it after the first render
    setJournal(saved);
    if (saved) {
      const today = Math.min(Math.max(dayNumberToday(saved.startedOn), 1), PLAN_LENGTH_DAYS);
      setSelectedDay(today);
      setDraft(saved.entries[String(today)] ?? EMPTY_ENTRY);
    }
    setLoaded(true);
  }, []);

  function start() {
    const fresh: Journal = { startedOn: todayString(), entries: {} };
    saveJournal(fresh);
    setJournal(fresh);
    setSelectedDay(1);
    setDraft(EMPTY_ENTRY);
  }

  function startAgain() {
    const sure = window.confirm("Start your two weeks again? This clears your diary on this device.");
    if (!sure) return;
    saveJournal(null);
    setJournal(null);
    setSavedMessage("");
  }

  function pickDay(day: number) {
    if (!journal) return;
    setSelectedDay(day);
    setDraft(journal.entries[String(day)] ?? EMPTY_ENTRY);
    setSavedMessage("");
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!journal) return;
    const updated: Journal = {
      ...journal,
      entries: { ...journal.entries, [String(selectedDay)]: { ...draft, note: draft.note.slice(0, 140) } },
    };
    saveJournal(updated);
    setJournal(updated);
    setSavedMessage(`Day ${selectedDay} saved.`);
  }

  // Avoid a flash of the wrong state before storage has been read.
  if (!loaded) return <div className="min-h-[20rem]" aria-hidden="true" />;

  // ---------- Not started yet ----------
  if (!journal) {
    return (
      <div className="rounded-[1.75rem] bg-porcelain p-8 text-center ring-1 ring-cocoa/5 md:p-12">
        <h3 className="display text-[1.9rem]">Keep a two-minute diary</h3>
        <p className="mx-auto mt-3 max-w-md text-cocoa-soft">
          Each evening, score your belly, energy and sleep. At the end you&apos;ll see how week two compared with
          week one. It stays on this phone, and only you can see it.
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-8 rounded-full bg-clay-deep px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition-colors hover:bg-cocoa"
        >
          Start my two weeks today
        </button>
      </div>
    );
  }

  const today = dayNumberToday(journal.startedOn);
  const finished = today > PLAN_LENGTH_DAYS;
  const testDay = TEST_DAYS.find((test) => test.day === selectedDay);
  const days = Array.from({ length: PLAN_LENGTH_DAYS }, (_, index) => index + 1);

  return (
    <div className="rounded-[1.75rem] bg-porcelain p-6 ring-1 ring-cocoa/5 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="display text-[1.9rem]">
          {finished ? "Your two weeks are done" : `Day ${Math.max(today, 1)} of ${PLAN_LENGTH_DAYS}`}
        </h3>
        <button type="button" onClick={startAgain} className="text-sm text-cocoa-soft underline underline-offset-4 hover:text-cocoa">
          Start again
        </button>
      </div>

      {/* The fourteen days. A filled dot means that day has been logged.
          Future days are disabled, because you can't log a day that hasn't happened. */}
      <ol className="mt-6 grid max-w-sm grid-cols-7 gap-2" aria-label="Your fourteen days">
        {days.map((day) => {
          const logged = Boolean(journal.entries[String(day)]);
          const isSelected = day === selectedDay;
          const inFuture = day > today;
          return (
            <li key={day}>
              <button
                type="button"
                onClick={() => pickDay(day)}
                disabled={inFuture}
                aria-pressed={isSelected}
                aria-label={`Day ${day}${logged ? ", logged" : ""}${day === 8 ? ", week two begins" : ""}`}
                className={`grid aspect-square w-full place-items-center rounded-full text-[0.85rem] transition
                  ${logged ? "bg-clay-deep text-porcelain" : "bg-linen text-cocoa"}
                  ${isSelected ? "ring-2 ring-cocoa ring-offset-2 ring-offset-porcelain" : ""}
                  ${inFuture ? "cursor-not-allowed opacity-40" : "hover:ring-1 hover:ring-cocoa/30"}`}
              >
                {day}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-[0.8rem] text-cocoa-soft">Top row: week one. Bottom row: week two.</p>

      {/* The form for the chosen day. */}
      <form onSubmit={save} className="mt-8 border-t border-cocoa/10 pt-8">
        <p className="eyebrow">Day {selectedDay}</p>
        {testDay ? (
          <p className="mt-2 text-cocoa-soft">
            Today&apos;s family: <strong className="font-medium text-cocoa">{testDay.family}</strong>. {testDay.tryThis}
          </p>
        ) : null}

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
          <span className="text-[0.95rem] text-cocoa">What did you eat or try today?</span>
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
            Save day {selectedDay}
          </button>
          {/* aria-live tells screen readers when the save message appears. */}
          <p aria-live="polite" className="text-sm text-cocoa-soft">
            {savedMessage}
          </p>
        </div>
      </form>

      {/* Week one against week two, once there's something to compare. */}
      {Object.keys(journal.entries).some((day) => Number(day) >= 8) ? (
        <div className="mt-10 border-t border-cocoa/10 pt-8">
          <p className="eyebrow">Week one and week two, side by side</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {JOURNAL_SCALES.map((scale) => {
              const weekOne = average(journal, scale.id, 1, 7);
              const weekTwo = average(journal, scale.id, 8, 14);
              return (
                <div key={scale.id} className="rounded-[1.25rem] bg-linen p-5">
                  <dt className="text-sm text-cocoa-soft">{scale.label}</dt>
                  <dd className="display mt-1 text-[1.6rem]">
                    {weekOne ?? "–"} <span className="text-cocoa-soft">→</span> {weekTwo ?? "–"}
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-sm text-cocoa-soft">
            A small dip in week two is normal. Your gut is meeting foods it hasn&apos;t seen in a while. If a score
            drops a lot, go back to smaller portions of that food rather than cutting it out.
          </p>
        </div>
      ) : null}
    </div>
  );
}

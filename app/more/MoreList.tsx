"use client";
/*
  The More tab's list. Plain rows, each saying exactly where it goes, grouped by what they're for:
  - Your app: reminders, daily habits, your setup answers and tips.
  - Learn: how the plan works.
  - Your data: your region, and a button to clear everything saved on this device.
  Then the medical disclaimer.
*/
import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { REGIONS } from "@/lib/rebuild";
import { clearAllData, loadSettings, saveSettings } from "@/lib/storage";
import { startingRegion } from "@/components/RegionFoods";
import { DISCLAIMER } from "@/lib/brand";

const GROUPS: { title: string; rows: { href: string; label: string; hint: string }[] }[] = [
  {
    title: "Your app",
    rows: [
      { href: "/reminders", label: "Reminders", hint: "Gentle nudges at times you choose" },
      { href: "/habits", label: "Daily habits", hint: "One small habit to try each week" },
      { href: "/setup", label: "Your answers and tips", hint: "Change your setup answers" },
    ],
  },
  {
    title: "Learn",
    rows: [{ href: "/#fodmap", label: "How it works", hint: "Easy foods, harder foods, and why we bring them back" }],
  },
];

export function MoreList() {
  const [region, setRegion] = useState(REGIONS[0].id);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    setRegion(startingRegion());
  }, []);

  function chooseRegion(next: string) {
    setRegion(next);
    saveSettings({ ...loadSettings(), region: next });
    setMessage("Region saved.");
  }

  function clearEverything() {
    const sure = window.confirm(
      "This deletes your diary, plan progress, answers and habit from this device. It can't be undone. Continue?",
    );
    if (!sure) return;
    clearAllData();
    setMessage("Everything has been cleared from this device.");
  }

  return (
    <div className="space-y-8">
      {GROUPS.map((group) => (
        <section key={group.title} aria-labelledby={`more-${group.title}`}>
          <h2 id={`more-${group.title}`} className="display text-[1.2rem] italic text-clay-deep">
            {group.title}
          </h2>
          {/* A menu: serif labels on fine rules, no boxes. */}
          <ul className="mt-2 border-t border-cocoa/15">
            {group.rows.map((row) => (
              <li key={row.href} className="border-b border-cocoa/15">
                <Link href={row.href} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                  <span>
                    <span className="display block text-[1.45rem] leading-tight text-cocoa">{row.label}</span>
                    <span className="block text-sm text-cocoa-soft">{row.hint}</span>
                  </span>
                  <Icon name="arrow" className="h-5 w-5 shrink-0 text-clay-deep transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="more-data">
        <h2 id="more-data" className="display text-[1.2rem] italic text-clay-deep">
          Your data
        </h2>
        <div className="mt-2 space-y-4 border-t border-cocoa/15 pt-5">
          <label className="block">
            <span className="display text-[1.45rem] leading-tight text-cocoa">Where you live</span>
            <span className="block text-sm text-cocoa-soft">Food lists start with foods from your region.</span>
            <select
              value={region}
              onChange={(event) => chooseRegion(event.target.value)}
              className="mt-3 min-h-12 w-full rounded-[1rem] border border-cocoa/15 bg-porcelain px-4 text-cocoa focus:border-clay-deep sm:max-w-xs"
            >
              {REGIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="border-t border-cocoa/15 pt-5">
            <p className="text-sm text-cocoa-soft">
              Your diary and answers are saved only on this device. We never see them.
            </p>
            <button
              type="button"
              onClick={clearEverything}
              className="mt-3 min-h-11 rounded-full border border-cocoa/20 px-5 text-[0.95rem] text-cocoa transition hover:bg-oat"
            >
              Clear all my data
            </button>
          </div>
          <p aria-live="polite" className="text-sm text-cocoa">
            {message}
          </p>
        </div>
      </section>

      <p className="text-sm text-cocoa-soft">{DISCLAIMER}</p>
    </div>
  );
}

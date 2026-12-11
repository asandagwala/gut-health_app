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
    rows: [{ href: "/learn", label: "How it works", hint: "Why we bring foods back instead of cutting them out" }],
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
          <h2 id={`more-${group.title}`} className="label">
            {group.title}
          </h2>
          <ul className="mt-2 overflow-hidden rounded-[1.5rem] bg-porcelain ring-1 ring-cocoa/5">
            {group.rows.map((row, index) => (
              <li key={row.href} className={index > 0 ? "border-t border-cocoa/10" : ""}>
                <Link href={row.href} className="flex min-h-16 items-center justify-between gap-4 px-5 py-3 transition hover:bg-oat/60">
                  <span>
                    <span className="block font-medium text-cocoa">{row.label}</span>
                    <span className="block text-sm text-cocoa-soft">{row.hint}</span>
                  </span>
                  <Icon name="arrow" className="h-5 w-5 shrink-0 text-cocoa-soft" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="more-data">
        <h2 id="more-data" className="label">
          Your data
        </h2>
        <div className="mt-2 space-y-4 rounded-[1.5rem] bg-porcelain p-5 ring-1 ring-cocoa/5">
          <label className="block">
            <span className="font-medium text-cocoa">Where you live</span>
            <span className="block text-sm text-cocoa-soft">Food lists start with foods from your region.</span>
            <select
              value={region}
              onChange={(event) => chooseRegion(event.target.value)}
              className="mt-3 min-h-12 w-full rounded-[1rem] border border-cocoa/15 bg-linen px-4 text-cocoa focus:border-clay-deep sm:max-w-xs"
            >
              {REGIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="border-t border-cocoa/10 pt-4">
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

"use client";
/*
  "Start close to home", for anywhere in the world.

  People pick their region, and we show two short lists: the easy foods of that region to
  start with, and the harder ones to bring back later. The first region shown is a guess from
  the device's time zone (see guessRegion in lib/rebuild.ts). The guess happens only in the
  browser, and nothing is sent anywhere.

  The chosen region is saved on this device (lib/storage.ts settings), so Plan, Setup and More agree.

  Accessibility: a native <select> with a visible label, which every screen reader and phone
  understands. The lists below update in a region marked aria-live, so the change is announced.
*/
import { useEffect, useState } from "react";
import { REGIONS, guessRegion } from "@/lib/rebuild";
import { loadSettings, saveSettings } from "@/lib/storage";

// The region someone picked before, or a guess from their time zone if they haven't picked one.
// Exported so Setup and More can start from the same answer.
export function startingRegion(): string {
  const saved = loadSettings().region;
  if (saved && REGIONS.some((region) => region.id === saved)) return saved;
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return guessRegion(timeZone);
}

export function RegionFoods() {
  const [regionId, setRegionId] = useState(REGIONS[0].id);

  // Read the saved region (or guess it) once the page is in the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage and the time zone only exist in the browser
    setRegionId(startingRegion());
  }, []);

  // Remember the choice, so every screen shows the same region.
  function choose(next: string) {
    setRegionId(next);
    saveSettings({ ...loadSettings(), region: next });
  }

  const region = REGIONS.find((item) => item.id === regionId) ?? REGIONS[0];

  return (
    <div>
      {/* A plain dropdown: quicker to scan than eight buttons, and phones show their own picker. */}
      <label className="block sm:max-w-xs">
        <span className="text-[1.05rem] font-medium text-cocoa">Where do you live?</span>
        <select
          value={regionId}
          onChange={(event) => choose(event.target.value)}
          className="mt-2 min-h-12 w-full rounded-[1rem] border border-cocoa/15 bg-porcelain px-4 text-cocoa focus:border-clay-deep"
        >
          {REGIONS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      {/* The two lists for the chosen region. */}
      <div aria-live="polite" className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[1.5rem] bg-porcelain p-6 ring-1 ring-cocoa/5">
          <h3 className="font-medium text-cocoa">Easy foods to eat now</h3>
          <ul className="mt-3 space-y-1 text-cocoa-soft">
            {region.easy.map((food) => (
              <li key={food}>{food}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] bg-oat p-6">
          <h3 className="font-medium text-cocoa">Foods to bring back later</h3>
          <ul className="mt-3 space-y-1 text-cocoa-soft">
            {region.bringBack.map((food) => (
              <li key={food}>{food}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

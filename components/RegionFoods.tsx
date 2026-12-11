"use client";
/*
  "Start close to home", for anywhere in the world.

  People pick their region, and we show two short lists: the easy foods of that region to
  start with, and the harder ones to bring back later. The first region shown is a guess from
  the device's time zone (see guessRegion in lib/rebuild.ts). The guess happens only in the
  browser, and nothing is saved or sent.

  Accessibility: the region choices are a real group of radio buttons, so keyboards can move
  between them with the arrow keys and screen readers say which one is chosen. The lists below
  update in a region marked aria-live, so the change is announced.
*/
import { useEffect, useState } from "react";
import { REGIONS, guessRegion } from "@/lib/rebuild";

export function RegionFoods() {
  const [regionId, setRegionId] = useState(REGIONS[0].id);

  // Guess the region once the page is in the browser (the time zone isn't known on the server).
  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the time zone only exists in the browser
    setRegionId(guessRegion(timeZone));
  }, []);

  const region = REGIONS.find((item) => item.id === regionId) ?? REGIONS[0];

  return (
    <div>
      <fieldset>
        <legend className="eyebrow">Where do you live?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {REGIONS.map((item) => (
            <label key={item.id} className="cursor-pointer">
              <input
                type="radio"
                name="region"
                value={item.id}
                checked={item.id === regionId}
                onChange={() => setRegionId(item.id)}
                className="peer sr-only"
              />
              <span
                className="inline-flex rounded-full border border-cocoa/15 bg-porcelain px-4 py-2 text-[0.9rem] text-cocoa transition
                hover:border-cocoa/35 peer-checked:border-clay-deep peer-checked:bg-clay-deep peer-checked:text-porcelain
                peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep"
              >
                {item.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* The two lists for the chosen region. */}
      <div aria-live="polite" className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="rounded-[1.5rem] bg-porcelain p-7 ring-1 ring-cocoa/5">
          <p className="eyebrow">Start with</p>
          <ul className="mt-4 space-y-1.5">
            {region.easy.map((food) => (
              <li key={food} className="display text-[1.25rem]">
                {food}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] bg-oat p-7">
          <p className="eyebrow">Then bring back</p>
          <ul className="mt-4 space-y-1.5">
            {region.bringBack.map((food) => (
              <li key={food} className="display text-[1.25rem]">
                {food}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

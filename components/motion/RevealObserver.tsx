"use client";
/*
  Scroll reveals for the whole site.

  Any element with a `data-reveal` attribute starts hidden and eases into view
  the first time it scrolls onto the screen. The look of the animation lives in
  globals.css; this file only decides *when* it happens.

  Why one watcher for the whole site, instead of wrapping every section?
  Pages stay plain server components. We just add `data-reveal` to the HTML.

  Safety nets:
  - The hiding only switches on once this script adds the "motion" class to <html>.
    If JavaScript fails, nothing is ever left invisible.
  - People who ask their phone for less motion see everything straight away.
*/
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  // The pathname changes when you move to another page, so we look again for new elements.
  const pathname = usePathname();

  useEffect(() => {
    const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersLessMotion) return;

    document.documentElement.classList.add("motion");

    // IntersectionObserver tells us when an element enters the screen.
    // rootMargin pulls the trigger line up a little, so things reveal just before you reach them.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target); // reveal once, then stop watching
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // Start watching every reveal element that isn't showing yet.
    function watchNewElements() {
      const elements = document.querySelectorAll("[data-reveal]:not([data-revealed])");
      elements.forEach((element) => observer.observe(element));
    }
    watchNewElements();

    // Some parts appear later without a page change (for example the check-in plan,
    // which replaces the questions). MutationObserver tells us when the page's
    // content changes, so those new parts get revealed too instead of staying hidden.
    const pageWatcher = new MutationObserver(watchNewElements);
    pageWatcher.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      pageWatcher.disconnect();
    };
  }, [pathname]);

  return null;
}

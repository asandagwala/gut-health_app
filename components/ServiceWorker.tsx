"use client";
/*
  Registers the service worker (public/sw.js).
  A service worker is a small script the browser keeps running in the
  background. We need it so that phones can receive reminder
  notifications even when the app is closed.
*/
import { useEffect } from "react";

export function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return; // older browsers: skip quietly
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Registration failing only affects reminders, so we don't bother the user.
    });
  }, []);
  return null;
}

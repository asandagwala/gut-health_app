"use client";
/*
  Connects the website to our Convex backend.
  If Convex isn't set up yet (no NEXT_PUBLIC_CONVEX_URL), we skip it, so
  the rest of the app (check-in, ferments, rituals) still works.
*/
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { CONVEX_URL, backendReady } from "@/lib/config";

// Created once for the whole app, outside the component, so it isn't rebuilt on every render.
const convex = backendReady ? new ConvexReactClient(CONVEX_URL) : null;

export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  if (!convex) return <>{children}</>;
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}

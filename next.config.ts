import type { NextConfig } from "next";

// We are in development when running `pnpm dev`.
const isDev = process.env.NODE_ENV !== "production";

// The Content Security Policy (CSP) is a list of places the browser is
// allowed to load things from. If someone ever manages to sneak a bad
// script into the page, the browser refuses to run it or to send data
// anywhere that isn't on this list.
const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js needs inline scripts. 'unsafe-eval' is only for fast refresh in dev.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // blob: lets us preview the photo someone picks before it is uploaded.
  "img-src 'self' blob: data:",
  "font-src 'self'",
  // Convex is our backend. In dev it may also run on this computer.
  `connect-src 'self' https://*.convex.cloud wss://*.convex.cloud${
    isDev ? " http://127.0.0.1:* ws://127.0.0.1:*" : ""
  }`,
  "worker-src 'self'",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // The app was reorganised into five tabs on 12 December 2026. These send old addresses
  // (bookmarks, links people shared) to the new pages instead of a "not found" page.
  async redirects() {
    return [
      { source: "/check-in", destination: "/setup", permanent: true },
      { source: "/rebuild", destination: "/plan", permanent: true },
      { source: "/two-weeks", destination: "/plan", permanent: true },
      { source: "/kitchen", destination: "/meals", permanent: true },
      { source: "/rituals", destination: "/habits", permanent: true },
      { source: "/ferments", destination: "/meals#ferments", permanent: true },
      // "How it works" moved back onto the home page.
      { source: "/learn", destination: "/#fodmap", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          // Stops other sites from showing our app inside a frame (click-jacking).
          { key: "X-Frame-Options", value: "DENY" },
          // Makes the browser trust our file types instead of guessing.
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Only our own pages may use the camera. Nothing may use the mic or location.
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // The service worker must never be cached, or reminder fixes won't reach phones.
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;

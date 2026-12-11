"use client";
/*
  App navigation.
  - On phones: a slim header with the wordmark, plus a tab bar at the bottom
    (where thumbs reach easily), like a native app.
  - On larger screens: the same five links sit in the header and the tab bar hides.
*/
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";
import { BRAND } from "@/lib/brand";

// Five tabs with plain names, like a fitness app: what's happening today, a daily log,
// your plan, food ideas, and everything else. Each name says exactly where it leads.
const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Today", icon: "today" },
  { href: "/diary", label: "Diary", icon: "book" },
  { href: "/plan", label: "Plan", icon: "sprout" },
  { href: "/meals", label: "Meals", icon: "bowl" },
  { href: "/more", label: "More", icon: "dots" },
];

// Pages that live inside a tab, so that tab stays lit while you're on them.
const BELONGS_TO: Record<string, string> = {
  "/ferments": "/meals",
  "/reminders": "/more",
  "/habits": "/more",
  "/learn": "/more",
  "/setup": "/more",
};

// A link is "active" if we're on that page or one inside it.
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (pathname === href || pathname.startsWith(href + "/")) return true;
  // A page inside a tab (for example a ferment recipe inside Meals).
  return Object.entries(BELONGS_TO).some(
    ([inner, tab]) => tab === href && (pathname === inner || pathname.startsWith(inner + "/")),
  );
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-linen/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="display text-[1.7rem] leading-none text-cocoa" aria-label={`${BRAND.name} home`}>
          belly<span className="text-clay">.</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className="text-[0.95rem] font-medium text-cocoa-soft transition-colors hover:text-cocoa aria-[current=page]:text-cocoa"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-30 rounded-[1.6rem] glass md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {LINKS.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 min-h-14 justify-center py-2 text-[0.75rem] transition-colors ${
                  active ? "text-cocoa" : "text-cocoa-soft"
                }`}
              >
                <Icon name={link.icon} className="h-[1.35rem] w-[1.35rem]" />
                {link.label}
                {/* A tiny clay dot under the current tab */}
                <span className={`h-1 w-1 rounded-full ${active ? "bg-clay" : "bg-transparent"}`} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

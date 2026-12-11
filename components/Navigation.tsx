"use client";
/*
  Site navigation.
  - On phones: a slim header with the wordmark and a bell, plus a tab bar
    at the bottom (where thumbs reach easily), like a native app.
  - On larger screens: the links sit in the header and the tab bar hides.
*/
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";
import { BRAND } from "@/lib/brand";

// "Two weeks" (the settle-then-welcome-back method) is the heart of the app, so it sits
// second. Rituals moved out of the tab bar to make room (five tabs is the most a phone
// bar can hold comfortably); it is still linked from the home page and the footer.
const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Today", icon: "today" },
  { href: "/two-weeks", label: "Two weeks", icon: "calendar" },
  { href: "/check-in", label: "Check-in", icon: "leaf" },
  { href: "/ferments", label: "Ferments", icon: "jar" },
  { href: "/kitchen", label: "Kitchen", icon: "camera" },
];

// A link is "active" if we're on that page or one inside it.
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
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
                  className="text-[0.8rem] uppercase tracking-[0.18em] text-cocoa-soft transition-colors hover:text-cocoa aria-[current=page]:text-cocoa"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/reminders"
          aria-label="Reminders"
          aria-current={isActive(pathname, "/reminders") ? "page" : undefined}
          className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/15 text-cocoa transition hover:bg-oat aria-[current=page]:bg-oat"
        >
          <Icon name="bell" />
        </Link>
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
                className={`flex flex-col items-center gap-1 py-2.5 text-[0.66rem] tracking-wide transition-colors ${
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

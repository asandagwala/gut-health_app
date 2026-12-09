/*
  Small building blocks reused across pages, so every page looks the same.
*/
import Link from "next/link";
import { Icon } from "./Icon";

// The main call-to-action button, as a link.
export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "quiet" | "onDark"; // onDark: an outline button for photos and dark backgrounds
}) {
  let styles = "border border-cocoa/20 text-cocoa hover:bg-oat";
  if (variant === "solid") styles = "bg-clay-deep text-porcelain hover:bg-cocoa";
  if (variant === "onDark") styles = "border border-porcelain/50 text-porcelain hover:bg-porcelain/15";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${styles}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4" />
    </Link>
  );
}

// A page title block: small label, large serif title, and an optional intro.
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="rise max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display mt-4 text-[2.6rem] text-cocoa md:text-[3.6rem]">{title}</h1>
      {children ? <div className="mt-5 text-[1.05rem] text-cocoa-soft">{children}</div> : null}
    </div>
  );
}

// A thin divider with a small diamond in the middle, like the font sheet reference.
export function Ornament() {
  return (
    <div className="flex items-center gap-4 text-clay" aria-hidden="true">
      <span className="h-px flex-1 bg-cocoa/15" />
      <svg viewBox="0 0 12 12" className="h-3 w-3">
        <path d="M6 0 7.2 4.8 12 6 7.2 7.2 6 12 4.8 7.2 0 6 4.8 4.8Z" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-cocoa/15" />
    </div>
  );
}

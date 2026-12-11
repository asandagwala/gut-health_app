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
      className={`inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-colors ${styles}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4" />
    </Link>
  );
}

// A page title block: a large serif title and an optional intro.
// There is no small label above the title: the title should say where you are on its own.
export function PageIntro({
  title,
  children,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="rise max-w-2xl">
      <h1 className="display text-[2.6rem] text-cocoa md:text-[3.6rem]">{title}</h1>
      {children ? <div className="mt-5 text-[1.05rem] text-cocoa-soft">{children}</div> : null}
    </div>
  );
}

// The title at the top of an app screen (Today, Diary, Plan, Meals, More).
// Smaller than PageIntro on purpose: on everyday screens the content matters more than the heading.
export function ScreenTitle({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="rise">
      <h1 className="display text-[2.2rem] leading-tight text-cocoa md:text-[2.8rem]">{title}</h1>
      {children ? <div className="mt-2 max-w-xl text-cocoa-soft">{children}</div> : null}
    </div>
  );
}

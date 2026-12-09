import { ButtonLink } from "@/components/ui";

// Shown for any address that doesn't exist.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="display mt-4 text-[2.6rem]">This page wandered off for a snack.</h1>
      <p className="mt-4 text-cocoa-soft">Let&apos;s get you back to somewhere calm.</p>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/">Back to today</ButtonLink>
      </div>
    </div>
  );
}

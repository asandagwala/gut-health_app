/*
  A selectable card for the check-in. Underneath it's a real radio button or
  checkbox, so it works with keyboards and screen readers. We hide the default
  circle or box and style the card instead.

  When chosen, the card warms up and a small tick appears in the corner.
*/
import { Icon } from "./Icon";

export function OptionCard({
  type,
  name,
  label,
  hint,
  checked,
  onChange,
  size = "regular",
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: () => void;
  size?: "regular" | "compact";
}) {
  return (
    <label className="group block h-full cursor-pointer">
      <input type={type} name={name} value={label} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`relative flex h-full flex-col justify-between rounded-[1.25rem] border bg-porcelain transition duration-300
        ${size === "compact" ? "px-4 py-3.5" : "p-4 md:p-5"} ${hint ? "min-h-[7.5rem]" : ""}
        border-cocoa/10 hover:-translate-y-0.5 hover:border-cocoa/30
        peer-checked:border-clay-deep peer-checked:bg-blush
        peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep`}
      >
        <span className={`pr-8 ${size === "compact" ? "text-[0.98rem]" : "display text-[1.15rem] leading-tight md:text-[1.3rem]"}`}>{label}</span>
        {hint ? <span className="mt-2 text-[0.85rem] text-cocoa-soft">{hint}</span> : null}

        {/* The tick: an empty ring until chosen, then filled. */}
        <span
          aria-hidden="true"
          className={`absolute right-4 top-4 grid h-6 w-6 place-items-center rounded-full border transition duration-300 ${
            checked ? "scale-100 border-clay-deep bg-clay-deep text-porcelain" : "scale-90 border-cocoa/20 text-transparent"
          }`}
        >
          <Icon name="check" className="h-3.5 w-3.5" />
        </span>
      </span>
    </label>
  );
}

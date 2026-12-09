/*
  A selectable "chip". Underneath it's a real radio button or checkbox,
  so it works with keyboards and screen readers. We just hide the default
  circle/box and style the label instead.
*/
export function Chip({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} value={label} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className="inline-flex items-center rounded-full border border-cocoa/15 bg-porcelain px-4 py-2.5 text-[0.95rem] text-cocoa transition
        hover:border-cocoa/35 peer-checked:border-clay-deep peer-checked:bg-clay-deep peer-checked:text-porcelain
        peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep"
      >
        {label}
      </span>
    </label>
  );
}

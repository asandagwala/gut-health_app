/*
  A small set of hand-drawn line icons.
  They are inline SVGs, so they load instantly and take the text colour.
  aria-hidden hides them from screen readers, because the text next to
  each icon already says what it means.
*/
export type IconName = "today" | "leaf" | "camera" | "jar" | "sun" | "bell" | "arrow" | "close" | "check" | "sprout";

const PATHS: Record<IconName, React.ReactNode> = {
  today: (
    <>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M6.5 10v9h11v-9" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" />
      <path d="M5 19 13 11" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5h3.5L9 6h6l1.5 2.5H20V18H4Z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  jar: (
    <>
      <path d="M8 4h8M8.5 4v2.5C6.5 7.5 6 9 6 11v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7c0-2-.5-3.5-2.5-4.5V4" />
      <path d="M6 13h12" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M6 18l1.4-1.4M16.6 7.4 18 6" />
    </>
  ),
  bell: (
    <>
      <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  // A seedling: used for Rebuild, because the gut grows back slowly, like a plant.
  sprout: (
    <>
      <path d="M12 20v-8" />
      <path d="M12 12c0-3.5-2.5-6-6.5-6 0 3.5 2.5 6 6.5 6Z" />
      <path d="M12 14c0-3 2.2-5.5 6.5-5.5 0 3-2.2 5.5-6.5 5.5Z" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

/*
  The gut-shaped plate with labels, inspired by the "Gut foods" diagram in the mood board.
  We drew our own labels so they match our fonts and carry no one else's branding.

  How it is built:
  - One SVG drawing, 830 units wide (from -15 to 815) and 600 tall. The photo sits in the middle
    (x 187 to 612), with room on both sides for the labels.
  - Each label has a dot on the food and a thin line out to its name.
  - The lines draw themselves when the plate scrolls into view (see .plate-line in globals.css).
    `pathLength={1}` tells the browser to treat every line as 1 unit long, which makes
    the drawing effect easy to animate.
*/

type Label = {
  name: string;
  dot: [number, number]; // where the food is, in drawing units
  labelY: number; // how high the name sits
  side: "left" | "right";
};

// Positions measured from the photo (425 by 580), shifted right by 187 and down by 10.
const LABELS: Label[] = [
  { name: "Yoghurt", dot: [237, 210], labelY: 180, side: "left" },
  { name: "Kimchi", dot: [347, 345], labelY: 300, side: "left" },
  { name: "Kiwi", dot: [207, 440], labelY: 420, side: "left" },
  { name: "Chia seeds", dot: [232, 495], labelY: 500, side: "left" },
  { name: "Oats", dot: [320, 565], labelY: 575, side: "left" },
  { name: "Ginger", dot: [465, 105], labelY: 60, side: "right" },
  { name: "Banana", dot: [372, 165], labelY: 140, side: "right" },
  { name: "Blueberries", dot: [527, 200], labelY: 220, side: "right" },
  { name: "Raspberries", dot: [547, 290], labelY: 300, side: "right" },
  { name: "Papaya", dot: [517, 395], labelY: 400, side: "right" },
  { name: "Pomegranate", dot: [440, 512], labelY: 500, side: "right" },
];

export function GutPlate() {
  return (
    <div data-reveal="fade" className="relative mx-auto w-full max-w-[44rem]">
      <svg viewBox="-15 0 830 600" className="h-auto w-full" role="img" aria-labelledby="plate-title">
        <title id="plate-title">
          A plate shaped like a stomach, holding yoghurt, kimchi, kiwi, chia seeds, oats, ginger, banana,
          blueberries, raspberries, papaya and pomegranate.
        </title>
        {/* Feathered edges: the mask is a white box, blurred, so the photo fades softly into the page
            instead of showing a hard rectangle. (In a mask, white shows and black hides.) */}
        <defs>
          <filter id="plate-feather" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="plate-mask">
            <rect x="207" y="26" width="385" height="548" rx="40" fill="white" filter="url(#plate-feather)" />
          </mask>
        </defs>
        {/* The photo. This copy has the page colour baked into its white background, which gets it close;
            the feathered mask does the rest. */}
        <image href="/images/gut-plate-linen.jpg" x="187" y="10" width="425" height="580" mask="url(#plate-mask)" />

        {LABELS.map((label, i) => {
          const [dotX, dotY] = label.dot;
          // The line leaves the label, runs flat, then bends towards the food.
          const textX = label.side === "left" ? 160 : 640;
          const elbowX = label.side === "left" ? 175 : 625;
          const delay = { "--delay": `${300 + i * 110}ms` } as React.CSSProperties;
          return (
            <g key={label.name} aria-hidden="true">
              <polyline
                className="plate-line"
                pathLength={1}
                points={`${elbowX},${label.labelY} ${label.side === "left" ? elbowX + 12 : elbowX - 12},${label.labelY} ${dotX},${dotY}`}
                fill="none"
                stroke="#9c4526"
                strokeWidth="1.2"
                style={delay}
              />
              <circle className="plate-dot" cx={dotX} cy={dotY} r="4.5" fill="#fcfaf6" stroke="#9c4526" strokeWidth="1.5" style={delay} />
              <text
                className="plate-label"
                x={textX}
                y={label.labelY + 9}
                textAnchor={label.side === "left" ? "end" : "start"}
                fontFamily="var(--font-display)"
                fontStyle="italic"
                fontSize="29"
                fill="#3e2f25"
                style={delay}
              >
                {label.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

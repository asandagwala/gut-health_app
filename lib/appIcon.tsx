/*
  Draws the app icon: a clay arch (the same shape as the home page image)
  with a small sun rising inside it, on a linen background.
  It's drawn with code, so there are no image files to manage, and it
  is crisp at every size.
*/
import { ImageResponse } from "next/og";

export function renderAppIcon(size: number) {
  const archWidth = size * 0.5;
  const archHeight = size * 0.6;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f1ea",
        }}
      >
        <div
          style={{
            width: archWidth,
            height: archHeight,
            background: "#b48a6b",
            borderRadius: `${archWidth}px ${archWidth}px ${size * 0.05}px ${size * 0.05}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: archWidth * 0.36,
              height: archWidth * 0.36,
              borderRadius: "999px",
              background: "#fcfaf6",
            }}
          />
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}

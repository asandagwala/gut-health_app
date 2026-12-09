// The small icon in the browser tab. Next.js finds this file by its name.
import { renderAppIcon } from "@/lib/appIcon";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return renderAppIcon(64);
}

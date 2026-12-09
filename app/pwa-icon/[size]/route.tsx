/*
  Serves the app icon at /pwa-icon/192, /pwa-icon/512, etc.
  Phones use these when the app is added to the home screen.
*/
import { renderAppIcon } from "@/lib/appIcon";

const ALLOWED_SIZES = [96, 180, 192, 512];

export function generateStaticParams() {
  return ALLOWED_SIZES.map((size) => ({ size: String(size) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  const pixels = Number(size);
  // Only draw sizes we expect, so nobody can ask us to draw a giant image.
  if (!ALLOWED_SIZES.includes(pixels)) return new Response("Not found", { status: 404 });
  return renderAppIcon(pixels);
}

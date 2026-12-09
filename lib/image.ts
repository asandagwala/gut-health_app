/*
  Shrinks a photo in the browser before upload.
  Phone photos can be 5 MB or more. Making them smaller first means:
  - faster uploads on mobile data
  - lower costs for the AI
  - no hidden location data (redrawing the photo on a canvas drops the
    EXIF data, which can include where the photo was taken)
*/
const MAX_SIDE = 1024; // pixels on the longest side. Plenty for recognising food.

export async function shrinkPhoto(file: File): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  const bitmap = await createImageBitmap(file);

  // Work out the new size, keeping the shape of the photo.
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas not supported");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  // Save as a JPEG at 80% quality.
  const blob: Blob = await new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not compress photo"))), "image/jpeg", 0.8),
  );

  // Convert to base64 text so it can travel inside a normal request.
  const dataUrl: string = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  const base64 = dataUrl.split(",")[1] ?? "";

  return { base64, mimeType: "image/jpeg", previewUrl: URL.createObjectURL(blob) };
}

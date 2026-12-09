"use client";
/*
  The photo part of the Kitchen page.
  1. The person picks or takes a photo.
  2. We shrink it in the browser (lib/image.ts).
  3. We send it to Convex (convex/scan.ts), which asks Gemini.
  4. We show the ideas that come back.
*/
import { useState } from "react";
import { useAction } from "convex/react";
import { ConvexError } from "convex/values";
import { api } from "@/convex/_generated/api";
import type { ScanResult } from "@/convex/scan";
import { Icon } from "@/components/Icon";
import { shrinkPhoto } from "@/lib/image";
import { getDeviceId, loadProfile } from "@/lib/storage";

type Status = "idle" | "ready" | "reading" | "done" | "error";

// Rotating messages while we wait, so the wait feels shorter.
const WAITING_LINES = ["Opening the fridge door...", "Admiring your vegetables...", "Thinking about lunch..."];

export function KitchenScan() {
  const analyse = useAction(api.scan.analyse);

  const [status, setStatus] = useState<Status>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [photo, setPhoto] = useState<{ base64: string; mimeType: string } | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");
  const [waitingLine, setWaitingLine] = useState(WAITING_LINES[0]);

  async function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("That file isn't a photo. Please choose an image.");
      setStatus("error");
      return;
    }
    try {
      const shrunk = await shrinkPhoto(file);
      if (preview) URL.revokeObjectURL(preview); // free the memory of the old preview
      setPreview(shrunk.previewUrl);
      setPhoto({ base64: shrunk.base64, mimeType: shrunk.mimeType });
      setResult(null);
      setError("");
      setStatus("ready");
    } catch {
      setError("We couldn't open that photo. Please try a different one.");
      setStatus("error");
    }
  }

  async function onRead() {
    if (!photo) return;
    setStatus("reading");
    // Change the waiting message every two seconds.
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % WAITING_LINES.length;
      setWaitingLine(WAITING_LINES[i]);
    }, 2000);

    try {
      const focus = loadProfile()?.symptoms ?? [];
      const answer = await analyse({
        imageBase64: photo.base64,
        mimeType: photo.mimeType,
        deviceId: getDeviceId(),
        focus,
      });
      setResult(answer);
      setStatus("done");
    } catch (err) {
      // ConvexError messages were written for people, so we can show them.
      const message =
        err instanceof ConvexError && typeof err.data === "string"
          ? err.data
          : "Something went wrong. Please try again in a moment.";
      setError(message);
      setStatus("error");
    } finally {
      clearInterval(timer);
    }
  }

  return (
    <div className="space-y-10">
      {/* Photo picker */}
      <div className="overflow-hidden rounded-[1.75rem] bg-porcelain ring-1 ring-cocoa/5">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- a local preview, not a file Next.js can optimise
          <img src={preview} alt="Your kitchen photo" className="max-h-[26rem] w-full object-cover" />
        ) : (
          <div className="grid place-items-center gap-3 px-6 py-16 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-oat text-clay-deep">
              <Icon name="camera" className="h-7 w-7" />
            </span>
            <p className="display text-[1.5rem]">Open the fridge and say cheese</p>
            <p className="max-w-sm text-sm text-cocoa-soft">Good light helps. Your photo is analysed once and never saved.</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-cocoa/10 p-5">
          {/* capture="environment" opens the back camera on phones. On computers it opens a file picker.
              We leave HEIC out on purpose: iPhones then convert their photos to JPEG for us. */}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            onChange={onPick}
            className="sr-only"
            id="kitchen-photo"
          />
          <label
            htmlFor="kitchen-photo"
            className="cursor-pointer rounded-full border border-cocoa/20 px-6 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-cocoa transition hover:bg-oat"
          >
            {preview ? "Choose another photo" : "Take or choose a photo"}
          </label>
          {photo && (
            <button
              type="button"
              onClick={onRead}
              disabled={status === "reading"}
              className="rounded-full bg-clay-deep px-6 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-porcelain transition hover:bg-cocoa disabled:opacity-50"
            >
              {status === "reading" ? "Reading..." : "Suggest some meals"}
            </button>
          )}
        </div>
      </div>

      {/* Status messages are announced by screen readers (aria-live). */}
      <div aria-live="polite">
        {status === "reading" && <p className="display text-center text-[1.4rem] italic text-cocoa-soft">{waitingLine}</p>}
        {status === "error" && <p className="rounded-[1.25rem] bg-blush p-5 text-center">{error}</p>}
      </div>

      {status === "done" && result && <ScanAnswer result={result} />}
    </div>
  );
}

function ScanAnswer({ result }: { result: ScanResult }) {
  return (
    <div className="rise space-y-12">
      {result.note && <p className="display text-[1.4rem] italic">{result.note}</p>}

      {result.seen.length > 0 && (
        <section aria-labelledby="seen-title">
          <h2 id="seen-title" className="eyebrow">
            We spotted
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {result.seen.map((food) => (
              <li key={food} className="rounded-full bg-oat px-4 py-2 text-sm">
                {food}
              </li>
            ))}
          </ul>
        </section>
      )}

      {result.ideas.length > 0 && (
        <section aria-labelledby="ideas-title">
          <h2 id="ideas-title" className="display text-[2rem]">
            Ideas from what you have
          </h2>
          <ul className="mt-6 space-y-5">
            {result.ideas.map((idea, index) => (
              <li key={idea.title} className="rounded-[1.5rem] bg-porcelain p-6 ring-1 ring-cocoa/5 md:p-8">
                <span className="display text-[1.1rem] italic text-clay">0{index + 1}</span>
                <h3 className="display mt-1 text-[1.6rem]">{idea.title}</h3>
                <p className="mt-2 text-cocoa-soft">{idea.why}</p>
                {idea.uses.length > 0 && (
                  <p className="mt-4 text-sm">
                    <span className="eyebrow mr-2">Uses</span>
                    {idea.uses.join(", ")}
                  </p>
                )}
                {idea.steps.length > 0 && (
                  <ol className="mt-4 list-decimal space-y-1.5 pl-5 marker:text-clay">
                    {idea.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {result.addNext.length > 0 && (
        <section className="rounded-[1.5rem] bg-oat p-6 md:p-8" aria-labelledby="next-title">
          <h2 id="next-title" className="display text-[1.7rem]">
            Add to your next shop
          </h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {result.addNext.map((item) => (
              <li key={item.food}>
                <h3 className="display text-[1.2rem]">{item.food}</h3>
                <p className="mt-1 text-sm text-cocoa-soft">{item.why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-center text-xs text-cocoa-soft">
        These ideas come from AI and can get things wrong. Check labels if you have allergies.
      </p>
    </div>
  );
}

"use client";
/*
  The ideas part of the Kitchen page. People share their food in one of two ways:
  - A photo: we shrink it in the browser (lib/image.ts) and send it to Convex.
  - A typed list: for when a photo isn't handy, or the camera can't see inside the containers.
  Either way, Convex (convex/scan.ts) asks Gemini, and we show the ideas that come back.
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
type Mode = "photo" | "list";

// The longest list someone can type. The server cuts at the same length (MAX_LIST_LENGTH in convex/scan.ts).
const MAX_LIST_LENGTH = 600;

// Rotating messages while we wait, so the wait feels shorter.
const WAITING_LINES = ["Opening the fridge door...", "Admiring your vegetables...", "Thinking about lunch..."];

export function KitchenScan() {
  const analyse = useAction(api.scan.analyse);
  const fromList = useAction(api.scan.fromList);

  const [mode, setMode] = useState<Mode>("photo");
  const [foods, setFoods] = useState("");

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

  // Switching between photo and list clears any old answer or error, so nothing looks mixed up.
  function chooseMode(next: Mode) {
    setMode(next);
    setResult(null);
    setError("");
    setStatus(next === "photo" && photo ? "ready" : "idle");
  }

  // Shared by both ways in: shows the waiting lines, asks Convex, and shows the answer or a calm error.
  async function getIdeas(ask: () => Promise<ScanResult>) {
    setStatus("reading");
    // Change the waiting message every two seconds.
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % WAITING_LINES.length;
      setWaitingLine(WAITING_LINES[i]);
    }, 2000);

    try {
      const answer = await ask();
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

  function onReadPhoto() {
    if (!photo) return;
    getIdeas(() =>
      analyse({
        imageBase64: photo.base64,
        mimeType: photo.mimeType,
        deviceId: getDeviceId(),
        focus: loadProfile()?.symptoms ?? [],
      }),
    );
  }

  function onReadList(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stay on the page instead of reloading it
    if (foods.trim().length === 0) {
      setError("Please type a few foods you have, separated by commas.");
      setStatus("error");
      return;
    }
    getIdeas(() =>
      fromList({
        foods: foods.slice(0, MAX_LIST_LENGTH),
        deviceId: getDeviceId(),
        focus: loadProfile()?.symptoms ?? [],
      }),
    );
  }

  return (
    <div className="space-y-10">
      {/* Two ways in. A real radio group, so keyboards and screen readers understand the choice. */}
      <fieldset>
        <legend className="label">How would you like to share your food?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              { id: "photo", text: "Take a photo" },
              { id: "list", text: "Type it in" },
            ] as const
          ).map((option) => (
            <label key={option.id} className="cursor-pointer">
              <input
                type="radio"
                name="kitchen-mode"
                value={option.id}
                checked={mode === option.id}
                onChange={() => chooseMode(option.id)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-cocoa/15 bg-porcelain px-5 py-2.5 text-[0.95rem] text-cocoa transition peer-checked:border-clay-deep peer-checked:bg-clay-deep peer-checked:text-porcelain peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-deep">
                {option.text}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {mode === "list" ? (
        <form onSubmit={onReadList} className="rounded-[1.75rem] bg-porcelain p-6 ring-1 ring-cocoa/5 md:p-8">
          <label htmlFor="kitchen-foods" className="display block text-[1.5rem]">
            What&apos;s in your fridge?
          </label>
          <p id="kitchen-foods-hint" className="mt-1 text-sm text-cocoa-soft">
            Separate foods with commas, for example: eggs, spinach, plain yoghurt, rice, half an onion.
          </p>
          <textarea
            id="kitchen-foods"
            aria-describedby="kitchen-foods-hint"
            value={foods}
            onChange={(event) => setFoods(event.target.value)}
            maxLength={MAX_LIST_LENGTH}
            rows={4}
            autoComplete="off"
            className="mt-4 w-full resize-y rounded-[1rem] border border-cocoa/15 bg-linen px-4 py-3 text-cocoa placeholder:text-cocoa-soft/70 focus:border-clay-deep"
          />
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={status === "reading"}
              className="rounded-full bg-clay-deep px-6 py-3.5 text-[0.95rem] font-medium text-porcelain transition hover:bg-cocoa disabled:opacity-50"
            >
              {status === "reading" ? "Thinking..." : "Suggest some meals"}
            </button>
          </div>
        </form>
      ) : (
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
              className="cursor-pointer rounded-full border border-cocoa/20 px-6 py-3.5 text-[0.95rem] font-medium text-cocoa transition hover:bg-oat"
            >
              {preview ? "Choose another photo" : "Take or choose a photo"}
            </label>
            {photo && (
              <button
                type="button"
                onClick={onReadPhoto}
                disabled={status === "reading"}
                className="rounded-full bg-clay-deep px-6 py-3.5 text-[0.95rem] font-medium text-porcelain transition hover:bg-cocoa disabled:opacity-50"
              >
                {status === "reading" ? "Reading..." : "Suggest some meals"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Status messages are announced by screen readers (aria-live). */}
      <div aria-live="polite">
        {status === "reading" && <p className="display text-center text-[1.4rem] italic text-cocoa-soft">{waitingLine}</p>}
        {status === "error" && <p className="rounded-[1.25rem] bg-blush p-5 text-center">{error}</p>}
      </div>

      {status === "done" && result && <ScanAnswer result={result} fromPhoto={mode === "photo"} />}
    </div>
  );
}

function ScanAnswer({ result, fromPhoto }: { result: ScanResult; fromPhoto: boolean }) {
  return (
    <div className="rise space-y-12">
      {result.note && <p className="display text-[1.4rem] italic">{result.note}</p>}

      {result.seen.length > 0 && (
        <section aria-labelledby="seen-title">
          <h2 id="seen-title" className="label">
            {fromPhoto ? "We spotted" : "From your list"}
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
            {result.ideas.map((idea) => (
              <li key={idea.title} className="rounded-[1.5rem] bg-porcelain p-6 ring-1 ring-cocoa/5 md:p-8">
                <h3 className="display text-[1.6rem]">{idea.title}</h3>
                <p className="mt-2 text-cocoa-soft">{idea.why}</p>
                {idea.uses.length > 0 && (
                  <p className="mt-4 text-sm">
                    <span className="label mr-2">Uses</span>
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

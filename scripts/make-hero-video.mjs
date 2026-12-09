/*
  Makes the home page video with Google's Veo video model.

  Why a script you run yourself: it uses your own Google AI Studio key, and the
  key should never be pasted into chat or saved in the code. The script reads it
  from your terminal session only, and never prints it.

  How to run (from the project folder):
    read -s GEMINI_API_KEY && export GEMINI_API_KEY   # paste your key, press Enter (nothing shows)
    pnpm video:hero                                   # makes the kombucha clip, wide and tall
    pnpm video:hero kefir tall                        # or pick a scene and a shape

  Scenes: kombucha (default), kefir, gingerbeer
  Shapes: wide (16:9, for computers), tall (9:16, for phones), both (default)

  The finished clips are saved in video-drafts/ (not committed to git), so we can
  look at them first and only use the good ones.

  Cost: Veo is a paid feature on Google AI Studio, charged per second of video.
  Each run makes one clip per shape, so check your billing page before running it
  many times.
*/
import { mkdir, writeFile } from "node:fs/promises";

const API = "https://generativelanguage.googleapis.com/v1beta";

// What we never want to see in the clip.
const AVOID =
  "beer, pint glass, bar, alcohol, bottle labels, logos, brand names, text, watermarks, people, hands, faces, neon colours, cartoon, CGI look";

// The look shared by every scene, so the clips feel like the rest of the site:
// warm, calm, natural light, muted terracotta and sage tones.
const STYLE =
  "Editorial food film. Soft natural morning light from a window. Warm, muted palette of linen, terracotta and sage green. Shallow depth of field, slow motion, gentle camera push-in. Photorealistic, calm and luxurious.";

// One description per scene. Each shows a drink that is clearly homemade and fermented.
const SCENES = {
  kombucha:
    "Close-up of a large glass jar of homemade kombucha on a linen cloth on a wooden kitchen counter. A pale, round SCOBY culture floats at the top of the amber tea. The lively, fizzy kombucha foams up and slowly overflows, running down the side of the jar onto the linen. Slices of fresh ginger and lemon rest beside the jar.",
  kefir:
    "Close-up of a glass jar of homemade water kefir on a wooden kitchen counter, with translucent kefir grains settled at the bottom and a slice of lemon and a few raisins in the golden liquid. Tiny bubbles rise fast and the fizzy kefir foams up and gently overflows, running down the outside of the jar.",
  gingerbeer:
    "Close-up of a swing-top glass bottle of cloudy homemade ginger beer being opened on a wooden kitchen counter. The cap lifts and pale golden foam rises out of the neck and runs down the bottle. Fresh ginger root and a halved lemon sit beside it.",
};

const SHAPES = { wide: "16:9", tall: "9:16" };

// Read the scene and shape from the command, with sensible defaults.
const sceneName = process.argv[2] || "kombucha";
const shapeName = process.argv[3] || "both";

const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error("No key found. First run:  read -s GEMINI_API_KEY && export GEMINI_API_KEY");
  process.exit(1);
}
if (!SCENES[sceneName]) {
  console.error(`Unknown scene "${sceneName}". Choose one of: ${Object.keys(SCENES).join(", ")}`);
  process.exit(1);
}
const shapes = shapeName === "both" ? ["wide", "tall"] : [shapeName];
for (const shape of shapes) {
  if (!SHAPES[shape]) {
    console.error(`Unknown shape "${shape}". Choose wide, tall or both.`);
    process.exit(1);
  }
}

// The key goes in a header, never in the web address, so it doesn't end up in logs.
function headers() {
  return { "x-goog-api-key": key, "Content-Type": "application/json" };
}

// Find the newest Veo model this key can use, so the script keeps working when Google adds new versions.
// You can also choose one yourself: VEO_MODEL=veo-3.0-generate-001 pnpm video:hero
async function pickModel() {
  if (process.env.VEO_MODEL) return process.env.VEO_MODEL;
  const response = await fetch(`${API}/models?pageSize=1000`, { headers: headers() });
  if (!response.ok) throw new Error(`Could not list models (${response.status}). Is the key right?`);
  const data = await response.json();
  const veoModels = (data.models || [])
    .filter((model) => model.name.includes("veo"))
    .filter((model) => (model.supportedGenerationMethods || []).includes("predictLongRunning"))
    .map((model) => model.name.replace("models/", ""))
    .filter((name) => !name.includes("fast")) // the "fast" versions look less polished
    .sort()
    .reverse(); // newest version numbers first
  if (veoModels.length === 0) {
    throw new Error("This key has no Veo model available. Video generation may need billing turned on in Google AI Studio.");
  }
  return veoModels[0];
}

function wait(seconds) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

// Ask Veo for one clip, wait until it's ready, then save it.
async function makeClip(model, shape) {
  const prompt = `${SCENES[sceneName]} ${STYLE}`;
  console.log(`\nMaking the ${shape} ${sceneName} clip with ${model}...`);

  const start = await fetch(`${API}/models/${model}:predictLongRunning`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      instances: [{ prompt }],
      parameters: { aspectRatio: SHAPES[shape], negativePrompt: AVOID },
    }),
  });
  if (!start.ok) {
    throw new Error(`Veo said no (${start.status}): ${await start.text()}`);
  }
  let operation = await start.json();

  // Video takes a minute or more. Check every 10 seconds.
  while (!operation.done) {
    process.stdout.write(".");
    await wait(10);
    const check = await fetch(`${API}/${operation.name}`, { headers: headers() });
    if (!check.ok) throw new Error(`Lost track of the clip (${check.status}).`);
    operation = await check.json();
  }
  if (operation.error) throw new Error(`Veo could not make it: ${operation.error.message}`);

  const samples = operation.response?.generateVideoResponse?.generatedSamples || [];
  const videoUri = samples[0]?.video?.uri;
  if (!videoUri) {
    throw new Error("Veo finished but sent no video. It may have been blocked by a safety filter; try another scene.");
  }

  const download = await fetch(videoUri, { headers: { "x-goog-api-key": key } });
  if (!download.ok) throw new Error(`Could not download the clip (${download.status}).`);
  const bytes = Buffer.from(await download.arrayBuffer());

  await mkdir("video-drafts", { recursive: true });
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  const file = `video-drafts/${sceneName}-${shape}-${stamp}.mp4`;
  await writeFile(file, bytes);
  console.log(`\nSaved ${file} (${(bytes.length / 1_000_000).toFixed(1)} MB)`);
}

try {
  const model = await pickModel();
  for (const shape of shapes) {
    await makeClip(model, shape);
  }
  console.log("\nDone. Tell Claude the clips are in video-drafts/ and it will take it from there.");
} catch (error) {
  console.error(`\n${error.message}`);
  process.exit(1);
}

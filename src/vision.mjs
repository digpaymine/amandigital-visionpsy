// VisionPsy2 on-device reader via the QVAC SDK.
// The screenshot never leaves the device: inference is local (GGUF + mmproj).
// Settings follow the official qvac-visionpsy2 README for @qvac/sdk 0.24.0:
// greedy decoding, thinking off, image before text.
import { resolve } from "node:path";
import { existsSync } from "node:fs";

export const MODEL = {
  name: "VisionPsy2-490M",
  lm: "models/VisionPsy2-490M-q4_k_m-imat.gguf",
  mmproj: "models/mmproj-VisionPsy2-490M-q8.gguf",
  source: "qvac/VisionPsy2-490M-GGUF (Hugging Face, Apache 2.0)",
};

export const PROMPT = [
  "This is a screenshot of a chat or SMS message.",
  "Transcribe ALL visible text exactly as written, line by line, including sender name, links and numbers.",
  "Do not translate. Do not add commentary. Do not invent text that is not visible.",
  "If part of the text is blurry or cut off, write [tidak terbaca] for that part.",
].join(" ");

export async function transcribe(imagePath, { device = "cpu" } = {}) {
  for (const f of [MODEL.lm, MODEL.mmproj]) {
    if (!existsSync(resolve(f))) {
      throw new Error(`Model file missing: ${f}\nRun: bash scripts/download-model.sh`);
    }
  }
  const { loadModel, completion, unloadModel, VERBOSITY } = await import("@qvac/sdk");
  const modelId = await loadModel({
    modelSrc: resolve(MODEL.lm),
    modelType: "llamacpp-completion",
    modelConfig: {
      projectionModelSrc: resolve(MODEL.mmproj),
      device,
      ctx_size: 8192,
      "image-min-tokens": 64,
      "image-max-tokens": 16384,
      "image-max-megapixels": 1000,
      image_tile_mode: "disabled",
      verbosity: VERBOSITY.ERROR,
    },
  });
  try {
    const run = completion({
      modelId,
      history: [{
        role: "user",
        content: [
          { type: "media", path: resolve(imagePath) },
          { type: "text", text: PROMPT },
        ],
      }],
      stream: true,
      generationParams: { temp: 0, repeat_penalty: 1, predict: 1024, reasoning_budget: 0 },
    });
    let text = "";
    for await (const event of run.events) {
      if (event.type === "contentDelta") text += event.text;
    }
    return text.trim();
  } finally {
    await unloadModel({ modelId });
  }
}

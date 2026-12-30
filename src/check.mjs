#!/usr/bin/env node
// AmanDigital Screenshot Guard — CLI
// Usage: node src/check.mjs <screenshot.png> [--json] [--text "paste text instead"]
import { scoreText, safeSteps } from "./rules.mjs";
import { transcribe, MODEL, PROMPT } from "./vision.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const textIdx = args.indexOf("--text");
const image = textIdx >= 0 ? null : args.find((a) => !a.startsWith("--"));

let transcript, source;
if (textIdx >= 0) {
  transcript = args[textIdx + 1] ?? "";
  source = "pasted text (no vision model)";
} else if (image) {
  const t0 = Date.now();
  transcript = await transcribe(image);
  source = `${MODEL.name} on-device via QVAC SDK, ${(Date.now() - t0) / 1000}s`;
} else {
  console.error("Usage: node src/check.mjs <screenshot.png> [--json]");
  console.error('   or: node src/check.mjs --text "message text"');
  process.exit(2);
}

const { score, level, hits } = scoreText(transcript);
const steps = safeSteps(level);

if (json) {
  console.log(JSON.stringify({ image: image ?? null, source, prompt: PROMPT, transcript, score, level, hits, steps }, null, 2));
} else {
  console.log("=== AmanDigital Screenshot Guard ===");
  console.log(`Sumber bacaan : ${source}`);
  console.log("\n--- Teks yang terbaca (bandingkan dengan screenshot asli) ---");
  console.log(transcript || "(kosong)");
  console.log(`\n--- Hasil: risiko ${level} (skor ${score}/100) ---`);
  for (const h of hits) console.log(`• ${h.label}  [bukti: "${h.evidence}"]`);
  if (!hits.length) console.log("• Tidak ada pola bahaya yang cocok.");
  console.log("\n--- Langkah aman ---");
  steps.forEach((s, i) => console.log(`${i + 1}. ${s}`));
  console.log("\nCatatan: hasil ini bantuan membaca tanda bahaya, bukan jaminan aman.");
}

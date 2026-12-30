# AmanDigital Screenshot Guard

**Track: 01 · Everyday apps** — VisionPsy Hackathon: Build Agents That See

An on-device agent that reads a screenshot of a suspicious chat/SMS message
with **QVAC VisionPsy2-490M** and explains, in plain Indonesian, whether it
shows scam danger signs — before the user clicks, replies, or transfers money.

## Who it helps

Everyday phone users in Indonesia who receive fake-prize, fake-bank, OTP and
APK-install scam messages. Many cannot tell a real bank message from a fake
one, and copying text out of a screenshot is hard. They just send the
screenshot; the agent reads it and answers with evidence they can check
against the original image.

## How it works

1. **VisionPsy2 sees** — the screenshot is transcribed locally by
   VisionPsy2-490M (GGUF `q4_k_m-imat` + Q8 mmproj) through the QVAC SDK.
   No cloud, no account, the image never leaves the device.
2. **AmanDigital rules decide** — a small deterministic rule engine scores the
   transcript (OTP/PIN/seed requests, APK installs, short links, fake prizes,
   guaranteed profit, urgency threats, impersonation, transfer-first fees).
   Every point of score names the exact evidence text, so the verdict is
   explainable and reproducible — the model never invents the verdict.
3. **Plain-language answer** — risk level (TINGGI/SEDANG/RENDAH), the danger
   signs found with quoted evidence, and safe next steps. The transcript is
   shown first so the user can verify it against their screenshot.

What was reused: the AmanDigital scam-pattern knowledge (rule-based checker
already live as a text tool) and the official VisionPsy2 QVAC SDK example
settings. What is new for this hackathon: screenshot reading with VisionPsy2,
the transcript-then-rules pipeline, synthetic test screenshots, and results.

## Setup and run

Requirements: Node.js ≥ 20, ~400 MB disk for model weights, CPU is enough.

```bash
npm install                 # @qvac/sdk 0.24.0 + bare-runtime for your platform
bash scripts/download-model.sh   # VisionPsy2-490M GGUF pair (~358 MB) from Hugging Face
node src/check.mjs examples/01-hadiah-palsu.png
node src/check.mjs examples/02-otp-blur.png        # tricky: blurry + cut off
node src/check.mjs examples/03-pesan-aman.png
npm test                    # rule-engine tests
```

Swap `bare-runtime-linux-x64` in `package.json` for your platform
(`linux-arm64`, `darwin-arm64`, `darwin-x64`, `win32-x64`, `win32-arm64`).
For better quality use the 850M pair (`qvac/VisionPsy2-850M-GGUF`) and update
the two file names in `src/vision.mjs`.

## Model, prompt, device

- Model: `qvac/VisionPsy2-490M-GGUF`, files
  `VisionPsy2-490M-q4_k_m-imat.gguf` + `mmproj-VisionPsy2-490M-q8.gguf`
- Runtime: `@qvac/sdk` 0.24.0, `llamacpp-completion`, CPU, greedy (temp 0),
  thinking off (`reasoning_budget: 0`), image before text — per the official
  qvac-visionpsy2 README.
- Prompt (in `src/vision.mjs`): transcribe all visible text exactly, do not
  translate or invent, mark unreadable parts as `[tidak terbaca]`.
- Device used for RESULTS.md: Linux x64 VM, 4 vCPU, CPU-only inference.

## Results

See [RESULTS.md](RESULTS.md) — three examples including one blurry/cut-off
tricky case, with expected vs model transcript vs final verdict.

## Privacy and limits

- Screenshots are processed on-device; nothing is uploaded.
- Test screenshots are synthetic with fictional numbers.
- This is a danger-sign reader, not a guarantee of safety. A message with no
  detected signs can still be a scam; the app says so in every answer.

## License

MIT for this code. VisionPsy2 weights are Apache 2.0 (Tether Data, S.A. de C.V.).

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p models
base="https://huggingface.co/qvac/VisionPsy2-490M-GGUF/resolve/main"
for f in VisionPsy2-490M-q4_k_m-imat.gguf mmproj-VisionPsy2-490M-q8.gguf; do
  [ -s "models/$f" ] || curl -L --fail -o "models/$f" "$base/$f"
done
ls -lh models/

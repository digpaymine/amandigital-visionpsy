# Results — Everyday apps track

Real runs, 31 December 2026, Linux x64 VM (4 vCPU, CPU-only).
Model: VisionPsy2-490M `q4_k_m-imat` GGUF + Q8 mmproj via `@qvac/sdk` 0.24.0,
greedy (temp 0), thinking off, image before text. Prompt in `src/vision.mjs`.
Raw JSON outputs: `examples/result-01.json` … `result-03.json`.
All screenshots are synthetic (`examples/make_examples.py`), fictional numbers.

## 1. Fake prize — `examples/01-hadiah-palsu.png`

- Expected: high risk (fake prize, urgency, admin-fee transfer, short link).
- VisionPsy2 transcript (60.3 s incl. model load):
  > +62 812-0000-1111 / online / SELAMAT! Anda MENANG hadiah Rp50.000.000 dari
  > undian resmi. Segera claim hari ini juga, transfer biaya admin Rp250.000 ke
  > rekening panitia. Klik bit.ly/klam-hadiyah-anda sekarang! / 09.41
- Final: **TINGGI, 95/100** — short_link, fake_prize, urgency_threat, transfer_first.
- Corrections: none needed. Small OCR slips ("klaim"→"claim",
  "klaim-hadiah"→"klam-hadiyah") did not change the verdict because the rules
  match danger patterns, not exact spellings.

## 2. Tricky case: blurry + cut off — `examples/02-otp-blur.png`

Blurred (Gaussian 2.2) and cropped so the last line with the `.apk` filename
is cut off.

- Expected: high risk if OTP/PIN request is still readable.
- VisionPsy2 transcript (16.6 s):
  > CS Bank Aman online / Kami dari customer service bank. Akun anda akan
  > diblokir dalam 2 jam. Kirimkan kode OTP dan PIN anda untuk verifikasi,
  > lalu instal aplikasi berikut:
- Final: **TINGGI, 100/100** — asks_otp, asks_password_pin, install_apk
  (from "instal aplikasi berikut"), urgency_threat, impersonation.
- What the model missed: the cut-off APK filename itself — it was not in the
  image anymore, and the model correctly did not invent it. The verdict still
  held from the visible text. Improvement we would like from Research: mark
  cut-off text explicitly instead of ending mid-sentence, so users know the
  screenshot was incomplete.

## 3. Safe family message — `examples/03-pesan-aman.png`

- Expected: no danger signs.
- VisionPsy2 transcript (31.2 s):
  > Ibu online / Nak, nanti pulang mampir beli beras ya. Ayah sudah di rumah,
  > kita makan malam bersama jam tujuh. Hati-hati di jalan. 09.41
- Final: **TIDAK TERDETEKSI, 0/100**, no rule hits. The app still tells the
  user this is not a guarantee of safety.

## What could still go wrong

- A scam written without known patterns (new slang, image-only text in a
  photo, voice note) can score low; the transcript is always shown so the
  user can judge, and "no detection" is never presented as "safe".
- Very small fonts or heavy blur can drop the one line that matters; a
  follow-up improvement is a second pass asking VisionPsy2 specifically
  "does this message ask for a code, PIN, transfer or app install?".
- CPU inference took 17–60 s on this VM; on a phone with the 490M model it
  should be faster, but we have not measured a phone yet — unverified.

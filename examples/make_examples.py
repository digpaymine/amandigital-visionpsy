#!/usr/bin/env python3
"""Generate synthetic chat screenshots (fictional data only) for testing."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

OUT = os.path.dirname(os.path.abspath(__file__))
W, H = 720, 1100

def font(size, bold=False):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def wrap(draw, text, fnt, max_w):
    lines = []
    for para in text.split("\n"):
        words, cur = para.split(), ""
        for w in words:
            trial = (cur + " " + w).strip()
            if draw.textlength(trial, font=fnt) <= max_w:
                cur = trial
            else:
                lines.append(cur); cur = w
        lines.append(cur)
    return lines

def screenshot(name, sender, body, blur=False, crop_bottom=False):
    img = Image.new("RGB", (W, H), (11, 20, 26))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 110], fill=(31, 44, 52))
    d.ellipse([24, 24, 86, 86], fill=(0, 168, 132))
    d.text((104, 30), sender, font=font(34, True), fill=(233, 237, 239))
    d.text((104, 70), "online", font=font(24), fill=(134, 150, 160))
    # bubble
    fnt = font(32)
    lines = wrap(d, body, fnt, 560)
    bh = len(lines) * 44 + 70
    d.rounded_rectangle([28, 150, 28 + 620, 150 + bh], 24, fill=(32, 44, 51))
    y = 176
    for ln in lines:
        d.text((52, y), ln, font=fnt, fill=(233, 237, 239))
        y += 44
    d.text((520, 150 + bh - 42), "09.41", font=font(22), fill=(134, 150, 160))
    if crop_bottom:  # tricky case: message cut off at the bottom
        img = img.crop((0, 0, W, 150 + bh - 90))
    if blur:  # tricky case: blurry photo of a screen
        img = img.filter(ImageFilter.GaussianBlur(2.2))
    path = os.path.join(OUT, name)
    img.save(path)
    print(path, img.size)

screenshot("01-hadiah-palsu.png", "+62 812-0000-1111",
    "SELAMAT! Anda MENANG hadiah Rp50.000.000 dari undian resmi. "
    "Segera klaim hari ini juga, transfer biaya admin Rp250.000 ke rekening panitia. "
    "Klik bit.ly/klaim-hadiah-anda sekarang!")

screenshot("02-otp-blur.png", "CS Bank Aman",
    "Kami dari customer service bank. Akun anda akan diblokir dalam 2 jam. "
    "Kirimkan kode OTP dan PIN anda untuk verifikasi, "
    "lalu instal aplikasi berikut: bank-aman-update.apk",
    blur=True, crop_bottom=True)

screenshot("03-pesan-aman.png", "Ibu",
    "Nak, nanti pulang mampir beli beras ya. "
    "Ayah sudah di rumah, kita makan malam bersama jam tujuh. Hati-hati di jalan.")

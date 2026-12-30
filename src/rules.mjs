// AmanDigital deterministic risk rules.
// VisionPsy2 reads the screenshot; this engine decides the verdict.
// Rules are explainable on purpose: every point of score names its evidence,
// so a non-technical user can check the verdict against the original image.

const RULES = [
  { id: "asks_otp", weight: 40, label: "Meminta kode OTP / kode verifikasi",
    re: /\b(otp|kode verifikasi|verification code|kode rahasia)\b/i },
  { id: "asks_password_pin", weight: 40, label: "Meminta kata sandi / PIN",
    re: /\b(password|kata sandi|pin atm|pin anda|masukkan pin)\b/i },
  { id: "asks_seed_key", weight: 45, label: "Meminta seed phrase / private key",
    re: /\b(seed phrase|private key|frasa pemulihan|recovery phrase)\b/i },
  { id: "install_apk", weight: 35, label: "Menyuruh memasang file APK di luar toko resmi",
    re: /\.apk\b|instal(l)? aplikasi (ini|berikut)|unduh aplikasi/i },
  { id: "short_link", weight: 20, label: "Tautan pendek yang menyembunyikan alamat asli",
    re: /\b(bit\.ly|tinyurl|t\.co|s\.id|cutt\.ly|rb\.gy|shorturl)\b/i },
  { id: "unknown_link", weight: 15, label: "Mengajak klik tautan yang tidak jelas pemiliknya",
    re: /https?:\/\/[^\s]+/i },
  { id: "fake_prize", weight: 25, label: "Menjanjikan hadiah / undian yang tidak pernah diikuti",
    re: /\b(selamat|congratulations).{0,60}\b(menang|hadiah|winner|prize|undian)\b|\b(menang|hadiah)\b.{0,40}\b(rp|rupiah|juta|usd|\$)/i },
  { id: "guaranteed_profit", weight: 30, label: "Menjanjikan keuntungan pasti",
    re: /\b(keuntungan|profit|cuan|penghasilan)\b.{0,30}\b(pasti|dijamin|guaranteed|tanpa risiko)\b|\b(pasti|dijamin)\b.{0,30}\b(untung|profit|cuan)\b/i },
  { id: "urgency_threat", weight: 20, label: "Tekanan waktu / ancaman akun diblokir",
    re: /\b(segera|hari ini juga|dalam \d+ (jam|menit)|akun (anda )?(akan )?(diblokir|ditutup|dihapus)|account (will be )?(blocked|suspended|closed))\b/i },
  { id: "impersonation", weight: 15, label: "Mengaku dari bank / instansi resmi lewat pesan pribadi",
    re: /\b(kami dari|admin|cs|customer service|layanan pelanggan)\b.{0,40}\b(bank|dana|ovo|gopay|shopee|tokopedia|bpjs|pajak|kepolisian|ojk)\b/i },
  { id: "transfer_first", weight: 30, label: "Meminta transfer / bayar biaya dulu",
    re: /\b(transfer|kirim|bayar)\b.{0,40}\b(biaya|admin|pajak hadiah|deposit|uang muka)\b/i },
  { id: "misspelled_brand", weight: 15, label: "Nama merek ditulis mirip-mirip (huruf diganti angka)",
    re: /\b(b4nk|d4na|0vo|g0pay|sh0pee|t0kopedia|bca[0-9]|bri[0-9])\b/i },
];

export function scoreText(text) {
  const hits = [];
  let score = 0;
  for (const rule of RULES) {
    const m = text.match(rule.re);
    if (m) {
      score += rule.weight;
      hits.push({ id: rule.id, weight: rule.weight, label: rule.label, evidence: m[0] });
    }
  }
  score = Math.min(100, score);
  const level = score >= 60 ? "TINGGI" : score >= 30 ? "SEDANG" : score > 0 ? "RENDAH" : "TIDAK TERDETEKSI";
  return { score, level, hits };
}

export function safeSteps(level) {
  if (level === "TINGGI") return [
    "Jangan klik tautan, jangan balas, jangan transfer.",
    "Jangan berikan OTP, PIN, kata sandi, atau seed phrase ke siapa pun.",
    "Hubungi bank/instansi lewat nomor resmi di kartu atau aplikasi resmi.",
    "Blokir dan laporkan pengirim, lalu hapus pesannya.",
  ];
  if (level === "SEDANG") return [
    "Berhenti dulu, jangan klik tautan di pesan itu.",
    "Periksa lewat aplikasi resmi atau nomor resmi, bukan dari pesan tersebut.",
    "Tanyakan ke keluarga/orang tepercaya sebelum bertindak.",
  ];
  if (level === "RENDAH") return [
    "Tetap hati-hati: periksa pengirim dan alamat tautan sebelum klik.",
    "Bila ragu, buka aplikasi resmi secara manual.",
  ];
  return [
    "Tidak ada tanda bahaya yang terdeteksi dari teks yang terbaca.",
    "Ini bukan jaminan aman: tetap periksa pengirim sebelum bertindak.",
  ];
}

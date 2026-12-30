import { test } from "node:test";
import assert from "node:assert";
import { scoreText } from "../src/rules.mjs";

test("fake prize + short link + transfer fee = high risk", () => {
  const r = scoreText("SELAMAT Anda MENANG hadiah Rp50.000.000, transfer biaya admin, klik bit.ly/klaim");
  assert.equal(r.level, "TINGGI");
  assert.ok(r.hits.length >= 3);
});

test("OTP + PIN + APK = high risk", () => {
  const r = scoreText("Kirimkan kode OTP dan PIN anda, instal bank-aman-update.apk");
  assert.equal(r.level, "TINGGI");
});

test("family message = no detection", () => {
  const r = scoreText("Nak, nanti pulang mampir beli beras ya. Kita makan malam bersama.");
  assert.equal(r.score, 0);
  assert.equal(r.level, "TIDAK TERDETEKSI");
});

test("seed phrase request alone is serious", () => {
  const r = scoreText("Please send your seed phrase to verify your wallet");
  assert.ok(r.score >= 40);
});

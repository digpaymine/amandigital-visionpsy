# AmanDigital Private Receipt

BNB Privacy Hackathon entry (AnomaPay track): **check the scam before the private payment.**

Private payments protect the buyer, but they do not protect a buyer who was tricked into
paying a scammer. AmanDigital adds the missing first step: paste a suspicious message and
get an instant scam-risk score, free, without personal data and without reading contacts
(live: https://digpaymine-amandigital.netlify.app).

Private Receipt shows the merchant flow after that check:

1. Merchant creates an invoice (amount, memo).
2. Buyer pays through a shielded step.
3. Merchant receives only a selective-disclosure receipt — amount + invoice + time —
   never the buyer's address, balance, or history.
4. A visibility panel shows what stays private, what the merchant sees, and what remains
   visible on-chain in a real shielded system (deposit/withdrawal edges).

## Honest scope

This is a **clearly labelled local simulation** of the AnomaPay flow (`index.html`, no
backend, no keys, no network calls, no funds move). It is **not** a live AnomaPay
integration: the official SDK requires Anoma Pay backend/indexer credentials, which we
will request through the hackathon. AmanDigital itself is live and free to try.
DIGPAYMINE's DIGP is pre-TGE and not for sale; merchant QRIS is a roadmap item via a
licensed partner. Nothing here claims mainnet deployment or token value.

## Run

Open `index.html` in a browser, create an invoice, then pay (simulation) and read the receipt.

Team: Rizky Erlangga (Founder, DIGPAYMINE), Jakarta, Indonesia.
X introduction: https://x.com/MintScopeHQ/status/2138332820955386341

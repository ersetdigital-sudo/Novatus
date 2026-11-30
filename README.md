# Novatus — Next.js

Hasil convert dari mockup: `../mockup` (home, beli, checkout, bayar, sukses).

## Run

Dari folder ini:

```bash
npm install
npm run dev -- -p 3011
```

Sementara di workspace ini, `next` bisa dipakai dari `node_modules` root Aurelina.

## Halaman

- `/` — home
- `/beli?l=pln` — pilih layanan & nominal
- `/checkout` — ringkasan + QRIS
- `/bayar` — QRIS & instruksi
- `/sukses` — status + struk

## Status

- Convert visual: selesai (5 halaman).
- Flow: localStorage (`bn_order`) seperti mockup.
- Berikutnya: wire ke Supabase (`/api/orders`, `create_order`, brand `novatus`).

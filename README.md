# PilihGear

Find Your Gear. Play Your Best. Platform perbandingan perlengkapan olahraga (bukan toko).

## Menjalankan

```bash
cp .env.development.example .env.local
pnpm install
pnpm dev            # http://localhost:3000
```

| Perintah | Fungsi |
| --- | --- |
| `pnpm lint` / `pnpm type:check` / `pnpm test` | Cek kualitas |
| `pnpm build` lalu `pnpm start` | Build standalone (bisa juga pakai `Dockerfile`) |
| `pnpm build:static` | Build statis ke folder `out/` (mis. Cloudflare Pages) |

Husky baru aktif setelah folder dijadikan repo: `git init && pnpm prepare`.

## Data masih contoh

Merek, produk, harga, penjualan, dan hasil survei di `src/lib/data/products.ts` semuanya **fiktif**.
Ganti dengan data asli sebelum dipublikasikan, lalu ubah teks `demo.banner` di `src/lib/utils/i18.ts`.

- **Link afiliasi:** isi `affiliateLinks: { shopee, tokopedia, blibli }` per produk. Selama kosong, tombol membuka
  pencarian biasa di marketplace.
- **Skor:** 50% survei (min. 30 responden) + 50% penjualan, lihat `src/lib/utils/ranking.ts`.
  Komisi tidak memengaruhi skor.

## Struktur

```
src/app         routing (page.tsx tipis)
src/features    halaman per fitur
src/components  ui, custom, layout
src/services    hook TanStack Query
src/api         instance axios + interceptor
src/providers   Query, i18n, compare/wishlist
src/lib         data, utils, types, constants
```

## Penyesuaian dari standar coding

- SDK internal perusahaan (`@edot/*`) tidak dipakai; komponen UI dibuat lokal (Radix + CVA).
- Tidak ada login/auth, jadi tombol Sign Up di desain dihilangkan.
- i18n memakai `i18next` + `react-i18next` (App Router).
- Foto produk diganti ilustrasi SVG buatan sendiri.

## Belum ada

Form survei, database (rencana: Cloudflare D1), halaman admin untuk input produk.

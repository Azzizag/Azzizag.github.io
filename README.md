# Portofolio Azziz Abdul Ghofur

Website portofolio satu halaman di https://azzizag.github.io, dibangun dengan Astro dan JavaScript biasa (tanpa framework UI).

## Menjalankan di komputer

Butuh **Node.js 22.23.4 atau lebih baru**. Cek dengan `node -v`.

```bash
npm install
npm run dev
```

Buka http://localhost:4321.

## Di mana isi halaman

| Yang mau diubah | File |
|---|---|
| Semua teks, kartu proyek, lomba, sertifikat | `src/content/body.html` |
| Warna tema siang dan malam, gaya | `src/styles/site.css` |
| Animasi, menu, studi kasus, bug hunt, tema | `src/scripts/site.js` |
| Judul, deskripsi, meta tag | `src/pages/index.astro` |
| Gambar | `public/img/` |

Aturan tulisan: tanpa tanda pisah panjang (em dash), tanpa nomor HP, magang XLSMART bukan MBKM. Tes otomatis mengecek ketiganya.

## Tes

```bash
npm run build
npx playwright install chromium   # sekali saja
npx playwright test
```

Tes ada di `tests/`: halaman terbuka tanpa error, semua gambar termuat, aturan isi, link, interaksi (menu, studi kasus, tema, bug hunt), tidak ada scroll ke samping, dan aksesibilitas (axe) di tema siang dan malam. Tes jalan di desktop dan ukuran HP.

## Deploy

Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`: build, tes, tulis laporan tes, build ulang, lalu deploy ke GitHub Pages. Kalau ada tes yang gagal, deploy dibatalkan dan situs lama tetap tayang.

Sekali di awal: di repo GitHub buka Settings, Pages, lalu pilih Source "GitHub Actions".

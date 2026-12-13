# Portofolio Azziz Abdul Ghofur

Website portofolio satu halaman, dibangun dengan Astro, GSAP dan Lenis.

Riset referensi dan alasan desainnya ada di [docs/RISET.md](docs/RISET.md).

## Menjalankan di komputer

Butuh **Node.js versi 22.23.4 atau lebih baru** (syarat dari Astro 7). Cek dengan `node -v`.

```bash
npm install
npm run dev
```

Buka http://localhost:4321. Setiap perubahan file langsung terlihat di browser.

Untuk mengecek hasil akhir sebelum deploy:

```bash
npm run build
npm run preview
```

## Dua mode

- **Mode profesional** di `/`: tampilan utama untuk perekrut.
- **Mode game** di `/play/`: isi yang sama, dijelajahi seperti menu game (keyboard, sentuh, efek suara). Tombol "Game mode" ada di header.

Desain dan kontrol mode game dijelaskan di [docs/DESAIN-MODE-GAME.md](docs/DESAIN-MODE-GAME.md).

## Tes otomatis

Website ini punya tes Playwright sendiri di folder `tests/` (smoke, link, mode game, layout, aksesibilitas, aturan konten).

Pertama kali, pasang browser untuk tes:

```bash
npx playwright install chromium
```

Lalu jalankan semuanya (build, tes, tulis laporan, build ulang):

```bash
npm run check
```

Hasilnya tampil di bagian "This site is tested" dan disimpan di `src/data/test-report.json`.

## Mengubah isi

Semua teks ada di satu file: **`src/data/profile.ts`**.

- Menambah link repo atau demo ke proyek: isi `links`, contoh
  `links: [{ label: "GitHub", href: "https://github.com/Azzizag/nama-repo" }]`
- Menambah CV: taruh file PDF di folder `public/`, lalu isi `resume: "/nama-file.pdf"`.
- Menandai proyek sebagai unggulan (tampil sebagai panel besar): `featured: true`.
- Tes di bagian atas (test runner) ada di `runner.tests`. `target` adalah id bagian yang dituju saat tes diklik.

Hindari tanda pisah panjang (em dash) di teks.

## Menambah foto dan screenshot

- Foto diri: `src/assets/me.jpg` (potret 4:5).
- Screenshot proyek: `src/assets/projects/<id>.png`, misalnya `partpilot.png`. Rasio 16:10, lebar minimal 1600px.

Detailnya ada di `src/assets/README.md`.

Cara menghubungkan website dengan LinkedIn ada di [docs/LINKEDIN.md](docs/LINKEDIN.md). Selama gambar belum ada, website memakai sampul tipografi berwarna.

## Struktur

```
src/
  data/profile.ts         semua isi website
  assets/                 foto diri dan screenshot proyek
  components/             Runner (test runner), Cover (sampul proyek), Header, Contact
  pages/index.astro       halaman utama, grid/list proyek
  pages/work/[id].astro   halaman case study per proyek
  pages/play.astro        mode game
  layouts/Base.astro      <head>, meta SEO, smooth scroll
  styles/global.css       warna, font, efek inspeksi saat hover
public/                   favicon, CV, gambar
.github/workflows/        deploy otomatis ke GitHub Pages
```

## Deploy ke GitHub Pages

1. Buat repo kosong bernama `Azzizag.github.io` di GitHub.
2. Di repo itu buka **Settings > Pages**, lalu pada **Source** pilih **GitHub Actions**.
3. Pindahkan `docs/deploy.yml` ke `.github/workflows/deploy.yml` (folder `.github` tidak bisa saya tulis langsung dari sini).
4. Push folder ini ke repo tersebut. Workflow di `.github/workflows/deploy.yml` akan build dan deploy otomatis setiap kali ada push ke `main`.

Kalau nama repo bukan `Azzizag.github.io` (misalnya `portfolio`), tambahkan `base: "/portfolio"` di `astro.config.mjs`.

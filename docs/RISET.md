# Riset referensi portofolio

Catatan ini merangkum repo dan website portofolio yang saya amati sebelum membangun ulang website Azka, apa yang ditiru, dan apa yang diubah supaya hasilnya tidak terlihat seperti template atau buatan AI.

Data bintang GitHub diambil Oktober 2026 dan bisa berubah.

## 1. Repo GitHub yang diamati

| Repo | Bintang | Stack | Yang dipelajari |
|---|---|---|---|
| [bchiang7/v4](https://github.com/bchiang7/v4) (Brittany Chiang) | sekitar 8k | Gatsby | Portofolio developer paling sering ditiru. Satu halaman, aksen warna tunggal, detail hover yang halus. |
| brittanychiang.com versi terbaru | (tidak open source) | Next.js, Tailwind | Dua kolom: nama, jabatan, kalimat singkat dan navigasi **menempel di kiri**, isi bergulir di kanan. Menu menyala sesuai bagian yang sedang dibaca. Setiap pengalaman mencantumkan stack. Ada sedikit kepribadian (easter egg). |
| [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios) | sekitar 26k | Daftar | Kumpulan ratusan portofolio untuk inspirasi. Polanya: proyek diberi konteks, bukan cuma daftar link. |
| [dillionverma/portfolio](https://github.com/dillionverma/portfolio) (Magic UI) | sekitar 1.5k | Next.js, shadcn, Magic UI | Semua isi diatur dari **satu file data** (`resume.tsx`). Cara ini saya tiru. Tampilannya sendiri sangat mirip ribuan situs shadcn lain, jadi tidak saya tiru. |
| [RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio) | sekitar 4.9k | Astro, Tailwind | Bukti bahwa Astro cocok untuk portofolio statis yang cepat dan mudah di-deploy. |
| [soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio), [saadpasta/developerFolio](https://github.com/saadpasta/developerFolio), [cobiwave/simplefolio](https://github.com/cobiwave/simplefolio) | 6.5k sampai 14k | React, HTML | Template populer. Karena terlalu sering dipakai, justru menjadi contoh tampilan yang mudah dikenali sebagai template. |
| [henryjeff/portfolio-website](https://github.com/henryjeff/portfolio-website) (Henry Heffernan) | sekitar 1.4k | Three.js | Lulusan baru yang dikenal karena portofolionya berupa komputer 3D. Pelajarannya: satu ide yang khas lebih diingat daripada banyak efek. |
| [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) (Bruno Simon) | populer | Three.js | Portofolio berupa game. Pelajarannya sama: interaksi yang punya makna, bukan dekorasi. |

## 2. Website referensi (bukan repo)

- **Awwwards, kategori Portfolio dan Developer (2026)**: situs pemenang hampir selalu punya satu momen yang kuat (intro, transisi, atau interaksi) lalu sisanya tenang.
- **rauno.me (Rauno Freiberg) dan paco.me (Paco Coursey)**: design engineer yang dikenal karena detail interaksi kecil yang terasa benar, bukan animasi besar.

## 3. Apa kata riset soal perekrut

- Perekrut biasanya hanya melihat portofolio sekitar 30 sampai 90 detik. Identitas harus jelas di layar pertama: siapa, bidangnya apa.
- Mereka membuka satu proyek unggulan, mencari demo atau repo, lalu melihat aktivitas GitHub.
- Angka dan hasil konkret (finalis, top 10) menghentikan pembaca yang sedang skimming.
- Portofolio yang berat dan penuh efek justru memberi kesan prioritas yang salah. Jadi semua efek harus ringan dan bisa dimatikan.

## 4. Ciri "AI slop" yang dihindari

Dari beberapa panduan desain 2026, tanda situs buatan AI yang paling sering disebut:

- font Inter sebagai satu-satunya pilihan
- gradien ungu ke biru, teks bergradien
- hero di tengah dengan tiga kartu sama besar di bawahnya
- sudut membulat besar di semua elemen dan bayangan abu yang sama di setiap kartu
- latar gelap dengan cahaya neon atau "aurora"
- label huruf kapital kecil di atas setiap judul

## 5. Keputusan desain: tiru, ubah, tambah

**Ditiru**
- Tata letak dua kolom Brittany Chiang: identitas dan navigasi menempel di kiri, isi di kanan, menu menyala sesuai bagian aktif.
- Stack ditulis di setiap pengalaman dan proyek.
- Semua isi dari satu file data (`src/data/profile.ts`) seperti repo Magic UI, supaya gampang diperbarui.

**Diubah**
- Efek spotlight kursor Brittany (cahaya bulat di latar gelap) diganti dengan sesuatu yang sesuai bidang Azka: **mode inspeksi** seperti object spy di Katalon atau picker di Playwright. Saat kursor berada di atas proyek atau pengalaman, muncul garis putus-putus dan label locator kecil, misalnya `#partpilot`.
- Latar terang dingin, bukan biru tua gelap, supaya tidak terlihat seperti salinan v4.

**Ditambah (ciri khas)**
- **Test runner interaktif** di layar pertama. Pengunjung menekan "Run tests" dan melihat tes tentang kemampuan Azka berjalan satu per satu. Setiap tes yang lolos bisa diklik untuk loncat ke buktinya di halaman. Ini satu-satunya bagian yang "ramai"; sisanya sengaja tenang.

## 6. Plugin dan library yang dipakai

| Library | Fungsi | Alasan |
|---|---|---|
| [Astro](https://astro.build) | Framework | Menghasilkan HTML statis, sangat cepat, mudah ke GitHub Pages. |
| [GSAP](https://gsap.com) + ScrollTrigger | Animasi test runner dan menu aktif | Standar industri dan sejak 2025 semua plugin GSAP gratis, termasuk untuk komersial. |
| [Lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll | Ringan, tetap memakai scroll bawaan browser sehingga `position: sticky` dan link anchor tetap jalan. |
| Fontsource (Schibsted Grotesk, IBM Plex Mono) | Font self-hosted | Bukan Inter, dan tidak bergantung pada Google Fonts saat runtime. |

Semua animasi otomatis mati kalau pengguna mengaktifkan "reduce motion" di sistem operasinya.

---

# Riset tahap 2: redesign (November 2026)

Versi pertama terasa kurang karena seluruh halaman hanya teks: tidak ada foto, tidak ada gambar proyek, tipografi datar, warna terlalu hati-hati, dan proyek tidak punya halaman detail.

## Sumber inspirasi desain

| Sumber | Untuk apa |
|---|---|
| [Awwwards, kategori Portfolio](https://www.awwwards.com/websites/winner_category_portfolio/) | Melihat portofolio pemenang terbaru dan teknologi yang dipakai |
| [Godly](https://godly.website) | Kurasi situs dengan visual dan animasi kuat |
| [Minimal Gallery](https://minimal.gallery), [SiteInspire](https://www.siteinspire.com) | Referensi tata letak yang tenang dan rapi |
| [Bestfolios](https://www.bestfolios.com) | Portofolio dan contoh case study |
| [Codrops](https://tympanus.net/codrops/) | Bedah teknis portofolio, termasuk portofolio Joffrey Spitzer yang memakai Astro + GSAP + Lenis (stack yang sama dengan proyek ini) |
| [Fontshare](https://www.fontshare.com) | Font gratis untuk komersial (Satoshi, Clash Display, Cabinet Grotesk). Belum dipakai karena tidak bisa diunduh otomatis dari sini |

## Yang diterapkan

- **Nama sebagai elemen desain**: Bricolage Grotesque versi condensed, sangat besar, dengan slot foto di tengah baris kedua.
- **Visual proyek**: setiap proyek punya sampul. Selama screenshot belum ada, sampul berupa blok warna dengan nama proyek, jadi tetap layak tayang.
- **Grid asimetris**: dua proyek unggulan berbeda lebar dan tinggi, sisanya tiga dan dua kolom.
- **Tampilan Grid dan List** yang bisa diganti dengan animasi GSAP Flip (ide dari artikel Codrops tentang portofolio Joffrey Spitzer). Di mode List, sampul proyek mengikuti kursor.
- **Halaman case study** per proyek (`/work/<id>/`) berisi konteks, tim, peran, detail, dan link. Sampul berpindah mulus dari halaman utama ke halaman detail lewat View Transitions bawaan browser.
- **Palet lebih berani**: navy, hijau "test passed", dan kuning sinyal untuk aksen dan tombol email.

---

# Riset tahap 4: perbaikan berbasis bukti (Desember 2026)

## Yang dicari
Portofolio QA engineer lain, cara orang memamerkan portofolio lewat LinkedIn, dan apa kata survei perekrut tahun 2026.

## Temuan

**Portofolio QA engineer di GitHub punya satu ciri yang sama: buktinya bisa dijalankan.**
- reevemphilip/qa-engineer-portfolio memasang badge CI "Portfolio CI" dan memisahkan proyek UI, API, performa, dan pengujian AI/LLM.
- alatorre-sebastian/qa-automation-portfolio menjalankan 4 suite (Playwright, Cypress, Selenium, k6) terhadap aplikasi yang sama, masing-masing dengan pipeline GitHub Actions sendiri.
- ecjtusyy/qa-engineer-portfolio memasukkan aksesibilitas (axe-core) dan performa (k6) ke CI.
- Portofolio lain menyertakan artefak QA: test plan, test strategy, laporan bug.

**Survei perekrut 2026**
- Survei UXfolio terhadap 100+ pengambil keputusan: 78% menilai kecocokan kandidat dari portofolio dan studi kasus, 89% menganggap studi kasus yang relevan paling penting, 64% menilai penjelasan keputusan sebagai pembeda studi kasus yang kuat, dan 75% berhenti saat menemukan link rusak.
- Rutgers Career Services menganjurkan studi kasus 4 bagian: masalah, peran dan tools, eksekusi dan tantangan, hasil dan pelajaran.
- Talent lead WRITER AI bercerita kandidat yang melampirkan video walkthrough singkat langsung menonjol.

**LinkedIn**
- Tempat terbaik untuk link portofolio: bagian Featured (pratinjau besar), satu kalimat di About, dan tombol kustom "Visit my website" kalau tersedia di kartu profil.

## Yang diterapkan
1. **Situs ini menguji dirinya sendiri.** 6 file tes Playwright (smoke, link, mode game, layout, aksesibilitas axe-core, aturan konten termasuk larangan em dash) di desktop dan HP. Hasilnya ditampilkan di bagian "This site is tested". Di CI, tes jalan sebelum deploy dan deploy batal kalau ada yang gagal.
2. **Tes langsung menemukan bug nyata**, lalu diperbaiki:
   - Teks hijau kecil (badge penghargaan, status) kontrasnya 3,67:1, di bawah batas WCAG AA 4,5:1. Hijau aksen digelapkan dari `#138a4c` ke `#0d7040`.
   - Di mode game, tombol yang ditekan saat transisi layar diabaikan. Sekarang input itu diantrekan dan dijalankan setelah transisi selesai.
3. **Studi kasus 4 bagian**: Outcome di atas, lalu The problem, My role and tools, What I did, Key decisions, What I learned, dengan daftar isi samping. Ada slot video walkthrough.
4. **Bagian Competitions** di mode profesional (sebelumnya hanya ada di mode game), termasuk lomba baru.
5. **Learning**: sertifikat yang sedang diambil ditampilkan di About.

# Analisis referensi: portofolio dengan mode profesional dan mode game

Dokumen ini membedah empat referensi yang dikirim Azka (15 November 2026) dan menyusun rencana membuat dua tampilan yang bisa diganti: **mode profesional** (yang sudah ada) dan **mode game** bergaya menu JRPG.

## 0. Batas analisis

| Referensi | Bisa dilihat? | Cara dianalisis |
|---|---|---|
| github.com/Aiosssss/porto-persona3 | Ya, kode lengkap | Repo di-clone dan seluruh HTML, CSS, JS dibaca |
| wildan-portfolio-six.vercel.app | Sebagian | Halaman dirender di server (Next.js), jadi isi dan strukturnya terbaca. Repo kodenya tidak publik, tidak ditemukan di akun GitHub pemiliknya |
| alfari.my.id | Hanya metadata | Situs dirender di browser (single page app), jadi isinya kosong kalau dibaca tanpa browser. Dianalisis lewat tiga repo publik yang secara terang menyebut alfari.my.id sebagai referensi desainnya |
| ekawahyu-portofolio.vercel.app | Hanya metadata | Sama seperti alfari. Repo kodenya tidak ditemukan |

Browser Chrome tidak tersambung saat analisis ini dibuat, jadi tampilan visual alfari dan Eka belum dilihat langsung. Bagian tentang keduanya perlu dicek ulang begitu browser tersambung.

---

## 1. porto-persona3 (referensi utama untuk mode game)

Pembuat: Ilham Ziqri. Terinspirasi Persona 3 Reload. 7 commit, semuanya 3 Oktober 2026.

### Stack
- **HTML, CSS, JavaScript murni.** Tidak ada framework, tidak ada npm, tidak ada build step.
- File: `index.html` (492 baris), `css/style.css` (2.148 baris), `js/main.js` (1.642 baris).
- Aset: `assets/` 56 MB (7 video MP4 sebagai latar), `fonts/` 22 MB (6 file OTF), `sfx/` 100 KB (3 efek suara).

### Struktur layar
Seluruh situs adalah satu halaman yang berpindah layar seperti game:

```
Loading screen ("NOW LOADING..." + bar persen)
   └─ tekan tombol apa saja
Menu utama (5 pilihan miring: PROJECT, SKILLS, ABOUT, CONTACT, ...)
   ├─ PROJECT  -> daftar kartu miring, latar video sendiri
   ├─ SKILLS   -> tab kategori + bar statistik bergaya status karakter
   ├─ ABOUT    -> kartu profil, foto, bio, kutipan
   └─ CONTACT  -> tampilan "ponsel" berisi daftar kontak seperti kotak pesan
```

### Teknik yang dipakai (dan bisa dipelajari)
1. **State machine sederhana pakai variabel boolean**: `isStarted`, `isProjectPageOpen`, `isSkillPageOpen`, dan seterusnya. Satu listener `keydown` global memeriksa layar mana yang aktif lalu menentukan arti tombol.
2. **Kontrol keyboard ala game**: panah atau W/S untuk pindah, Enter, Spasi atau A untuk pilih, Esc, B atau Backspace untuk kembali. Mouse hover juga memindahkan pilihan.
3. **Menu miring dari SVG**: setiap pilihan adalah `<text>` SVG yang diputar (`rotate(-20deg)` dst.) dengan posisi dan ukuran font berbeda per item, diatur dari array data `options` di JS.
4. **Efek "warna terbalik" saat dipilih**: bentuk jajaran genjang putih muncul di belakang teks, dan bagian teks yang tertimpa berubah merah. Caranya: teks digambar dua kali, salinan merah dibungkus `<mask>` SVG yang bentuknya sama dengan jajaran genjang.
5. **Kartu dan banner miring**: `transform: skewX(-22deg)` pada kartu, lalu isi kartu diberi `skewX(22deg)` supaya teksnya kembali tegak. Banner judul memakai `clip-path: polygon(...)` untuk potongan tajam.
6. **Animasi masuk bertahap**: setiap kartu punya `animation-delay` berbeda (0, 50, 100 ms ...) dengan keyframe yang sedikit melewati posisi akhir lalu kembali, jadi terasa "membal".
7. **Transisi antar layar**: poligon bergelombang dihitung dengan fungsi `generateWavyPolygon()` (gabungan dua gelombang sinus) lalu dipakai sebagai `clip-path` yang membesar menutupi layar.
8. **Efek suara tanpa jeda**: Web Audio API dengan buffer yang sudah dimuat dan *pool* 4 channel per suara, supaya suara navigasi bisa diputar cepat berturut-turut. Audio baru diaktifkan setelah interaksi pertama, karena browser memblokir suara otomatis.
9. **Hemat muat**: video halaman lain baru dimuat (`preload="auto"`) saat kursor berada di menu yang mengarah ke halaman itu.

### Kelemahan yang jangan ditiru
- **Tidak bisa dibuka di HP.** Di layar di bawah 1024px, situs hanya menampilkan pesan "not supported". Perekrut sering membuka link dari HP.
- **Berat**: sekitar 78 MB aset. Video latar adalah bagian terbesar.
- **Aksesibilitas lemah**: isi utama digambar di SVG dan dibuat lewat JS, sulit dibaca screen reader dan mesin pencari.
- **Masalah hak cipta**: repo ini menyertakan file font Rodin Pro dan NewRodin Pro (font komersial dari Fontworks) dan video yang tampaknya diambil dari game. Keduanya tidak boleh kita salin. Mode game Azka harus memakai aset buatan sendiri atau berlisensi bebas, dan gaya yang terinspirasi, bukan salinan layar Persona.

---

## 2. wildan-portfolio-six.vercel.app (referensi mode profesional)

Pemilik: Wildan Syukri Niam, full-stack builder di Bandung. Dibangun dengan **Next.js**, di-host di **Vercel** (terlihat dari path `/_next/image` dan rute `/opengraph-image`). Repo kodenya tidak publik.

### Struktur
1. Loading screen singkat ("Warming up the studio").
2. Header: logo, Work, About, Contact, tombol "Let's talk".
3. Hero: satu kalimat kuat, foto, tombol ke karya dan GitHub.
4. **Builder Pass**: kartu identitas yang bisa dibalik dengan diklik, belakangnya berisi QR Instagram.
5. How I Work: 4 langkah kerja.
6. Selected Work: 5 proyek, masing-masing dengan **status** (live beta, testnet, prototype, offline), peran, kontribusi, dan kondisi sekarang.
7. Selected Highlights: kartu penghargaan dengan **link ke sumber publik** sebagai bukti.
8. Contact dan footer.

### Yang patut ditiru
- **Status jujur per proyek** (live, prototype, offline). Ini menunjukkan kedewasaan dan sangat cocok untuk QA.
- **Penghargaan disertai link bukti**, misalnya berita kampus.
- **Kartu identitas yang bisa dibalik** sebagai sentuhan personal kecil.
- Hero menampilkan label "STILL MODE". Dari luar belum jelas fungsinya, tapi kemungkinan tombol untuk mematikan animasi. Ide yang sama bisa dipakai untuk tombol ganti mode.

---

## 3. alfari.my.id (gaya "3D creative developer")

Pemilik: Muhammad Al-Fari Yusuf, "Creative Fullstack Developer & 3D WebGL Specialist". Tema gelap navy (`#050510`). Situs dirender di browser, jadi isinya tidak terbaca tanpa membuka browser.

Gambaran berikut disusun dari tiga repo publik yang menyebut alfari.my.id sebagai referensi:

| Repo | Yang diungkap tentang alfari.my.id |
|---|---|
| ritskhair/Portofolio | Pengalaman ditampilkan sebagai **tab pil** (Internship, Projects, Certificates, Skills), skill dalam bento grid, sertifikat bisa diperbesar (lightbox) |
| agungcihuyy/test-glm | Memakai **kartu lanyard 3D interaktif** ala komponen ReactBits Lanyard, yang menurut README juga dipakai di alfari.my.id. Stack: React 18, Vite 5, Three.js |
| JzIsbo/Portofolio-Web | Terinspirasi video TikTok Al-Fari. Stack: React 19, Tailwind v4, Three.js (lanyard fisika Verlet), GSAP, Lucide Icons, widget Spotify |

### Elemen khasnya
- **Lanyard 3D**: kartu ID yang menggantung dari tali, bisa ditarik dan diayun dengan fisika. Versi aslinya adalah komponen Lanyard dari reactbits.dev yang memakai `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier` (mesin fisika) dan `meshline`. Lisensi React Bits adalah MIT + Commons Clause.
- Tema gelap navy, pengalaman dalam tab, embed playlist Spotify.

Karena banyak orang meniru gaya ini (setidaknya tiga repo di atas), memakai lanyard 3D apa adanya justru akan membuat portofolio terlihat seperti template.

## 4. ekawahyu-portofolio.vercel.app

Pemilik: Eka Wahyu Maulidan. Yang terbaca hanya metadata: judul "Eka Wahyu Maulidan | Portofolio", kalimat pembuka tentang teknologi yang fungsional dan berdampak, gambar Open Graph `Meta.png`, dan `theme-color` `#050510`, persis sama dengan alfari.my.id. Kemungkinan besar situs ini memakai gaya atau template yang sama dengan alfari, tapi itu baru dugaan sampai tampilannya dilihat langsung.

---

## 5. Rencana mode ganda untuk Azka

### Prinsip
1. **Satu sumber data.** Kedua mode membaca `src/data/profile.ts` yang sama. Mengubah isi cukup sekali.
2. **Mode profesional tetap jadi default.** Itu yang dibuka perekrut dan mesin pencari: ringan, cepat, aksesibel.
3. **Mode game adalah pilihan** lewat tombol di header, dan pilihan itu diingat browser (localStorage).
4. **Mode game harus jalan di HP** dengan sentuhan, tidak seperti porto-persona3.
5. **Tidak memakai aset Persona** (logo, font Rodin, video, karakter, nama fitur seperti "Social Link"). Gayanya terinspirasi menu JRPG secara umum: tipografi miring besar, jajaran genjang, warna terbalik saat dipilih, suara navigasi.

### Struktur halaman
```
/               mode profesional (sekarang)
/work/<id>/     case study
/play/          mode game (halaman terpisah, script game hanya dimuat di sini)
```
Halaman terpisah dipilih supaya kode, audio dan animasi game tidak membebani mode profesional.

### Peta konten mode game
| Menu game | Isi dari data | Catatan |
|---|---|---|
| STATUS | Profil, foto, peran, lokasi | Seperti layar status karakter |
| QUESTS | Lomba dan hasilnya (Top 10, Finalist) | Peringkat sebagai "reward" |
| MISSIONS | Proyek, dengan link ke case study | Pakai status jujur ala Wildan |
| SKILLS | Tools per kategori | Tanpa persentase karangan. Tunjukkan bukti, misalnya "dipakai di magang XLSMART" |
| LOG | Pengalaman kerja dan organisasi | Urutan waktu |
| CONTACT | Email, LinkedIn, GitHub | |
| Kembali ke mode profesional | | Selalu tersedia |

### Teknik yang diambil dari porto-persona3 (ditulis ulang, bukan disalin)
- State machine layar (sebaiknya satu variabel `screen`, bukan banyak boolean).
- Kontrol keyboard: panah, W/S, Enter, Esc. Ditambah sentuhan: tap untuk pilih, swipe atau tombol "Back" di layar.
- Efek warna terbalik dengan `<mask>` SVG atau `mix-blend-mode`.
- Kartu `skewX` dengan isi yang diluruskan kembali.
- Transisi layar dengan `clip-path`, digerakkan GSAP.
- Web Audio dengan pool, aktif setelah interaksi pertama, plus tombol mute.

### Package yang direncanakan
| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Animasi dan transisi | GSAP (sudah terpasang) | Timeline, Flip, plugin gratis |
| Efek suara | Web Audio API bawaan browser, atau `howler` kalau ingin lebih ringkas | Tidak perlu library untuk 3 sampai 5 suara |
| Suara | Paket UI audio CC0 dari kenney.nl, atau dibuat sendiri dengan oscillator Web Audio | Bebas lisensi |
| Latar | Gradien dan bentuk geometris CSS atau canvas, bukan video | Hemat puluhan MB |
| Font | Font gratis bergaya tegas dan miring, misalnya Bricolage condensed yang sudah dipakai, atau font display gratis dari Google Fonts | Hindari font komersial |
| 3D (opsional) | `three` | Hanya kalau ingin elemen 3D, misalnya kartu ID versi sendiri |

### Urutan pengerjaan yang disarankan
1. Tombol ganti mode di header dan halaman `/play/` kosong yang membaca data yang sama.
2. Menu utama game: tata letak, kontrol keyboard dan sentuhan, efek pilih.
3. Satu layar isi lengkap (MISSIONS) sebagai contoh, lalu layar lainnya.
4. Suara dan transisi.
5. Uji di HP, uji keyboard saja, uji reduce motion.

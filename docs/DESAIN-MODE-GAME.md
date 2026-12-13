# Desain mode game (November 2026)

Mode game ada di `/play/`. Isinya sama dengan mode profesional karena keduanya membaca `src/data/profile.ts`. Yang berbeda hanya cara menjelajahinya.

## 1. Riset yang mendasari

### Kenapa menu ala Persona disukai desainer
- Menu Persona dianggap bagian dari dunia game, bukan layar terpisah. Gayanya konsisten di semua layar: tipografi, warna, gerak.
- Walau ramai, tetap terbaca karena **kontras sangat tinggi**, **huruf tebal**, dan **semua pilihan sejajar di garis miring** sehingga mata mudah mengikuti.
- Pilihan yang aktif **dibuat lebih besar dan diberi warna kontras** supaya jelas sedang di mana.
- Garis dan bentuk tajam dipakai sebagai penunjuk arah pandang, bukan hiasan.
- Gaya "more is more" berisiko berantakan. Ia berhasil karena setiap elemen tetap punya fungsi.

### Portofolio game yang populer
- **Robby Leonardi, Interactive Resume (2013)**: resume dalam bentuk game side-scroller, Site of the Day Awwwards dan pemenang FWA. Pelajarannya: di halaman depan hanya ada dua pilihan, portofolio biasa atau versi interaktif. CV yang bisa dicetak tetap disediakan.
- **Portofolio "dual mode"** sudah jadi pola umum: Recruiter Mode yang ringkas dan profesional, plus mode developer atau game yang lebih ekspresif dengan data yang sama.
- **Portofolio retro bergaya game (dev.to)**: menawarkan pilihan tingkat imersi (full experience, résumé, desktop, level game) dan tetap memperhatikan aksesibilitas.
- **BITKRAFT (Awwwards Site of the Day)**: navigasi WASD dan menu radial, tapi menunya tetap HTML yang bisa diakses keyboard.

### Basis data referensi UI game
- **Game UI Database** (gameuidatabase.com): lebih dari 55.000 screenshot dan 1.700 video UI dari 1.341 game, bisa difilter per jenis layar. Untuk mencari referensi menu, inventory, layar status.
- **Interface In Game** (interfaceingame.com): UI game per genre dan jenis elemen.

## 2. Konsep: "Bug Hunt"

Azka diposisikan sebagai karakter QA yang memburu bug. Bahasa visualnya mengikuti menu JRPG secara umum (huruf condensed miring, jajaran genjang, warna terbalik saat dipilih, efek suara), tapi **tidak menyalin Persona**:

| Persona | Mode game Azka |
|---|---|
| Merah, hitam, putih (P5) atau biru (P3) | Navy, kuning sinyal, hijau "test passed", sama dengan palet mode profesional |
| Font Rodin dan huruf potongan majalah | Bricolage Grotesque condensed yang dimiringkan (font gratis, sudah dipakai di mode profesional) |
| Video dari game | Latar dari CSS: bilah kuning diagonal, kata raksasa bergaris, garis pindai |
| Nama fitur (Social Link, Velvet Room) | Nama sendiri: Status, Missions, Quests, Skills, Log, Contact |
| Tidak jalan di HP | Jalan di HP dengan sentuhan |

## 3. Peta layar

```
Press start
  └─ Menu utama
       ├─ STATUS    kartu karakter: kelas, guild, base, training, status, bio
       ├─ MISSIONS  daftar proyek + panel detail, tombol ke case study
       ├─ QUESTS    lomba dan hasilnya (selesai dan yang masih berjalan)
       ├─ SKILLS    tiga "slot" peralatan: Testing, AI and data, Engineering
       ├─ LOG       riwayat kerja
       └─ CONTACT   salin email, GitHub, LinkedIn, kembali ke mode profesional
```

## 4. Kontrol

| Aksi | Keyboard | Sentuh / mouse |
|---|---|---|
| Mulai | Enter atau Spasi | Tap "Press start" |
| Pindah pilihan | Panah atas/bawah, W/S | Arahkan kursor |
| Pilih | Enter | Klik atau tap |
| Kembali | Esc atau Backspace | Tombol "Back" |
| Suara | | Tombol "Sound on/off" (diingat browser) |

Semua pilihan adalah `<button>` atau `<a>` sungguhan, jadi bisa diakses keyboard dan screen reader. Animasi dan suara mati kalau "reduce motion" aktif.

## 5. Teknik

- **State machine layar** dengan satu variabel `current`. Satu listener `keydown` global.
- **Penanda pilihan** di menu utama: bilah kuning yang bergerak ke tombol yang sedang fokus (GSAP), teks berubah navy.
- **Transisi layar**: tirai kuning miring menyapu layar memakai `clip-path` yang dianimasikan GSAP. Arah sapuan berbalik saat kembali.
- **Efek suara** dibuat langsung dengan Web Audio (oscillator), tanpa file audio sama sekali. Suara baru bisa berbunyi setelah interaksi pertama (Press start).
- **Pilihan mode diingat** di localStorage (`azka-mode`). Pengunjung baru selalu masuk ke mode profesional.
- Halaman `/play/` memakai `canonical` ke halaman utama supaya mesin pencari tidak menganggapnya duplikat.

## 6. Yang bisa diubah

- Teks menu dan petunjuknya: array `menu` di bagian atas `src/pages/play.astro`.
- Daftar lomba: `quests` di `src/data/profile.ts`. Isi `project` dengan id proyek kalau lomba itu punya case study.
- Warna mode game: variabel `--g-*` di `body.game` dalam `play.astro`.

# Desain Dashboard TAPEM

Repositori ini berisi **desain antarmuka** Dashboard TAPEM, aplikasi administrasi internal
Pemerintah Kabupaten PALI. Isinya dokumen acuan pengembangan dan sumber desain yang membangun
berkas FigCraft.

Ini **bukan** aplikasi berjalan. Tidak ada backend, database, API, maupun integrasi eksternal di
sini. Semua tampilan digambar sebagai frame di FigCraft dengan data contoh fiktif.

## Pratinjau desain

Cuplikan dari kanvas `dashboard-tapem.figcraft`. Seluruh isinya memakai data contoh fiktif.

**Desktop (1440px)**

<p>
<img src="assets/preview/desktop-login.png" width="420" alt="Login">
<img src="assets/preview/desktop-dashboard.png" width="420" alt="Dashboard, Admin Utama">
</p>
<p>
<img src="assets/preview/desktop-surat-masuk.png" width="420" alt="Surat Masuk, Daftar">
<img src="assets/preview/desktop-nota-dinas.png" width="420" alt="Nota Dinas, Detail">
</p>
<p>
<img src="assets/preview/desktop-pegawai.png" width="420" alt="Detail Pegawai">
<img src="assets/preview/desktop-pengguna.png" width="420" alt="Pengguna &amp; Hak Akses, Daftar">
</p>

**Ponsel (360px)**

<p>
<img src="assets/preview/mobile-login.png" width="128" alt="Login ponsel">
<img src="assets/preview/mobile-dashboard.png" width="128" alt="Dashboard ponsel">
<img src="assets/preview/mobile-surat-masuk-daftar.png" width="128" alt="Surat Masuk, Daftar ponsel">
<img src="assets/preview/mobile-filter.png" width="128" alt="Panel filter ponsel">
<img src="assets/preview/mobile-nota-dinas-detail.png" width="128" alt="Nota Dinas, Detail ponsel">
<img src="assets/preview/mobile-profil-saya.png" width="128" alt="Profil Saya ponsel">
</p>

Gambar di `assets/preview/` hanya cuplikan; daftar lengkapnya ada di bagian
[Cakupan desain saat ini](#cakupan-desain-saat-ini). Untuk memperbarui, ekspor ulang frame dari
FigCraft ke folder itu.

## Isi repositori

| Berkas | Isi |
|---|---|
| `PRD.md` | Kebutuhan produk, aturan bisnis, matriks hak akses. Dokumen dengan kewenangan tertinggi untuk isi |
| `WORKFLOW.md` | Alur kerja per pengguna, langkah demi langkah, beserta penanda bagian yang belum diputuskan |
| `UI_UX.md` | Token warna, tipografi, komponen, dan aturan tampilan. Tertinggi untuk tampilan |
| `SESSION.md` | Catatan pembangunan: apa yang sudah dibuat, keputusan yang diambil, dan cacat yang sudah diperbaiki |
| `design/` | Sumber kebenaran desain: skrip yang membangun seluruh frame |
| `dashboard-tapem.figcraft` | Hasil build: berkas yang dibuka di FigCraft |
| `assets/Logo_PALI.png` | Lambang resmi Kabupaten PALI |
| `assets/preview/` | Cuplikan PNG beberapa frame, dipakai untuk pratinjau di README |
| `buka-figcraft.sh` | Membuka FigCraft dengan port kontrol aktif |

Bila ketiga dokumen acuan bertentangan, urutan kewenangannya: `PRD.md`, lalu `WORKFLOW.md`, lalu
`UI_UX.md`. Benturan dilaporkan, bukan diputuskan sendiri.

## Prasyarat

- **Node.js** 18 atau lebih baru. Tidak ada dependensi npm; seluruh skrip memakai modul bawaan Node.
- **FigCraft CLI** (`figcraft-cli`) di `PATH`, untuk membangun berkas `.figcraft`.
- **Font Source Sans 3** terpasang. Bila belum:
  `fc-cache -f` setelah menyalin berkas TTF ke `~/.local/share/fonts/`.
- **ImageMagick** (opsional), hanya untuk memeriksa hasil render secara manual.

## Membangun hasil desain

```bash
cd design
node run.mjs                                              # menyusun design/script.json
figcraft-cli run script.json --out ../dashboard-tapem.figcraft
node verify.mjs                                           # memeriksa hasil build
```

`node verify.mjs` memeriksa hal yang tidak kelihatan dari isi skrip, memakai geometri **nyata**
hasil auto layout:

- tabrakan antar frame tingkat atas,
- frame yang keluar dari kanvas atau tidak bernama,
- teks yang lebih lebar dari kotak induknya,
- **tinggi layar yang bergeser**: tinggi ponsel bertinggi `hug` baru diketahui setelah build,
  sedangkan `run.mjs` memakai angka tetap dari build sebelumnya. Bila isi sebuah layar berubah,
  tinggi hasil build berbeda dari yang diasumsikan, dan laporan menunjuk layar mana
  (`layout.json` menyimpan angka yang diasumsikan itu),
- celah horizontal lebih dari 140px di dalam satu baris, supaya ruang mati tidak kembali.

Perintah ini keluar dengan kode 1 bila ada masalah. **Jangan lewati langkah ini**: keempat kelas
cacat pertama pernah terjadi dan hanya tertangkap lewat pemeriksaan ini, bukan dengan membaca kode.

## Melihat hasil di FigCraft

```bash
./buka-figcraft.sh
```

Skrip ini membuka `dashboard-tapem.figcraft` dengan port kontrol 9222. Port itu dipakai sesi agen
untuk menulis langsung ke jendela yang sedang dilihat, bukan ke sesi headless yang tidak terlihat.

Bila FigCraft sudah terbuka tanpa port kontrol, tutup dulu jendelanya lalu jalankan skrip lagi.

## Struktur `design/`

| Berkas | Peran |
|---|---|
| `build.mjs` | Seluruh token, komponen, dan layar. Berkas terpenting di repositori ini |
| `icons.mjs` | Path ikon Lucide beserta pemeriksa validitas path |
| `run.mjs` | Menyusun `script.json`, `layout.json`, dan menata posisi frame di kanvas per modul |
| `verify.mjs` | Pemeriksa hasil build |
| `script.json` | Hasil generate; tidak disimpan di repositori karena dibuat ulang oleh `run.mjs` |
| `layout.json` | Hasil generate; tinggi layar yang diasumsikan tata letak, dibaca `verify.mjs` |

Setiap layar adalah satu fungsi ekspor di `build.mjs`. Menambah layar berarti menambah fungsi di
sana dan mendaftarkannya di `run.mjs` lewat `D()` (desktop) atau `M()` (ponsel) di dalam blok
modulnya, bukan menyalin gaya tabel atau tombol.

## Cakupan desain saat ini

98 frame di kanvas: 88 frame isi (45 desktop 1440px dan 43 ponsel 360px) ditambah 10 judul blok
modul. Dua frame isi adalah lembar rujukan (token desain dan catatan pembangunan), sisanya
86 layar aplikasi: 43 desktop dan 43 ponsel.
Kanvas disusun **per modul** mengikuti urutan sidebar. Setiap blok berisi judul, satu baris layar
desktop mengikuti alur kerja, dan satu baris layar ponsel dari alur yang sama.

- **Login dan sesi**: masuk, galat masuk, konfirmasi keluar.
- **Dashboard** untuk empat peran: Admin Utama, Admin, Atasan, Staf.
- **E-Surat**: Surat Masuk (daftar, tambah, detail, filter), Surat Keluar (daftar, buat nomor,
  nomor dialokasikan, lengkapi pencatatan, detail, batalkan, filter), **Nota Dinas** (daftar,
  tambah, detail, batalkan, filter), dan Disposisi (daftar, berikan, detail, filter).
- **Daftar Pegawai**: daftar, detail, tambah, filter.
- **Pengguna & Hak Akses**: daftar pengguna, atur role, konfirmasi role, filter.
- **Keadaan antarmuka**: kosong, kosong karena filter, memuat, gagal, validasi gagal, tidak
  berwenang, tidak ditemukan.

Rincian per frame, termasuk posisi di kanvas dan catatan cacat yang pernah diperbaiki, ada di
`SESSION.md`.

## Aturan yang dipegang

- Desain **tidak boleh mendahului aturan**. Bagian bertanda `[TERBUKA]` di `WORKFLOW.md` tidak
  digambar sebelum diputuskan.
- Satu komponen dipakai ulang di seluruh layar. Tidak ada gaya tabel atau tombol yang ditulis ulang
  per halaman.
- Data contoh selalu fiktif: "Pegawai Contoh n", "Instansi Contoh", nomor `100/1/11/2026`.
- Tidak ada warna, ukuran, jarak, atau radius di luar token `UI_UX.md` bagian 2.
- Tidak ada teks yang melewati kotaknya, dan `verify.mjs` menolak build bila itu terjadi.

## Berkontribusi

1. Baca ketiga dokumen acuan lebih dulu: `PRD.md`, `WORKFLOW.md`, `UI_UX.md`.
2. Periksa tanda pada butir terkait di `WORKFLOW.md`. Bila `[TERBUKA]`, tanyakan lebih dulu.
3. Ubah `design/build.mjs`, bukan berkas `.figcraft` secara langsung. Berkas `.figcraft` adalah
   hasil build dan akan ditimpa.
4. Jalankan ketiga perintah build di atas sampai `verify.mjs` lolos.
5. Catat layar, keputusan, dan cacat yang diperbaiki di `SESSION.md`.

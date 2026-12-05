# CMD session
cmd --resume 82beb167-2b9e-4846-86d9-4f299c0f5b39


# SESSION.md: Catatan Pembangunan Desain Dashboard TAPEM

Dokumen kerja untuk melacak desain yang sudah dibuat. Acuan pengembangan: `PRD.md`, `WORKFLOW.md`,
dan `UI_UX.md`. Alur kerja per pengguna ada di `WORKFLOW.md`.
Alat: FigCraft (MCP), berkas `dashboard-tapem.figcraft`.

Status: **Tahap 13 (versi mobile) selesai untuk delapan kelompok. Semua modul punya versi
mobile: Surat Masuk, Surat Keluar, Nota Dinas, Pegawai, Disposisi, Pengguna & Hak Akses,
tiga dashboard, dan login. Dua puluh tujuh layar mobile tersedia.**

---

## 0. Laporan Pemeriksaan (antislop, mode during)

Dials: ENERGY 1 / RHYTHM 1 / MOTION 1 (aplikasi administrasi, UI_UX bagian 1).

| Butir | Status | Bukti |
|---|---|---|
| R-02 tanpa em dash | PASS | Teks UI dan nama frame tanpa em dash |
| R-03 responsif | BELUM | Baru lebar 1440; versi mobile menyusul |
| R-17/R-38 data | PASS | Semua angka adalah data contoh fiktif, tidak diklaim nyata |
| R-23 aset | PASS | Lambang yang dipakai adalah berkas resmi `assets/Logo_PALI.png` dari pengguna, bukan logo karangan. Tanpa foto; nama "Pegawai Contoh n" |
| R-24 navigasi | PASS | Sidebar sesuai UI_UX 3.1: 6 menu untuk Admin Utama, 5 menu untuk Atasan dan Staf (tanpa Pengguna & Hak Akses) |
| R-25 kontras | PASS | Semua pasangan teks yang benar-benar dipakai dihitung ulang setelah ganti aksen; terendah 4,63:1 (muted di atas surfaceAlt). Teks menu lama `#B9C6D6` 4,15:1 diganti `#D3E4DA` 5,44:1. Tahap 5 dihitung ulang: badge semantik 6,37 sampai 9,37:1, tenggat bahaya 8,31:1 |
| R-27 keadaan UI | PASS | Tujuh keadaan digambar sebagai frame 24 sampai 30: kosong, kosong karena filter, memuat, gagal, validasi, tidak berwenang, tidak ditemukan |
| R-29 palet | PASS | 1 aksen (hijau lambang `#076533`) + netral + semantik status saja. Emas lambang tidak dipakai di UI |
| R-01/R-10/R-12/R-13 | PASS | Tanpa blur, glow, bayangan dekoratif. Ornamen sidebar memakai gradient putih transparan satu warna, sesuai pengecualian 1.2a (bagian 6d) |
| R-11 radius | PASS | 4px konsisten, tanpa pill |
| R-05 komposisi | PASS | Komposisi mengikuti isi kerja, bukan template landing |
| R-26/R-35 interaksi | N/A | Keluaran berupa desain statis di FigCraft, bukan aplikasi berjalan. Verifikasi dilakukan dengan render tiap frame dan pemeriksaan visual, bukan klik |

Catatan R-35: setiap frame dirender dan diperiksa satu per satu setelah build (`screenshot` untuk 01, 02, 03).
Tidak ada klaim "sudah diklik" karena tidak ada aplikasi yang dijalankan pada tahap desain.
Tahap 5 diperiksa dengan `figcraft-cli export --node` untuk 10, 11, dan 12, lalu dibaca sebagai gambar.

---

## 1. Keputusan Awal

| Hal | Keputusan | Dasar |
|---|---|---|
| Peran yang digambar lebih dulu | Admin Utama | UI_UX 5.2; PRD 3.5 dan 6.4 |
| Halaman pertama | Dashboard | Permintaan pengguna |
| Font | Source Sans 3 (Regular, Semibold, Bold) | UI_UX 2.2 |
| Ikon | Lucide, stroke 1.75 | UI_UX 2.5 |
| Radius | 4px untuk semua elemen | UI_UX 2.4 |
| Warna | Hanya token UI_UX 2.1 | UI_UX 2.1 |
| Dark mode | Tidak dibuat | UI_UX 1.2 melarang; di luar MVP |
| Lambang instansi | `assets/Logo_PALI.png`, hanya di sidebar 32px. Logo di topbar dihapus 27 November 2026 karena sudah ada di sidebar | UI_UX 3.1; aset resmi dari pengguna. **UI_UX 3.2 masih mencantumkan lambang di topbar dan perlu diperbarui** |
| Aksen warna | Hijau tua lambang `#076533`, bukan biru tua lama | UI_UX 2.1, disetujui 25 November 2026 |

### 1b. Lambang dan Palet

Lambang resmi Kabupaten PALI sudah tersedia, jadi aturan UI_UX 3.1 ("jika logo resmi tersedia,
gunakan") berlaku. Warna dominan lambang diukur langsung dari berkasnya:

| Warna | Hex | Dipakai |
|---|---|---|
| Hijau tua (perisai) | `#076533` | Aksen utama: sidebar, tombol primer, tautan aktif |
| Hijau hover | `#054B26` | Hover tombol primer (kontras putih 10,29:1) |
| Hijau soft | `#E1EDE7` | Latar item aktif di permukaan putih |
| Emas (pita lambang) | `#D4C033` | **Tidak** dipakai di UI, hanya di dalam berkas logo |

Warna lama biru tua `#1F3A5F`, `#172C48`, `#E8EDF4` sudah **tidak dipakai lagi**.

Teks menu di atas hijau harus ikut berubah, karena nilai lama gagal kontras:

| Peran | Lama | Kontras lama | Baru | Kontras baru |
|---|---|---|---|---|
| Teks menu tidak aktif | `#B9C6D6` | 4,15:1 gagal | `#D3E4DA` | 5,44:1 lolos |
| Label grup menu | `#A6B6CB` | 3,49:1 gagal | `#C8DCD0` | 5,00:1 lolos |

Penerapan: `logo()` di `design/build.mjs` memanggil `image.place` dengan berkas aset langsung,
jadi logo ikut terbangun setiap `node run.mjs` dan tidak hilang saat build ulang. Tidak ada salinan
logo di dalam pohon proyek selain berkas aslinya di `assets/`.

Font Source Sans 3 dipasang ke `~/.local/share/fonts/tapem` (3 berkas TTF dari rilis Adobe).
Jika ingin dilepas: hapus folder tersebut lalu jalankan `fc-cache -f`.

## 2. Struktur Berkas

```
Desain/
├── PRD.md
├── UI_UX.md
├── WORKFLOW.md                 alur kerja per pengguna, rujukan aturan
├── SESSION.md
├── assets/
│   └── Logo_PALI.png           lambang resmi, dipakai di sidebar
├── buka-figcraft.sh              buka FigCraft dengan port kontrol 9222
├── dashboard-tapem.figcraft      hasil build (dibuka di FigCraft)
└── design/
    ├── build.mjs                 token + komponen + layar (sumber kebenaran)
    ├── icons.mjs                 path ikon Lucide + pemeriksa path
    ├── run.mjs                   penyusun script + tata letak kanvas
    ├── verify.mjs                pemeriksa tabrakan frame hasil build
    └── script.json               hasil generate
```

Build ulang:

```bash
cd design && node run.mjs && figcraft-cli run script.json --out ../dashboard-tapem.figcraft && node verify.mjs
```

`node verify.mjs` memeriksa hal yang tidak terlihat dari script: tabrakan antar frame tingkat atas
memakai geometri **nyata** hasil auto layout, frame di luar kanvas, dan frame tanpa nama. Keluar
dengan kode 1 bila ada masalah, jadi jangan lewati langkah ini.

Pemeriksaan ini ada karena satu kesalahan nyata: catatan kanvas bertinggi `hug` bertambah dari 200px
menjadi 248px setelah dua baris ditambahkan, tanpa posisinya diubah. Ujungnya melewati frame Atasan
dan menutupinya. Memeriksa angka yang diminta di script tidak akan menangkap kasus itu, karena
tinggi sebenarnya baru diketahui setelah auto layout dijalankan.

Setelah build, muat ulang berkas di jendela yang terbuka (MCP `open_file` dengan `reload: true`) lalu periksa
tiap frame dengan `screenshot`. Build headless menulis berkas; jendela baru ikut menampilkan setelah dimuat ulang.

## 2b. Cara Kerja dengan FigCraft (mode attach)

Sesi Command Code harus menggambar ke jendela FigCraft yang sedang dilihat, bukan ke sesi headless
yang tidak terlihat. Itu memerlukan port kontrol.

1. `~/.commandcode/mcp.json` memakai `figcraft-cli mcp --attach 9222` (cadangan asli: `mcp.json.bak`).
2. FigCraft harus dijalankan dengan port kontrol:

   ```bash
   ./buka-figcraft.sh
   ```

   Skrip ini membuka `dashboard-tapem.figcraft`, menyalakan port 9222, dan memakai ulang aplikasi
   yang sudah berjalan lewat port itu bila ada. Kalau FigCraft sudah terbuka tanpa port kontrol,
   skrip berhenti dan meminta jendela itu ditutup lebih dulu (port kontrol hanya bisa dinyalakan
   saat aplikasi dijalankan).
3. Setelah skrip dijalankan, mulai sesi Command Code. Periksa dengan `inspect_ui`: nilainya harus
   bukan `"backend": "headless"`.

Port lain: `FIGCRAFT_CONTROL_PORT=9333 ./buka-figcraft.sh`, lalu samakan `--attach` di `mcp.json`.

## 3. Kanvas Saat Ini

Tata letak dua kolom: layar di kolom kiri, rujukan di kolom kanan. Posisi dihitung di `design/run.mjs`
lewat konstanta (`SCREEN_H` 900, `GAP` 280, `COL_RIGHT` 1520) dan pembantu `nextRow()`, bukan angka
yang ditulis ulang di setiap panggilan.

| Frame | Posisi | Ukuran | Isi |
|---|---|---|---|
| `01 · Dashboard, Admin Utama` | x 0, y 0 | 1440 × 900 | Dashboard Admin Utama |
| `02 · Dashboard, Atasan` | x 0, y 1180 | 1440 × 900 | Dashboard Atasan |
| `03 · Dashboard, Staf` | x 0, y 2360 | 1440 × 900 | Dashboard Staf |
| `04 · Surat Masuk, Daftar` | x 0, y 3540 | 1440 × 900 | Daftar surat masuk 10 baris + pagination |
| `05 · Surat Masuk, Tambah` | x 0, y 4720 | 1440 × 900 | Form tambah + unggah dokumen |
| `06 · Surat Masuk, Detail` | x 0, y 5900 | 1440 × 900 | Informasi, disposisi, pratinjau PDF |
| `07 · Daftar Pegawai` | x 0, y 7080 | 1440 × 900 | Daftar pegawai 10 baris + pagination |
| `08 · Detail Pegawai` | x 0, y 8260 | 1440 × 900 | Empat kartu: identitas, kepegawaian, kontak, akun |
| `09 · Tambah Pegawai` | x 0, y 9440 | 1440 × 900 | Form pegawai + pilihan hubungan akun |
| `10 · Disposisi, Berikan` | x 0, y 10620 | 1440 × 900 | Form disposisi + pratinjau surat |
| `11 · Disposisi, Daftar` | x 0, y 11800 | 1440 × 900 | Daftar disposisi 10 baris + pagination |
| `12 · Disposisi, Detail` | x 0, y 12980 | 1440 × 900 | Informasi, riwayat status, status WhatsApp, dokumen |
| `00 · Token Desain` | x 1520, y 0 | 720 × 1166 | Lembar rujukan warna, tipografi, jarak, radius |
| `13 · Surat Keluar, Daftar` | x 0, y 14160 | 1440 × 900 | Daftar surat keluar 10 baris, tiga status |
| `14 · Surat Keluar, Buat Nomor` | x 0, y 15340 | 1440 × 900 | Form dua field wajib + penjelasan penomoran |
| `15 · Surat Keluar, Nomor Dialokasikan` | x 0, y 16520 | 1440 × 900 | Nomor besar + Salin Nomor + data terkunci |
| `16 · Surat Keluar, Lengkapi` | x 0, y 17700 | 1440 × 900 | Pelengkap metadata + unggah PDF final |
| `17 · Surat Keluar, Detail` | x 0, y 18880 | 1440 × 900 | Informasi, pembatalan nomor, dokumen kosong |
| `18 · Surat Keluar, Batalkan Nomor` | x 0, y 20060 | 1440 × 900 | Modal konfirmasi + alasan wajib |
| `19 · Login` | x 0, y 21240 | 1440 × 900 | Kartu 400px, keadaan bersih |
| `22 · Login, Galat` | x 0, y 22420 | 1440 × 900 | Pesan umum, tanpa menunjuk field |
| `20 · Pengguna & Hak Akses, Daftar` | x 0, y 23600 | 1440 × 900 | Daftar pengguna 8 baris |
| `21 · Pengguna, Atur Role` | x 0, y 24780 | 1440 × 900 | Role + izin per modul |
| `23 · Pengguna, Konfirmasi Role` | x 0, y 25960 | 1440 × 900 | Modal konfirmasi ubah role |
| `24 · Keadaan Kosong` | x 0, y 27140 | 1440 × 900 | Daftar kosong tanpa filter |
| `25 · Keadaan Kosong, Filter Aktif` | x 0, y 28320 | 1440 × 900 | Tidak ada hasil + Atur Ulang Filter |
| `26 · Keadaan Memuat` | x 0, y 29500 | 1440 × 900 | Kerangka datar 8 baris |
| `27 · Keadaan Gagal` | x 0, y 30680 | 1440 × 900 | Alert bahaya + Coba Lagi |
| `30 · Keadaan Validasi Gagal` | x 0, y 31860 | 1440 × 900 | Ringkasan galat + fokus field |
| `28 · Keadaan Tidak Berwenang` | x 0, y 33040 | 1440 × 900 | Halaman Staf membuka halaman terlarang |
| `29 · Keadaan Tidak Ditemukan` | x 0, y 34220 | 1440 × 900 | Data tidak ditemukan |
| `42 · Dashboard, Admin` | x 0, y 1180 | 1440 × 900 | Dashboard peran Admin |
| `31 · Filter, Surat Masuk` | x 0, y 35400 | 1440 × 900 | Panel filter terbuka |
| `32 · Filter, Surat Keluar` | x 0, y 36580 | 1440 × 900 | Panel filter terbuka |
| `33 · Filter, Disposisi` | x 0, y 37760 | 1440 × 900 | Panel filter terbuka |
| `34 · Filter, Pegawai` | x 0, y 38940 | 1440 × 900 | Panel filter terbuka |
| `35 · Filter, Pengguna` | x 0, y 40120 | 1440 × 900 | Panel filter terbuka |
| `36 · Nota Dinas, Daftar` | x 0, y 41300 | 1440 × 900 | Daftar nota dinas 6 baris |
| `37 · Nota Dinas, Tambah` | x 0, y 42480 | 1440 × 900 | Form + ketentuan penomoran |
| `38 · Nota Dinas, Detail` | x 0, y 43660 | 1440 × 900 | Informasi, pembatalan, dokumen |
| `39 · Nota Dinas, Batalkan` | x 0, y 44840 | 1440 × 900 | Modal konfirmasi pembatalan |
| `40 · Filter, Nota Dinas` | x 0, y 46020 | 1440 × 900 | Panel filter terbuka |
| `41 · Konfirmasi Keluar` | x 0, y 47200 | 1440 × 900 | Modal konfirmasi keluar |
| `Catatan pembangunan, Tahap 1 sampai 10` | x 1520, y 1206 | 720 × 776 | Catatan ringkas di kanvas |

Catatan kanvas sengaja ditaruh di kolom kanan, bukan di celah antara layar. Alasannya: catatan
memakai tinggi `hug`, jadi tingginya bertambah setiap baris ditambah. Saat masih 8 baris tingginya
200px dan muat di celah 280px antara Admin dan Atasan; setelah menjadi 10 baris tingginya 248px
sehingga ujungnya di y 1188 melewati Atasan yang mulai di y 1180, dan catatan menutupi layar itu.
Di kolom kanan tidak ada isi lain di bawah catatan, jadi masalahnya tidak akan berulang.

Kalau nanti ada catatan atau layar baru, periksa tabrakan dengan menghitung kotak frame
(`x..x+width`, `y..y+height`), bukan hanya melihat gambar pada zoom kecil.

## 4. Layar 1: Dashboard (Admin Utama)

Struktur mengikuti UI_UX 5.2 untuk role Admin/Admin Utama.

**App shell**
- Sidebar 240px, latar `--color-primary`, teks putih.
- Menu sesuai UI_UX 3.1, tanpa menu tambahan: Dashboard, E-Surat (Surat Masuk, Surat Keluar, Disposisi), Daftar Pegawai, Pengguna & Hak Akses.
- Item aktif: latar putih 10% + garis kiri putih 3px.
- "Modul Mendatang" tidak ditampilkan.
- Topbar 56px: breadcrumb, nama pengguna, peran, tombol Keluar. Tanpa ikon lonceng.

**Isi**
- Baris judul: H1 "Dashboard" + keterangan "Data per 24 November 2026".
- 4 kartu ringkasan kecil: Surat Masuk, Surat Keluar, Disposisi, Pegawai.
- Panel kiri "Aktivitas terbaru": 8 baris (aksi, pelaku, waktu).
- Panel kanan "Ringkasan disposisi": tabel 7 baris dengan kolom Perihal, Penerima, Tenggat, Status.
- Kaki tabel: "Menampilkan 1-7 dari 42 data" dan "Berikutnya".

**Aturan yang diterapkan**
- Badge status hanya memakai istilah PRD: Menunggu, Diproses, Selesai, Dibatalkan.
- Tenggat lewat dan belum selesai: teks bahaya + label "Terlambat".
- Tenggat dalam 3 hari: teks peringatan.
- Angka dan tanggal memakai tabular-nums.
- Tanpa gradient, bayangan dekoratif, emoji, grafik.

**Data contoh** bersifat fiktif sesuai UI_UX 12.1: "Pegawai Contoh n", nomor agenda `0148`, nomor surat `100/9/11/2026`.

## 4b. Layar 2 dan 3: Dashboard (Atasan, Staf)

Isi mengikuti tabel role pada UI_UX 5.2 secara persis, tanpa kolom atau widget tambahan.

**Atasan** (pengguna "Pegawai Contoh 8", peran Atasan)
- Kartu: Surat Masuk 128, Disposisi belum selesai 9, Mendekati tenggat 3, Surat Keluar 96.
- Baris 1: panel "Surat masuk terbaru" (5 baris: No. Agenda, Asal Surat, Perihal, Tgl. Diterima) dan panel "Disposisi belum ditindaklanjuti" (5 baris: Perihal, Penerima, Tenggat, Status).
- Baris 2: panel "Mendekati tenggat" selebar konten (Perihal, Pemberi, Penerima, Tenggat, Status) 3 baris.

**Staf** (pengguna "Pegawai Contoh 9", peran Staf)
- Kartu: Disposisi diterima 18, Belum dikerjakan 4, Sedang diproses 2, Mendekati tenggat 3.
- Satu panel "Disposisi saya" 8 baris: Surat Masuk, Perihal, Pemberi, Tgl. Disposisi, Tenggat, Status.
- Urutan baris mengikuti tenggat terdekat (UI_UX 5.2).

**Aturan yang diterapkan**
- Menu "Pengguna & Hak Akses" tidak tampil untuk Atasan dan Staf (UI_UX 3.1 dan 10).
- Label status tetap hanya Menunggu, Diproses, Selesai, Dibatalkan.
- Tanggal disposisi selalu sama atau setelah tanggal surat diterima, supaya data contoh tidak saling bertentangan.
- Tenggat terlambat tetap memakai label "Terlambat"; tenggat dalam 3 hari memakai warna peringatan.
- Panel memakai komponen yang sama dengan Dashboard Admin (`dataPanel`), sehingga padding sel 12px, header tabel, dan kaki tabel seragam di ketiga layar.

## 5. Yang Sengaja Belum Dibuat

- Grafik: tidak termasuk MVP (UI_UX 5.2).
- Keadaan memuat, kosong, gagal: akan dibuat sebagai frame terpisah per daftar.
- Versi mobile: menyusul setelah alur desktop disetujui.

## 5b. Aturan Skala: Menambah Modul Baru

Dashboard depan sekarang dirancang untuk menerima modul baru tanpa dirombak.
Keputusan (disetujui 25 November 2026):

| Hal | Aturan |
|---|---|
| Bentuk dashboard | Hibrida. Dashboard depan tetap ringkas; setiap modul baru memiliki dashboard sendiri di dalam grup sidebar-nya |
| Kartu ringkasan | Maksimum 8 kartu (dua baris). Lebar mengisi, 4 kolom `1fr`, kartu ke-5 membungkus ke baris berikutnya |
| Panel | Maksimum 2 panel per dashboard depan, dipilih berdasarkan hak akses |
| Aktivitas terbaru | Satu-satunya panel lintas modul. Label modul per baris baru ditambahkan setelah modul kedua benar-benar ada |
| Sidebar | Satu entri di `NAV` (`design/build.mjs`), bukan pemanggilan `item()` baru. Grup baru memakai bentuk `{ group, items }` |
| Isi dashboard | Dipilih berdasarkan hak akses, bukan ditampilkan semua ke semua peran |

Penerapan di kode:

- `statRow()` di `design/build.mjs` menggantikan baris kartu lama. `gridRows` dihitung dari jumlah kartu,
  karena nilai bawaan grid menyisakan baris kosong.
- Kondisi sekarang (4 kartu per layar) menghasilkan render **identik bit-per-bit** dengan versi sebelumnya
  pada ketiga dashboard; sudah dibandingkan dengan `compare -metric AE`.
- Uji 8 kartu dilakukan di berkas terpisah di luar proyek: tinggi baris 184px (84 + 16 + 84),
  lebar kartu tetap 276px, panel di bawah menyesuaikan.
- UI_UX 5.2 diperbarui: baris ringkasan boleh sampai 8 kartu.

## 6. Butir PRD 14 yang Menyentuh Dashboard

Dashboard tidak memuat aturan yang belum diputuskan. Tidak ada `TODO(keputusan-PRD-14.x)` di layar ini.
Nomor agenda pada data contoh hanya tampilan, bukan aturan pembentukan (PRD 14 no.1).
Nilai "mendekati tenggat = 3 hari" adalah asumsi tampilan (UI_UX 5.5), bukan aturan bisnis.

## 6b. Layar Surat Masuk (Tahap 3)

Tiga layar mengikuti UI_UX 5.3 dan WORKFLOW Alur A1–A4.

| Layar | Isi |
|---|---|
| `04 · Surat Masuk, Daftar` | Toolbar (pencarian + Filter), 8 kolom, 10 baris, footer jumlah + pagination |
| `05 · Surat Masuk, Tambah` | Form dua kolom: data surat di kiri, unggah dokumen di kanan |
| `06 · Surat Masuk, Detail` | Informasi Surat + Disposisi Surat Ini (kiri 40%), Dokumen Surat dengan pratinjau PDF (kanan 60%) |

### Keputusan: kolom "Status" pada UI_UX 5.3

UI_UX 5.3 menyebut kolom **Status** dan **Status Disposisi**. PRD 4.2.B.1 juga menyebut "Status surat",
tetapi **tidak pernah menetapkan nilai apa saja yang sah** untuk status surat. Ini sudah dicatat sebagai
celah di `WORKFLOW.md` 8.1.

Keputusan (25 November 2026, disetujui pengguna): daftar memakai **satu kolom "Status Disposisi"** saja.
Alasan: semua kondisi surat sudah terwakili status disposisinya, dan tidak ada status baru yang dikarang.
Akibatnya UI_UX 5.3 dan PRD 4.2.B.1 perlu diperbarui; untuk sementara desain mengikuti keputusan ini.

### Aturan yang diterapkan

- Lebar kolom berjumlah tepat **1128px** (`TABLE_INNER_W` di `build.mjs`): 1440 layar - 240 sidebar
  - 48 padding konten - 24 padding sel. `dataTable()` menolak build bila jumlahnya tidak pas, supaya
  tidak ada kolom terpotong atau sisa ruang.
- Nomor agenda berupa input yang dapat diisi, dengan keterangan "Diisi manual. Aturan penomoran
  belum ditetapkan (PRD 14 no.1)". Tidak ada aturan penomoran yang dibuat sendiri.
- Tombol **Berikan Disposisi** digambar di detail surat sesuai UI_UX 5.3, tetapi aksinya belum dibuat;
  layar Pemberian Disposisi masuk tahap berikutnya.
- Badge status memakai empat istilah PRD saja: Menunggu, Diproses, Selesai, Dibatalkan.
- Pratinjau PDF adalah bidang halaman berisi teks contoh fiktif, bukan berkas PDF sungguhan.
- Teks panjang memakai lebar tetap agar membungkus di dalam kotaknya (`paragraph()`), bukan melimpah
  ke luar.

### Cacat yang ditemukan saat render dan sudah diperbaiki

Ditemukan dengan memeriksa render, bukan dengan membaca kode. Dicatat supaya tidak terulang.

| Cacat | Penyebab |
|---|---|
| Tanggal terpotong "20 November 2…" | Kolom tanggal 100px, kurang dari 132px yang dibutuhkan pada 12px |
| Tombol pagination terpotong "elum", "rikut" | Tombol diberi lebar tetap 32px, padahal teksnya lebih panjang |
| Kolom Aksi terpotong | Lebar kolom dijumlah 1152px, seharusnya 1128px setelah dikurangi padding sel |
| Header AKSI tidak rata kanan | `sizingH: 'fill'` dipasang pada sel berlebar tetap, sehingga lebarnya diabaikan |
| Baris disposisi melar ratusan piksel | Baris memakai tinggi `'fill'`, membagi seluruh sisa ruang kartu |
| Teks PDF menembus tepi kanan | `txt()` tanpa lebar membuat teks satu baris panjang |
| Teks bantu terpotong di kartu dokumen | Sama, tanpa lebar tetap |

## 6c. Layar Daftar Pegawai (Tahap 4)

Tiga layar mengikuti UI_UX 5.7 dan WORKFLOW Alur C. Dibangun sebelum Pemberian Disposisi karena
penerima disposisi dipilih dari modul ini (WORKFLOW C3).

| Layar | Isi |
|---|---|
| `07 · Daftar Pegawai` | 8 kolom PRD 5.2.A, pencarian nama/NIP, 10 baris, pagination |
| `08 · Detail Pegawai` | Empat kartu: Identitas, Informasi Kepegawaian, Informasi Kontak, Informasi Akun |
| `09 · Tambah Pegawai` | Form dua kolom + kotak Hubungan Akun (Buat akun baru / Hubungkan / Tanpa akun) |

### Keputusan: nilai Status Kepegawaian

PRD 5.2.A menyebut kolom **Status Kepegawaian**, tetapi tidak menetapkan nilai apa saja yang sah.
Keputusan (25 November 2026, disetujui pengguna): pilihan status **diatur lewat konfigurasi**, bukan
ditulis sebagai daftar tetap di kode. Desain memakai nilai contoh netral (Tetap, Kontrak) hanya untuk
menggambar, dan form memakai dropdown yang daftar pilihannya berasal dari konfigurasi.

Ini berbeda dari keputusan kolom Status pada Surat Masuk: di sana kolomnya dihapus karena tidak ada
nilai yang masuk akal selain status disposisi; di sini kolomnya berguna, hanya daftar nilainya yang
belum diputuskan.

### Aturan yang diterapkan

- Empat kartu detail memakai susunan label kiri 180px muted, sesuai UI_UX 5.7.
- Data yang ditampilkan hanya yang tercantum PRD 5.2.B. Tidak ada data kepegawaian tambahan
  (PRD 14 no.10 masih terbuka).
- Status akun memakai tiga label UI_UX 5.7: `Aktif` (sukses), `Belum Ada Akun` (netral),
  `Nonaktif` (netral).
- Kotak Akun Aplikasi pada form mengikuti PRD 5.2.D: data pegawai tidak harus punya akun login.

### Pengaman baru: lebar judul kolom

`assertHeaderFits()` di `build.mjs` menolak build bila judul kolom lebih lebar dari kolomnya. Ambangnya
**7,5px per karakter**, diukur dari render nyata (rata-rata 7,0; tertinggi 7,4 pada "Pangkat/Golongan"),
bukan ditebak.

Cacat yang ditemukan lewat pemeriksaan ini, setelah render pertama:

| Cacat | Penyebab |
|---|---|
| "STATUS AKUN" menabrak "STATUS KEPEGAWAIAN" | Kolom 128px, judul butuh 126px sehingga tidak ada sisa jarak |
| Kolom pencarian berbunyi "nomor, asal surat, atau perihal" di Daftar Pegawai | Placeholder ditulis keras di `dataTable()`, sekarang jadi parameter |
| Tombol Simpan terpotong di form pegawai | Tinggi kartu melebihi sisa layar 900px; gap dirapatkan 16px ke 12px |
| "Status Kepegawaian" hanya setengah lebar | `wide: false` dipakai padahal dua kolom seharusnya seimbang |
| Tombol "Ubah Data" memakai ikon plus | Ikon salah; ditambah ikon `pencil` |

## 6d. Ornamen Garis Gelombang di Sidebar (Tahap 4, direvisi 27 November 2026)

Permintaan pengguna: mengisi ruang kosong di dasar sidebar dengan "Abstract Wave Lines, Gradient Wave,
atau Blend Lines".

**Ini bertabrakan dengan UI_UX 1.2**, yang melarang gradient pada background dan ilustrasi dekoratif
tanpa nilai fungsi. Saya sampaikan konfliknya. Versi pertama (25 November 2026) memakai dua garis
gelombang satu warna. Pengguna menilai garis saja kurang bagus, lalu meminta ornamen dibuat lebih
penuh dengan catatan "soal aturan nanti disesuaikan" (27 November 2026). Versi sekarang memakai
pita gradient, kontur, dan garis aksen:

| Hal | Ketentuan |
|---|---|
| Warna | Hanya putih transparan di atas `--color-primary`. Tanpa warna kedua, tanpa blur, tanpa bayangan, tanpa animasi |
| Bentuk | Tujuh pita (gradient mendatar, alpha 5,5%), delapan belas kontur tipis (alpha 8 sampai 23%, tebal 0,9 sampai 1,35px), dua garis aksen (alpha 26 dan 30%) |
| Posisi | Dasar sidebar, setelah spacer `fill`, jadi tetap di dasar berapa pun jumlah menunya (diperiksa pada Admin Utama dan Atasan) |
| Dapat dimatikan | `SIDEBAR_WAVE = false` di `design/build.mjs` |

UI_UX 1.2 belum disesuaikan; pengecualian ini tetap tercatat sebagai **1.2a** dan perlu diperbarui
agar cocok dengan keadaan sekarang.

Implementasi: `sidebarWave()` di `build.mjs` menggambar vektor dengan area 216 x 220 (`clip: true`).
Semua garis memakai satu faktor kerapatan yang sama per x, sehingga garis mengumpul dan meregang
bersama tanpa saling menyilang.

Cacat yang diperbaiki saat render (27 November 2026):

| Cacat | Penyebab dan perbaikan |
|---|---|
| Tepi keras membentuk kotak di kiri dan kanan | Gradient mendatar dinormalkan ke kotak bentuknya. Pita yang melewati tepi area membuat titik nol gradient jatuh di luar area, sehingga ujungnya terpotong lurus. Diperbaiki dengan path pita yang berhenti tepat di 0 dan `WAVE_W`, ditambah gradient tiga titik (nol di kedua ujung) |
| Pita menutup ke dasar area sehingga terbentuk kotak | Pita terakhir ditutup sampai dasar area. Sekarang tiap pita hanya bidang di antara dua garis berurutan |
| "path is not valid SVG path data" | Penggabungan path sisi atas dan sisi bawah kehilangan pemisah. Diperbaiki pada `waveRibbon()` |
| Garis terpotong lurus di dasar ornamen | Garis yang melewati dasar area dipangkas oleh `clip`. Ditambah lapisan `fade-bawah` (`WAVE_FADE_H` 72px) berisi gradient warna sidebar dari transparan ke pekat, jadi garis memudar sebelum tepi. Warna kedua tidak dipakai, hanya alpha dari `--color-primary` |

Catatan lama: spacer `fill` ditaruh sebelum gelombang supaya ornamen duduk di dasar sidebar, bukan
menempel di bawah item menu terakhir (versi pertama terlihat melayang di tengah).

## 6e. Layar Disposisi (Tahap 5, 29 November 2026)

Tiga layar mengikuti UI_UX 5.4 dan 5.5 serta WORKFLOW Alur A5, A9, A10.

| Layar | Isi |
|---|---|
| `10 · Disposisi, Berikan` | Form halaman (bukan modal) di kiri 640px, pratinjau surat di kanan |
| `11 · Disposisi, Daftar` | 8 kolom PRD 4.4, pencarian, 10 baris, pagination |
| `12 · Disposisi, Detail` | Informasi Disposisi + Riwayat Status + Status WhatsApp di kiri 448px, surat terkait + pratinjau PDF di kanan |

### Aturan yang diterapkan

- Form: Surat hanya baca (nomor + perihal), Pegawai Penerima sebagai dropdown yang dapat dicari
  (UI_UX 4.2, WORKFLOW C3), Isi Instruksi wajib, Tenggat Waktu opsional, Pemberi otomatis dari akun.
- **Satu penerima per disposisi** (PRD 14 no.6 belum diputuskan, UI_UX 5.4). Tidak ada pemilih ganda.
- Teks bantu "Pegawai akan menerima pemberitahuan melalui WhatsApp", dan alert inline bahwa disposisi
  tetap tersimpan bila pengiriman gagal (PRD 4.2.B.5, UI_UX 5.4).
- **Tidak ada unggah laporan tindak lanjut** dan tidak ada kolom catatan hasil: PRD 14 no.7 belum
  diputuskan (UI_UX 5.5).
- Detail memakai kontrol **dropdown status + tombol Perbarui** di baris judul (UI_UX 5.5).
  Modal konfirmasi pembatalan belum digambar karena modal adalah komponen tersendiri.
- Riwayat Status berupa garis waktu vertikal sederhana: badge, pelaku, waktu. Titik berwarna
  mengikuti status, teks label selalu ada (UI_UX 2.1 aturan 3).
- Status Pengiriman WhatsApp memakai badge UI_UX 4.4 (`Terkirim`, `Gagal`, `Menunggu kirim`) dan
  tombol **Kirim Ulang** di kepala kartu.
- Kolom daftar berjumlah tepat 1128px. Lebar Pemberi dan Penerima dinaikkan ke 132px karena
  "Pegawai Contoh 8" terpotong pada 112px.
- Badge status hanya empat istilah PRD. Tenggat lewat memakai label **Terlambat**, tenggat dalam
  3 hari memakai warna peringatan (UI_UX 5.5).

### Keputusan: komponen bersama

`infoCard()` dan `documentCard()` diekstrak dari layar 06 dan 08 supaya layar 10 dan 12 memakai
kartu yang sama (UI_UX 12.2 melarang menulis ulang gaya kartu per halaman). Sebelum dipakai untuk
layar baru, render 01 sampai 09 dibandingkan piksel per piksel dengan build sebelumnya:
**identik, 0 piksel berbeda** pada semua frame lama.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Isi Instruksi melimpah ke kanan | `textArea()` memakai `txt()` tanpa lebar. Sekarang memakai paragraf dengan lebar `fill` |
| Paragraf pratinjau PDF melimpah di kolom sempit | Lebar paragraf ditulis keras 601px, cukup untuk layar 06 tetapi tidak untuk layar 10. Sekarang `'fill'` |
| "Pegawai Cont..." terpotong di kolom Pemberi dan Penerima | Kolom 112px. Dinaikkan ke 132px, kolom Perihal dan Instruksi disesuaikan agar total tetap 1128px |
| Kartu Riwayat Status terpangkas | `h: 'fill'` memasang tinggi kartu di bawah tinggi isinya, sehingga baris ketiga terpotong. Sekarang `hug`, dan kartu WhatsApp mengisi sisa ruang |
| Kartu WhatsApp terpotong di dasar layar | Kolom kiri butuh 866px dari 732px. Jarak antarkartu dirapatkan 16px ke 12px, kepala riwayat 48px ke 40px, baris riwayat 56px ke 44px |
| Tombol Perbarui Status salah bentuk | UI_UX 5.5 meminta dropdown status + tombol Perbarui, bukan satu tombol aksi. Sekarang `inlineSelect()` + tombol di baris judul |
| Tiga em dash di teks UI | R-02 melarang em dash. Diganti tanda kurung |

## 6f. Layar Surat Keluar (Tahap 6, 29 November 2026)

Enam layar mengikuti UI_UX 5.6 (revisi 29 November 2026) dan WORKFLOW Alur B yang baru dikunci.
Alur berubah: **nomor diambil lebih dulu**, dokumen dibuat dan ditandatangani di luar aplikasi,
lalu pencatatan dilengkapi.

| Layar | Isi |
|---|---|
| `13 · Surat Keluar, Daftar` | 9 kolom PRD 4.3, tiga status, kolom Dokumen berisi keadaan berkas |
| `14 · Surat Keluar, Buat Nomor` | Tanggal Surat + Periode Nomor (hanya baca) + Perihal, panel cara kerja |
| `15 · Surat Keluar, Nomor Dialokasikan` | Nomor 24px + Salin Nomor, alert nomor tidak dapat dipakai ulang, data terkunci |
| `16 · Surat Keluar, Lengkapi` | Nomor dan tanggal hanya baca, field pelengkap, unggah PDF final |
| `17 · Surat Keluar, Detail` | Informasi, keterangan, Pembatalan Nomor, dokumen keadaan kosong |
| `18 · Surat Keluar, Batalkan Nomor` | Modal 480px, alasan wajib, tombol bahaya |

### Pertentangan yang saya laporkan dan cara menyelesaikannya

Satu hal dalam spesifikasi **bukan sekadar penegasan, tetapi mengubah aturan lama**:

| Hal | Aturan lama | Keputusan baru |
|---|---|---|
| Waktu nomor terkunci | UI_UX 5.6 versi lama: nomor di layar form hanya **pratinjau**, nomor resmi dikunci saat data disimpan | Nomor **benar-benar terbit saat tombol Ambil Nomor** ditekan, sebelum dokumen dibuat |
| Pembatalan nomor | UI_UX 5.6 versi lama: "belum diputuskan, jangan membuat tombol Edit nomor atau Hapus" | Dibuat sebagai **Batalkan Nomor** dengan alasan wajib (menjawab PRD 14 no.4) |

Saya tidak diam-diam mengikuti yang baru. Label "Pratinjau nomor" dari UI_UX 5.6 dihapus, dan
perubahannya dicatat di tabel "Yang berubah dari versi sebelumnya" pada UI_UX 5.6.

### Keputusan yang diterapkan

- **Hak akses:** Admin, Atasan, dan Staf sama-sama boleh mengambil nomor, mengikuti permission.
  Aksi utama bernama **Buat Nomor Surat**, bukan "Tambah Surat".
- **Periode nomor** mengikuti tanggal surat. Ditegaskan pada dua tempat di layar 14: field
  "Periode Nomor" hanya baca, dan teks bantu "bukan tanggal hari ini".
- **Tiga status** saja: Dialokasikan (peringatan), Tercatat (sukses), Dibatalkan (netral).
  Ini juga menutup celah WORKFLOW 8.1 untuk surat keluar.
- **Tanpa approval.** Ditegaskan sebagai alert info di layar 16.
- **Pembatalan wajib alasan**, dan alert menyebut audit log (PRD 11).
- Status Dialokasikan berarti **belum ada dokumen**, jadi kartu dokumen menampilkan keadaan
  kosong "Belum ada dokumen diunggah." Menampilkan pratinjau di sana akan bertentangan dengan
  peringatan di atasnya.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Kolom DOKUMEN kosong padahal data ada | Pemetaan `{ dok }` dibuat setelah baris dipetakan, sehingga tidak pernah terpakai. Pemetaan dipindah ke dalam fungsi pemetaan baris |
| Kolom DOKUMEN berisi "Lihat", menduplikasi Aksi | Isi kolom diganti keadaan berkas: `PDF` atau `Belum ada` |
| "Belum ada" menyentuh batas kolom | Kolom Dokumen 68px dinaikkan ke 86px; Perihal, Tujuan, Jenis, Dicatat Oleh, Status disesuaikan agar total tetap 1128px |
| Layar 14 menampilkan nomor yang sudah terbit padahal tombol masih "Ambil Nomor" | Satu layar mencampur dua keadaan. Dipecah menjadi 14 (sebelum alokasi) dan 15 (sesudah alokasi) |
| `Cannot access 'docCell' before initialization` | `const docCell` dideklarasikan setelah dipakai. Dipindah ke atas deretan baris |
| Detail surat berstatus Dialokasikan menampilkan pratinjau PDF | Bertentangan dengan peringatan "dokumen belum diunggah". `documentCard()` diberi keadaan `empty` |
| Pratinjau PDF surat keluar menampilkan nomor dan perihal surat masuk | `documentCard()` diberi parameter `number` dan `subject` |

## 6g. Layar Login dan Pengguna & Hak Akses (Tahap 7, 30 November 2026)

Lima layar menutup dua halaman terakhir MVP. Setelah ini semua halaman di PRD sudah punya desain.

| Layar | Isi |
|---|---|
| `19 · Login` | Kartu 400px terpusat, lambang, nama aplikasi, dua field, tombol Masuk |
| `22 · Login, Galat` | Keadaan galat: satu pesan umum, tepi kata sandi bahaya |
| `20 · Pengguna & Hak Akses, Daftar` | Nama, Username, Role, Status Akun, Aksi |
| `21 · Pengguna, Atur Role` | Informasi akun + pilihan role + izin per modul |
| `23 · Pengguna, Konfirmasi Role` | Modal 480px, role lama dan baru, tombol spesifik |

### Aturan yang diterapkan

- **Login** mengikuti UI_UX 5.1 persis: tanpa ilustrasi, tanpa "Daftar", tanpa "Lupa kata sandi",
  dan galat ditulis "Username atau kata sandi salah." tanpa menunjuk field mana yang salah.
- Login tidak memakai sidebar, karena halaman ini tampil sebelum aplikasi terbuka.
- **Permission sebagai kotak centang per modul** (E-Surat, Pegawai, Pengguna), bukan per nama role
  (PRD 3.6, WORKFLOW D2). Tiap modul menampilkan hitungan "n dari m izin".
- Perubahan role memakai **modal konfirmasi** dengan teks tombol spesifik "Ubah Role".
- Alert menegaskan perubahan role dan permission masuk **audit log** (PRD 11).
- Daftar pengguna hanya untuk yang berhak. Menu Pengguna & Hak Akses tetap tidak tampil bagi Atasan
  dan Staf (UI_UX 3.1, 10).
- Status akun memakai label yang sudah dipakai modul Pegawai: `Aktif` dan `Nonaktif`.

### Yang tidak dibuat, dan alasannya

- **Menambah pengguna baru** dan **reset kata sandi**: tidak ada di PRD 5.8 dan tidak di Alur D.
  Akun dibuat lewat modul Pegawai ("Buat akun baru", PRD 5.2.D), jadi tidak diduplikasi di sini.
- **Konfigurasi sistem** (WORKFLOW D3): daftar konfigurasinya belum dirinci di PRD. Tetap tertahan.
- **Lupa kata sandi**: UI_UX 5.1 melarang kecuali diputuskan terpisah.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Layar Login menampilkan galat sekaligus kosong | Satu frame mencampur keadaan bersih dan galat. Dipecah: 19 bersih, 22 galat, memakai `loginCard()` yang sama |
| Kode kolom daftar pengguna berbelit | Ada `slice()` dan penyesuaian lebar otomatis yang menyembunyikan jumlah kolom. Diganti lebar eksplisit yang berjumlah 1128px |
| Tinggi field kata sandi dipatok | Keadaan galat menambah baris pesan tetapi tinggi field tetap, sehingga pesan terpotong. Tinggi kini mengikuti keadaan |

## 6h. Keadaan UI (Tahap 8, 30 November 2026)

Tujuh layar menutup UI_UX bagian 6, yang sebelumnya hanya punya satu keadaan (dokumen kosong).
Keadaan digambar memakai **tabel dan halaman yang sama** dengan layar aslinya, supaya terlihat
bahwa hanya isinya yang berubah.

| Layar | Keadaan |
|---|---|
| `24 · Keadaan Kosong` | Belum ada data, tanpa tombol Atur Ulang Filter karena tidak ada filter aktif |
| `25 · Keadaan Kosong, Filter Aktif` | "Tidak ada data yang sesuai dengan pencarian." + filter yang dipakai + **Atur Ulang Filter** |
| `26 · Keadaan Memuat` | Kerangka datar 8 baris setinggi baris asli, ditambah teks "Memuat data…" |
| `27 · Keadaan Gagal` | Ikon peringatan, "Data tidak dapat dimuat. Silakan coba lagi." + **Coba Lagi** |
| `30 · Keadaan Validasi Gagal` | Ringkasan 3 galat di atas form, pesan per field, cincin fokus pada field pertama yang salah |
| `28 · Keadaan Tidak Berwenang` | Halaman Staf membuka Pengguna & Hak Akses; menu itu tidak tampil di sidebar-nya |
| `29 · Keadaan Tidak Ditemukan` | "Data tidak ditemukan." + kembali ke daftar |

### Aturan yang diterapkan

- **Kerangka tanpa animasi berkilau** (UI_UX 6). Baris kerangka memakai tinggi 48px yang sama
  dengan baris isi, jadi tabel tidak melompat saat data datang.
- **Toolbar berubah saat gagal**: pencarian dan tombol Filter disembunyikan, diganti judul tabel.
  Keduanya tidak berguna sebelum data berhasil diambil.
- **Kaki tabel** menulis "Tidak ada data" ketika totalnya nol, bukan "Menampilkan 1-0 dari 0 data".
- **Tidak berwenang** memakai akun Staf sungguhan (Pegawai Contoh 9) dan sidebar-nya memang tanpa
  menu Pengguna & Hak Akses, sesuai UI_UX 3.1 dan 10.
- **Validasi** memakai cincin fokus 2px primer pada field pertama yang salah (UI_UX 4.1).
- Tanpa ilustrasi di semua keadaan (UI_UX 6).

### Keputusan: komponen keadaan didalam `dataTable`

Keadaan menjadi parameter `state` di `dataTable()`, bukan komponen baru. Alasannya: ketujuh keadaan
dipakai oleh lima daftar (surat masuk, surat keluar, disposisi, pegawai, pengguna), dan menulis
ulang tabel untuk tiap keadaan akan melanggar UI_UX 12.2. Kolom surat masuk juga dipindah ke
`SURAT_MASUK_COLS()` supaya layar 04 dan 24 sampai 27 tidak mungkin berbeda kolom.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Cincin fokus tidak muncul (runtuh jadi 1px) | Cincin digambar `absolute` dengan lebar `'fill'`, dan elemen absolut tidak bisa memakai `'fill'`. Diganti pembungkus berpadding 3px yang mengikuti auto layout |
| Kerangka memuat nyaris tak terlihat | Diisi `surfaceAlt` yang hampir sama dengan putih kartu (1,03:1) dan garis `border` tipis. Sekarang diisi `--color-border` tanpa garis tepi |
| Label "Memuat data…" menempel di kiri | Teks tanpa lebar. Sekarang `sizingH: 'fill'` dengan teks rata tengah |
| Pencarian dan Filter tetap tampil saat data gagal | Toolbar tidak mengikuti keadaan. Sekarang disembunyikan saat gagal |
| Kaki tabel menulis "Menampilkan 1-0 dari 0 data" | Rumus rentang tidak menangani total nol. Sekarang menulis "Tidak ada data" |

## 6i. Perbaikan Ikon Chevron Dropdown (30 November 2026)

Permintaan pemilik produk: ikon dropdown terlihat kebesaran dan tidak proporsional dengan fieldnya.

Penyebabnya bukan kesalahan geometri: panah chevron digambar **16px dengan stroke 1.75**, sama
seperti ikon lain, tetapi di dalam field setinggi 36px ia terbaca lebih berat daripada teks 14px
di sebelahnya. Diperiksa dengan memotong render di sekitar dropdown (perbesaran 500 persen),
bukan hanya melihat gambar penuh.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Ukuran chevron | 16px | **12px**, lalu **5x5** (keputusan akhir pemilik produk) |
| Stroke | 1.75 | **1.5** |
| Tempat | `selectField()` | `selectField()` dan `inlineSelect()` lewat satu konstanta |

Nilai disimpan sebagai `SELECT_CHEVRON` dan `SELECT_CHEVRON_WEIGHT` di `design/build.mjs`, dipakai
kedua komponen, supaya dropdown di form dan pemilih status di baris judul tidak berbeda ukuran.
Aturan ini dicatat di UI_UX 2.5 sebagai pengecualian ukuran ikon.

**Penetapan akhir 30 November 2026:** pemilik produk menyesuaikan sendiri chevron pada field
Jenis Kelamin di layar 09 menjadi **5x5, stroke 1.5**. Nilainya dibaca langsung dari jendela FigCraft
lewat `get_node` (node 1882, masih `dirty: true` dan belum tersimpan di berkas) lalu dijadikan
konstanta, supaya seluruh dropdown di aplikasi memakai ukuran yang sama. Tanpa langkah ini, layar 09
sudah 5x5 di jendela tetapi hasil build akan mengembalikannya ke 12px.

Regresi: hanya empat layar yang berubah, dan itu memang layar yang punya dropdown (09, 10, 12, 16).
Layar lain, termasuk 01, 04, 19, 24, dan 30, **identik piksel per piksel**.

## 6j. Perbaikan Teks Melewati Kotak (30 November 2026)

Laporan pemilik produk: teks "Hanya berkas PDF, maksimal 10 MB. Nama dan ukuran berkas
ditampilkan setelah dipilih." melewati kotak kartunya di layar 05.

Penyebabnya lebar tetap **436px** yang diwarisi dari versi lama kolom dokumen. Kolom dokumen
sekarang 376px, dan kartu berpadding 24px, jadi ruang teks yang tersedia hanya **328px**.
Paragraf 108px lebih lebar dari ruangnya, sehingga teks melimpah ke luar kartu.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Lebar paragraf | 436px (tetap) | `'fill'` (mengikuti ruang kartu) |

### Pengaman baru: `verify.mjs` memeriksa teks yang melewati kotak

Cacat ini tidak terlihat dari membaca kode, jadi ditambahkan pemeriksaan yang menolak build
bila ada simpul teks yang lebih lebar dari ruang isi induknya (lebar induk dikurangi padding
kiri-kanan, toleransi 0,5px untuk pembulatan auto layout).

Pemeriksaan sengaja memakai **geometri hasil build**, bukan angka di script: lebar teks dengan
`'fill'` baru diketahui setelah auto layout dijalankan, jadi memeriksa angka yang diminta tidak
akan menangkap kasus ini.

Dibuktikan bekerja: dengan cacat 436px dikembalikan sementara, pemeriksa menolak build dengan
`Hanya berkas PDF, maksimal 10 MB. Nama dan ukuran berkas ditampi (436px) di dalam Kartu Dokumen (328px)`.

Pemindaian seluruh berkas menemukan **hanya satu** teks yang melewati kotaknya, yaitu yang
dilaporkan. Layar lain bersih.

Regresi: hanya layar 05 yang berubah. 31 layar lain identik piksel per piksel.

## 6k. Panel Filter untuk Semua Daftar (Tahap 9, 30 November 2026)

Temuan pemilik produk: kelima daftar punya tombol **Filter**, tetapi tidak ada panel yang terbuka.
Tombol tanpa panel adalah kontrol mati (melanggar R-26 dan C-2), dan UI_UX 4.6 mewajibkan dropdown
melayang memakai bayangan modal.

| Frame | Layar | Field |
|---|---|---|
| 31 | Surat Masuk, Daftar | Rentang Tanggal, Asal Surat, Status Disposisi |
| 32 | Surat Keluar, Daftar | Bulan, Tahun, Rentang Tanggal |
| 33 | Disposisi, Daftar | Status, Penerima, Rentang Tanggal |
| 34 | Daftar Pegawai | Jabatan, Status Pegawai |
| 35 | Pengguna & Hak Akses | Role, Status Akun |

### Keputusan

- **Satu komponen `filterPanel()`** dipakai kelima daftar, isinya diturunkan dari `FILTER_FIELDS`.
  Tidak ada gaya filter yang ditulis ulang per halaman (UI_UX 12.2).
- **Popover, bukan modal penuh layar.** Filter dipakai sambil membaca tabel, jadi tabel tetap
  terlihat. Modal penuh tetap hanya untuk aksi merusak.
- **Tombol Filter menampilkan jumlah aktif** (`Filter · 2`). Tanpa ini, daftar kosong akibat filter
  terasa seperti galat.
- **Filter layer Pengguna (Role, Status Akun)** belum ada di UI_UX 5.8. Saya tetapkan karena keduanya
  kolom pada tabel itu, dan mencatatnya di UI_UX 5.8. Bila tidak dikehendaki, filter layar 35 dihapus
  tanpa memengaruhi layar lain.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Isi panel bertumpuk dan tumpang tindih | `h: 'hug'` pada elemen absolut tidak menghitung tinggi isi. Tinggi panel dipatok lewat isi yang mengalir normal, bukan `hug` pada pembungkus absolut |
| Panel tembus pandang, tabel terlihat menembusnya | Panel dibuat **sebelum** baris tabel, sehingga baris menimpanya (FigCraft menumpuk anak sesuai urutan pembuatan). Pembuatan panel dipindah ke akhir `dataTable()`, setelah kepala, isi, dan kaki |
| `effects` ditolak FigCraft | FigCraft menamai kekaburan bayangan **`radius`**, bukan `blur`. Diuji lebih dulu pada berkas percobaan sebelum dipakai |
| Bayangan berpotensi memotong panel | Dicek: `clip: true` tidak memotong bayangan anak di FigCraft, jadi token `--shadow-modal` tetap dipakai |

### Verifikasi

- `verify.mjs`: 37 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: layar tanpa tombol Filter **identik piksel per piksel**. Kelima layar daftar juga identik,
  karena keadaan tertutup tidak berubah (tombol tetap "Filter" tanpa angka).
- Kontras: penanda filter aktif 5,99:1, label 4,83:1, teks isi 14,68:1.
- Screenshot diambil dari jendela FigCraft lewat MCP setelah muat ulang.

## 6l. Modul Nota Dinas (Tahap 10, 30 November 2026)

Spesifikasi modul Nota Dinas dari pemilik produk. Pola diambil dari Surat Keluar karena mekanisme
pencatatan dan penomorannya hampir sama; yang berbeda hanya aturan penomoran.

| Frame | Isi |
|---|---|
| `36 · Nota Dinas, Daftar` | 8 kolom, 6 baris data contoh, filter bulan dan tahun |
| `37 · Nota Dinas, Tambah` | Nomor hanya baca, tanggal, perihal, tujuan, keterangan, unggah PDF |
| `38 · Nota Dinas, Detail` | Informasi, keterangan, pembatalan pencatatan, pratinjau dokumen |
| `39 · Nota Dinas, Batalkan` | Modal konfirmasi, alasan wajib, tanpa penghapusan permanen |
| `40 · Filter, Nota Dinas` | Panel filter terbuka (komponen `filterPanel` yang sama) |

### Aturan penomoran yang diterapkan

Format `KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN`, contoh `100/2/XI/2026`.

| Hal | Nota Dinas | Surat Keluar |
|---|---|---|
| Nomor urut di-reset | Setiap **tahun** | Setiap **bulan** |
| Bulan | **Romawi** (I sampai XII) | Angka (1 sampai 12) |
| Counter | **Terpisah** | Sendiri |

Simulasi `nextNotaNumber()` menghasilkan persis deret contoh spesifikasi, sudah diuji:
`100/1/I/2026`, `100/2/II/2026`, `100/3/III/2026`, `100/4/XI/2026`, lalu reset ke `100/1/I/2027`.
Perhatikan nomor urut **tidak** kembali ke 1 pada November 2026.

### Komponen yang dipakai ulang, tanpa menulis ulang

| Komponen | Dipakai untuk |
|---|---|
| `screenShell`, `sidebar`, `topbar`, `pageHead` | Kerangka halaman dan bilah atas |
| `dataTable` | Tabel daftar, pagination, kaki tabel |
| `field`, `selectField`, `textArea`, `fileUpload` | Seluruh isian form |
| `infoCard` | Kartu Informasi Nota Dinas |
| `documentCard` | Pratinjau dokumen di detail |
| `button`, `badge`, `alertBox`, `hline`, `paragraph`, `icon` | Elemen dasar |
| `filterPanel` | Panel filter daftar |
| Modal overlay dari pola frame 18 | Konfirmasi pembatalan |

Tidak ada komponen UI baru. Tambahan di `build.mjs` hanya helper penomoran
(`formatNotaNumber`, `nextNotaNumber`, `ROMAN_MONTHS`) dan lima fungsi layar. Ikon menu memakai
satu ikon baru `sticky-note` karena tidak ada ikon yang cocok di set yang sudah ada.

### Perubahan pada komponen bersama

`documentCard()` diberi parameter `body` dan judulnya kini mengikuti `name`. Sebelumnya judul kartu
ditulis keras "Dokumen Surat", sehingga layar Nota Dinas sempat berjudul salah. Nilai bawaan tidak
berubah, jadi Surat Masuk dan Surat Keluar tetap identik.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Kaki tabel menulis "1-5 dari 5" padahal ada 6 baris | `total` ditulis keras 5. Sekarang `rows.length` |
| Judul kartu dokumen berbunyi "Dokumen Surat" di halaman Nota Dinas | Judul ditulis keras di `documentCard`. Sekarang mengikuti parameter `name` |
| Isi pratinjau masih teks undangan rapat | Paragraf contoh ditulis keras. Sekarang parameter `body` |

### Verifikasi

- `verify.mjs`: 42 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: dibandingkan dengan build tanpa menu Nota Dinas. Selisih **seragam 902 piksel** di semua
  layar aplikasi dan **0 pada Login** (yang tidak punya sidebar), membuktikan satu-satunya perubahan
  pada layar lama adalah satu baris menu baru.
- Ornamen gelombang tetap di dasar sidebar: spacer menyusut 286px ke 244px, tidak bertabrakan.
- Data contoh nota memakai nama dan instansi fiktif sesuai UI_UX 12.1.

## 6m. Konfirmasi Keluar (Tahap 11, 30 November 2026)

Temuan pemilik produk: tombol **Keluar** di topbar tidak punya konfirmasi. FR-001 mewajibkan login
dan logout, dan UI_UX 4.6 mewajibkan modal untuk aksi yang menghapus keadaan sesi.

| Frame | Isi |
|---|---|
| `41 · Konfirmasi Keluar` | Modal 480px di atas dashboard, tombol Keluar dalam keadaan fokus |

### Keputusan

- **Modal, bukan menu tarik.** Keluar hanya satu aksi, jadi menu dropdown akan menambah satu
  ketukan tanpa manfaat.
- **Isi modal:** judul, peringatan bahwa perubahan belum tersimpan hilang, ringkasan sesi (nama,
  peran), pemberitahuan audit log, tombol **[Tetap Masuk] [Keluar]**.
- **Tombol Keluar di dalam modal memakai varian bahaya** karena mengakhiri sesi (UI_UX 4.1).
- **Halaman tetap terlihat di belakang** overlay 40%. Ini yang membedakan dengan modal pembatalan
  Surat Keluar dan Nota Dinas, yang memakai rangka latar; untuk keluar, pengguna perlu tetap
  mengenali halaman yang akan ia tinggalkan.
- Modal dipasang di `screenShell()`, jadi **otomatis tersedia untuk semua layar dan semua peran**.

### Komponen yang dipakai ulang

`modalOverlay()`, `ghostPage()`, `infoCard()`, `alertBox()`, `button()`, plus `setP` untuk cincin
fokus pada tombol pemicu. Dua helper overlay diekstrak dari pola frame 18 dan 23 supaya modal
berikutnya tidak menulis ulang nilai rgba dan ukuran latar.

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Halaman di belakang modal jadi gelap dua lapis | `ghostPage()` yang semula kosong dan overlay 40% saling menumpuk. Rangka latar dihapus untuk modal ini, halaman asli dibiarkan terlihat |
| Kartu rangka latar menonjol keluar overlay | `h: 'fill'` pada rangka menyebabkan tinggi runtuh ke 305px, dan posisinya ikut aliran layout. `ghostPage()` sekarang `absolute` dengan tinggi penuh |
| Judul halaman terdorong ke bawah | Rangka latar ikut mengalir dalam layout Content. Dengan `absolute`, isi halaman tidak lagi bergeser |
| `Cannot read properties of undefined (reading 'name')` | `screenShell()` tidak punya nilai bawaan `user`. Ditambah `DEFAULT_USER` yang dipakai bersama `topbar()` dan modal |

### Verifikasi

- `verify.mjs`: 43 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: 01, 36, 19, 18, dan 23 **identik piksel per piksel** dengan build sebelumnya.
- Kontras: teks modal 14,68:1, tombol bahaya 8,31:1, alert info 7,15:1.

## 6n. Audit Menyeluruh (1 Desember 2026)

Pemeriksaan ulang seluruh proyek sebelum melanjutkan. Yang diperiksa dan hasilnya:

| Pemeriksaan | Hasil |
|---|---|
| Build dari nol (`run.mjs` lalu `figcraft-cli run`) | Bersih, 9094 langkah, tanpa galat |
| `verify.mjs` | 43 frame, tidak ada tabrakan, tidak ada teks melewati kotak |
| Ekspor seluruh frame | 43 dari 43 berhasil, tidak ada PNG rusak |
| Frame kosong atau hampir kosong | Tidak ada; semua frame punya 1000+ warna |
| Em dash di sumber | 0 |
| Warna di luar token | Hanya `#00000026` (bayangan, alpha 0,15) dan `#00000066` (overlay, alpha 0,4). Keduanya sesuai UI_UX 2.4 |
| Radius di luar 4px | **Ditemukan satu**: cincin fokus 6px. Sudah diperbaiki ke 4px |
| Font | Hanya Source Sans 3 |
| Kontras seluruh pasangan teks yang dipakai | Lolos. Terendah 4,63:1 (teks bantu di surfaceAlt). Garis tepi `#9CA3AF` 2,54:1 bukan teks, sesuai token untuk hover input |
| Istilah status di luar PRD | Tidak ada |
| Label berbahasa Inggris | Tidak ada. "Filter" adalah istilah resmi UI_UX 4.1 |
| Nama instansi atau pejabat nyata di data contoh | Tidak ada. Kata "Dinas" hanya bagian istilah "Nota Dinas" |
| Total dan jumlah baris tiap tabel | Semua cocok, termasuk kaki tabel yang menyebut total nol |
| Setiap frame tercatat di dokumen | 43 dari 43 |
| Nomor layar yang dirujuk dokumen tetapi tidak ada | Tidak ada |
| Menu Pengguna & Hak Akses vs peran pengguna | Konsisten di 41 frame; hanya tampil untuk Admin Utama |
| Sinkronisasi Git | HEAD `fedc61c` sama dengan `origin/main` |
| `.commandcode/` di repositori | Tidak ada, sudah diabaikan `.gitignore` |
| Editan belum tersimpan di jendela FigCraft | Tidak ada (`dirty: false`) |

### Satu cacat yang diperbaiki

| Cacat | Penyebab |
|---|---|
| Cincin fokus memakai radius 6px, menyimpang dari token | Ditulis 6px agar cincin terlihat di luar sudut kotak. Tidak perlu: padding 3px sudah memberi jarak. Sekarang 4px, dan hasilnya tetap terbaca |

### Hal yang masih terbuka dan bukan cacat

- **Versi mobile belum dibuat.** UI_UX bagian 9 meminta 360px, 768px, dan 1280px; kanvas masih
  hanya berisi frame 1440px. Ini langkah berikutnya, bukan kelalaian.
- **Peran Admin belum punya dashboard.** Tiga dashboard yang ada memakai Admin Utama, Atasan, dan
  Staf. PRD 3.6 memberi Admin hak "Mengelola pengguna sesuai permission", jadi untuk peran ini
  perlu keputusan apakah menu Pengguna & Hak Akses ditampilkan.
- **WORKFLOW D3 (konfigurasi sistem)** tetap tertahan karena daftar konfigurasi belum dirinci PRD.

## 6o. Dashboard Peran Admin (Tahap 12, 1 Desember 2026)

Audit sebelumnya menemukan bahwa PRD mengenal **empat aktor** (Admin Utama, Admin, Atasan, Staf)
tetapi desain baru punya tiga dashboard. Dashboard peran Admin kini ditambahkan.

| Frame | Isi |
|---|---|
| `42 · Dashboard, Admin` | Susunan kartu dan panel sama dengan Admin Utama, peran topbar `Admin` |

### Keputusan

- **Isi dashboard sengaja identik dengan Admin Utama.** UI_UX 5.2 menaruh "Admin / Admin Utama"
  dalam satu baris tabel, jadi keduanya memakai kartu Surat masuk, Surat keluar, Disposisi,
  Pegawai dan panel Aktivitas terbaru serta Ringkasan disposisi. Membuat isi berbeda akan
  mengarang aturan yang tidak ada di PRD.
- **Menu Pengguna & Hak Akses tetap tampil untuk Admin.** Dasarnya PRD 3.6: baris "Mengelola
  pengguna" untuk Admin berbunyi "Sesuai permission", bukan "Tidak". Yang tidak boleh adalah
  "Mengelola role dan permission", dan itu dibatasi di layar atur role, bukan dengan
  menyembunyikan menu. Ini juga sesuai UI_UX 10.3: kondisi tampil diambil dari permission,
  bukan dari nama role yang ditulis keras.
- **Tidak ada komponen baru.** `dashboardAdmin()` diberi parameter `user`, dan
  `dashboardAdminRole()` hanya memanggilnya dengan peran Admin.

### Verifikasi

- `verify.mjs`: 44 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: frame 01, 02, 03, 36, dan 41 identik piksel per piksel dengan build sebelumnya.
- Peran pada topbar terbaca `Admin`, dan menu Pengguna & Hak Akses terlihat di sidebar.

## 6p. Versi Mobile (Tahap 13, 1 Desember 2026, bertahap)

Permintaan pemilik produk: kerjakan versi mobile **satu layar per tahap**, jangan membuat semuanya
sekaligus. Layar pertama: **daftar Surat Masuk di 360px**, dipilih karena tabel adalah bagian
tersulit untuk layar sempit.

| Frame | Layar |
|---|---|
| `43 · Mobile, Surat Masuk Daftar` | 360 x 800, tabel bergulir mendatar |
| `44 · Mobile, Drawer` | Drawer terbuka, pengguna dan Keluar di dasar |
| `45 · Mobile, Surat Masuk Tambah` | Form satu kolom, tombol selebar penuh |
| `46 · Mobile, Surat Masuk Detail` | Satu kolom, dokumen lewat tombol Buka |
| `47 · Mobile, Panel Filter` | Lembar dari bawah, rentang tanggal ditumpuk |
| `48 · Mobile, Dashboard` | Kartu 2 per baris, dua panel ditumpuk |
| `49 · Mobile, Login` | Kartu selebar layar, tombol Masuk selebar penuh |
| `49 · Mobile, Login Galat` | Keadaan galat login |
| `50 · Mobile, Dashboard Atasan` | Kartu 2 per baris, dua panel ditumpuk |
| `51 · Mobile, Dashboard Staf` | Kartu 2 per baris, panel Disposisi saya bergulir |
| `52 · Mobile, Surat Keluar Daftar` | Tabel 1128px dalam wadah bergulir, 4 baris 3 status |
| `53 · Mobile, Surat Keluar Buat Nomor` | Tanggal dan periode ditumpuk |
| `54 · Mobile, Surat Keluar Nomor Dialokasikan` | Nomor dan Salin ditumpuk, langkah berikutnya |
| `55 · Mobile, Surat Keluar Lengkapi` | Form satu kolom, unggah PDF final |
| `56 · Mobile, Surat Keluar Detail` | Informasi, keterangan, pembatalan di dasar |
| `57 · Mobile, Nota Dinas Daftar` | Tabel 1128px bergulir, nomor Romawi |
| `58 · Mobile, Nota Dinas Tambah` | Form satu kolom, ketentuan penomoran sebagai alert |
| `59 · Mobile, Nota Dinas Detail` | Informasi, dokumen lewat Buka Dokumen, pembatalan |
| `60 · Mobile, Daftar Pegawai` | Tabel 1128px bergulir, lima baris tiga status akun |
| `61 · Mobile, Detail Pegawai` | Empat kartu ditumpuk, label 108px |
| `62 · Mobile, Tambah Pegawai` | Form satu kolom, pilihan akun ditumpuk |
| `63 · Mobile, Disposisi Daftar` | Tabel 1128px bergulir, 4 baris empat status |
| `64 · Mobile, Disposisi Berikan` | Form satu kolom, surat dipecah dua field |
| `65 · Mobile, Disposisi Detail` | Informasi, instruksi, riwayat, status WhatsApp |
| `66 · Mobile, Pengguna Daftar` | Tabel 1128px bergulir |
| `67 · Mobile, Pengguna Atur Role` | Role + izin per modul, satu kolom |
| `68 · Mobile, Pengguna Konfirmasi Role` | Modal selebar layar dikurangi 24px |

### Yang berubah dibanding versi desktop

| Hal | Desktop | 360px |
|---|---|---|
| Sidebar | tetap 240px | menjadi drawer, dibuka lewat tombol menu 40px di bilah atas |
| Nama pengguna dan Keluar | di bilah atas | dipindah ke drawer, karena tidak muat bersama tombol menu |
| Judul dan aksi | satu baris | ditumpuk, tombol aksi selebar penuh |
| Tabel | 1128px utuh | **tetap 1128px** di dalam wadah bergulir 326px |
| Filter | tombol berteks | tombol ikon 36px |
| Pagination | nomor halaman 1 sampai 5 | hanya Sebelumnya dan Berikutnya |

### Keputusan: tabel tidak dipersempit

Tabel **tidak** diubah menjadi kartu atau dipersempit ke 328px. Delapan kolom tidak akan muat dan
isinya akan terpotong, sehingga melanggar UI_UX 4.3. Yang dipakai: wadah bergulir mendatar di
**dalam** kartu, sementara halaman sendiri tidak melebar. Ini persis yang diminta UI_UX 4.3
("di mobile: tabel dapat digulir horizontal di dalam wadahnya; halaman tidak boleh ikut bergulir
ke samping").

Karena gulir mendatar tidak selalu terlihat, ditambahkan satu bilah petunjuk:
"Geser ke samping untuk melihat kolom lain." beserta ikon panah.

### Verifikasi

- `verify.mjs`: 45 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Geometri: layar 360x800; `tabel-gulir` 326px, isinya `Tabel` 1128px, tidak melebarkan layar.
- Area sentuh: tombol menu 40x40, tombol pagination 40px, tombol filter 36px.
- Regresi: **44 frame lama identik piksel per piksel** dengan build sebelumnya.


### Kelompok kedua: drawer, form, detail, panel filter

| Hal | Keputusan |
|---|---|
| Drawer | Sidebar 240px di atas lapisan gelap; sisa 120px dibiarkan gelap agar terlihat dapat ditutup |
| Tombol menu dan tutup | 40x40, memenuhi area sentuh minimum |
| Pengguna dan Keluar | di dasar drawer, karena bilah atas tidak muat untuk keduanya |
| Form | satu kolom, setiap field selebar penuh, tombol Simpan lalu Batal di dasar |
| Detail | satu kolom berurutan: informasi, disposisi, dokumen |
| Pratinjau PDF | **tidak ditanam** di 360px; memakai tombol **Buka Dokumen** sesuai UI_UX 7 |
| Panel filter | menjadi lembar dari bawah setinggi isinya, bukan popover menempel tombol |
| Rentang tanggal | dua field ditumpuk, tidak sejajar, karena 328px terlalu sempit untuk dua tanggal |

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Drawer runtuh, isinya bertumpuk | Tinggi `fill` pada elemen absolut tidak mengikuti induk. Drawer diberi tinggi tetap `MOBILE_H` |
| Kartu tabel menimpa drawer | Drawer dibuat sebelum `Main`, dan FigCraft menumpuk anak sesuai urutan pembuatan. Pembuatan drawer dipindah ke akhir, setelah content |
| Nama merek terpotong di drawer | Tombol tutup sebaris dengan teks merek menyisakan 96px. Tombol tutup dipindah ke barisnya sendiri |
| Perihal terpotong di kartu informasi | `infoCard()` menulis nilai tanpa lebar, jadi satu baris dan terpotong. Nilai kini `sizingH: 'fill'` dan membungkus |
| Teks merek bergeser 24px di **semua layar desktop** | Padding `Brand` sempat dihapus saat menata drawer, menggeser teks secara global. Padding dikembalikan; ruang drawer diselesaikan dengan baris tutup terpisah |
| "Pemerintah Kabupaten PALI" melimpah di drawer | Ruang 148px vs teks 158px. Baris ini dipaksa `fill` dan membungkus dua baris, hanya di drawer |

Catatan: cacat "teks merek bergeser 24px" tertangkap karena seluruh 44 frame desktop dibandingkan
piksel per piksel setelah setiap perubahan. Tanpa perbandingan itu, pergeseran 24px akan lolos
sebagai "tampak normal".


### Kelompok ketiga: dashboard dan login

| Hal | Keputusan |
|---|---|
| Kartu ringkasan | grid 2 kolom, 4 kartu menjadi 2 baris (UI_UX 9) |
| Panel | ditumpuk satu kolom; dua panel berdampingan hanya menyisakan 158px per panel |
| Jumlah baris panel | dibatasi 3 dan 2 baris agar seluruh halaman pas di 800px |
| Login | kartu 400px tidak muat di 360px, jadi selebar layar dengan padding 16px |
| Tombol Masuk | selebar penuh, satu-satunya aksi di layar itu |

**Catatan tentang batas baris panel.** Dua panel penuh membuat panel kedua terpotong di tengah
baris, dan di render statis itu terlihat seperti cacat. Di aplikasi sebenarnya halaman bergulir,
tetapi frame ini sengaja disusun agar muat dalam satu viewport supaya tata letaknya terbaca utuh.
Hitungannya dicatat di komentar fungsi: 180 + 12 + 258 + 12 + 214 = 676 dari 712px ruang isi.

### Verifikasi

- `verify.mjs`: 52 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: **49 layar lama identik piksel per piksel**.
- Dashboard mobile: panel terakhir berakhir di y 778 dari 800, tidak terpotong.


### Kelompok keempat: dashboard Atasan dan Staf

Isi mengikuti UI_UX 5.2 untuk masing-masing peran; tidak ada kartu atau panel tambahan.

| Hal | Keputusan |
|---|---|
| Atasan | kartu 2 per baris, panel Surat masuk terbaru dan Disposisi belum ditindaklanjuti ditumpuk |
| Staf | satu panel Disposisi saya, empat kolom dalam wadah bergulir 640px |
| Jumlah baris | dibatasi 3 dan 2 baris agar susunan terbaca utuh dalam satu viewport |

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Panel Disposisi saya menyisakan ruang kosong besar di bawah 3 baris | Kartu, wadah gulir, dan tbody memakai `h: 'fill'`, sehingga tabel melar mengisi 300px padahal isinya 168px. Ketiganya diubah ke `hug` |

Setelah perbaikan, ujung panel Staf berada di 648 dari 800px, tidak ada ruang kosong.

### Verifikasi

- `verify.mjs`: 54 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: **52 layar lama identik piksel per piksel**.
- Dashboard Atasan berakhir di y 778, Staf di y 648; keduanya di dalam 800px.


### Kelompok kelima: modul Surat Keluar lengkap

Satu modul penuh versi mobile: daftar, buat nomor, nomor dialokasikan, lengkapi pencatatan, detail.

| Hal | Keputusan |
|---|---|
| Daftar | kolom sama dengan frame 13; tabel tetap 1128px dalam wadah bergulir 328px |
| Buat Nomor | tanggal dan periode ditumpuk, bukan sejajar; panel "Cara Kerja Penomoran" tetap ada |
| Nomor Dialokasikan | nomor dan tombol Salin ditumpuk, karena nomor 24px butuh sekitar 170px dan tombol 120px tidak muat sebaris |
| Lengkapi | semua field satu kolom; nomor dan tanggal tetap hanya baca |
| Detail | pembatalan ditaruh paling bawah, jauh dari aksi utama |
| Tombol utama | selebar penuh di semua layar |

### Catatan proses: berkas build sempat rusak

Saat menambah blok ini, penyuntingan berulang membuat `design/build.mjs` memuat blok layar mobile
dua kali (fungsi ganda, gagal kompilasi). Berkas dipulihkan dari commit terakhir dengan
`git checkout -- design/build.mjs`, lalu blok baru dimasukkan **sekali jalan** dari berkas
terpisah. Tidak ada pekerjaan yang hilang: 54 frame sebelumnya utuh, dan penambahan hanya
lima layar baru.

Pelajaran: untuk blok besar, tulis ke berkas sementara lalu tempel sekali, bukan beberapa
tambalan berurutan pada berkas yang sama.

### Verifikasi

- `verify.mjs`: 59 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: **54 layar lama identik piksel per piksel**.


### Kelompok keenam: modul Nota Dinas

Tiga layar mobile mengikuti pola Surat Keluar, dengan perbedaan isi sesuai spesifikasi Nota Dinas.

| Hal | Keputusan |
|---|---|
| Daftar | kolom sama dengan frame 36; nomor bulan Romawi dan urut tahunan tetap terbaca |
| Tambah | nomor dan tanggal ditumpuk, bukan sejajar seperti desktop |
| Tambah | ketentuan penomoran dipadatkan menjadi satu alert, bukan kartu terpisah seperti desktop, agar form tidak terlalu panjang di ponsel |
| Detail | dokumen lewat tombol **Buka Dokumen**, bukan pratinjau tertanam |
| Detail | pembatalan di paling bawah, jauh dari aksi ubah metadata |
| Tombol utama | selebar penuh di ketiga layar |

Nomor contoh mengikuti simulasi counter tahunan: `100/1/I/2026` sampai `100/4/XI/2026`, bukan
urutan baru yang dikarang.

### Verifikasi

- `verify.mjs`: 62 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: **59 layar lama identik piksel per piksel**.

### Keputusan: tinggi frame mobile mengikuti isi (1 Desember 2026)

Temuan pemilik produk: isi bagian bawah frame mobile terpotong. Contohnya frame 53 tidak menampilkan
tombol **Ambil Nomor**, sehingga developer tidak tahu bentuk aksi yang seharusnya.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Tinggi frame mobile | tetap 800px, `clip: true` | `hug` dengan **minimum 800px**, tanpa `clip` |
| Isi yang lebih panjang | terpotong | tampil seluruhnya |
| Tahu area yang terlihat | tersirat dari tinggi | garis putus-putus `batas-layar` pada y 800 |

Alasan memilih "tampilkan semua" dan bukan "biarkan terpotong": frame terpotong bukan konsistensi,
melainkan desain yang tidak lengkap. Elemen yang tidak terlihat tidak dapat diimplementasikan.

Tinggi setelah perubahan: 8 layar tetap 800px (daftar, login, drawer, filter, panel), 10 layar
tumbuh antara 867 dan 1075px.

### Cacat yang ditemukan saat menerapkan perubahan ini

| Cacat | Penyebab dan perbaikan |
|---|---|
| Tabel daftar **hilang seluruhnya** di frame 43, 52, dan 57 | Kartu bertinggi `fill` di dalam induk `hug` tidak mendapat ruang sehingga runtuh. `Content` diberi `minHeight` (800 dikurangi bilah atas dan padding) supaya anak `fill` tetap punya ruang, sementara layar panjang tetap tumbuh |

Cacat ini tertangkap karena setiap frame mobile diperiksa ulang setelah perubahan, bukan hanya
frame 53 yang dilaporkan. Tanpa pemeriksaan itu, tiga layar daftar akan dikirim dalam keadaan kosong.


### Kelompok ketujuh: modul Pegawai

| Hal | Keputusan |
|---|---|
| Daftar | kolom persis PRD 5.2.A, tabel 1128px dalam wadah bergulir; 5 baris mewakili tiga status akun |
| Detail | empat kartu ditumpuk; label dipersempit dari 180px ke 108px karena kartu hanya 328px, nilai tetap membungkus |
| Tambah | semua field satu kolom; tiga pilihan hubungan akun **ditumpuk vertikal**, karena sejajar tidak muat di 328px |
| Tombol utama | selebar penuh di ketiga layar |

### Verifikasi

- `verify.mjs`: 65 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Audit simpul: 21 frame mobile, tidak ada yang runtuh.
- Regresi: **44 frame desktop identik piksel per piksel**.
- Tombol Simpan dan Batal di form terlihat penuh, berkat tinggi frame yang mengikuti isi.


### Kelompok kedelapan: modul Disposisi

| Hal | Keputusan |
|---|---|
| Daftar | kolom persis PRD 4.4.A, tabel 1128px dalam wadah bergulir |
| Berikan | pratinjau surat di kanan tidak ikut; konteks surat dibaca dari field hanya baca |
| Berikan | field "Surat" dipecah menjadi nomor dan perihal, karena nilai gabungan 313px melebihi ruang input 270px |
| Detail | kontrol perbarui status ditumpuk: select selebar kartu, tombol selebar penuh |
| Detail | tombol Kirim Ulang dipindah ke bawah kartu, bukan di kepala kartu |

### Cacat yang ditemukan saat render dan sudah diperbaiki

| Cacat | Penyebab dan perbaikan |
|---|---|
| Nilai hanya baca melimpah keluar input | "100/9/11/2026 (Undangan Rapat Koordinasi Program)" 313px di ruang 270px. Dipecah dua field, hanya di mobile |
| Tombol Kirim Ulang terpotong | Sebagai aksi kepala kartu, judul 186px + tombol tidak muat dalam 328px. Dipindah ke bawah kartu, selebar penuh |
| Select status melewati tepi kartu | `inlineSelect` dipanggil dengan lebar tetap 328px padahal kartu berpadding 16px (ruang 296px). Kini menerima `'fill'` |
| Seluruh frame mobile menumpuk di y 0 | `mobileBottom` diinisialisasi dari `y` sebelum variabel itu ada, lalu `screen.height` dibaca 0. Diperbaiki: kursor digeser dengan jarak tetap `MOBILE_PITCH` dan dimulai setelah baris desktop |

### Catatan proses

Dua kesalahan saya sendiri di tahap ini, keduanya tertangkap pemeriksa:

1. `verify.mjs` sempat melaporkan **ratusan tabrakan palsu** karena semua frame mobile berada di
   y 0. Pemeriksa bekerja benar; datanya yang salah.
2. Perubahan field "Surat" mengenai **desktop dan mobile sekaligus**, membuat frame 10 berubah.
   Perbandingan piksel per piksel pada 44 frame desktop menangkapnya, dan desktop dikembalikan
   seperti semula.

### Verifikasi

- `verify.mjs`: 68 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: **44 frame desktop identik piksel per piksel**.


### Kelompok kesembilan: modul Pengguna & Hak Akses

Modul terakhir yang belum punya versi mobile. Dengan ini **semua modul di PRD punya versi desktop
dan ponsel**.

| Hal | Keputusan |
|---|---|
| Daftar | kolom persis UI_UX 5.8, tabel 1128px dalam wadah bergulir |
| Atur Role | informasi akun, pilihan role, lalu izin per modul ditumpuk |
| Atur Role | kotak centang **satu kolom**, bukan dua seperti desktop: label terpanjang "Membatalkan nomor surat keluar" tidak muat di setengah lebar 328px |
| Konfirmasi Role | modal 480px tidak muat; lebarnya 336px (layar dikurangi 24px), tombol ditumpuk |

### Cacat yang ditemukan saat render dan diperbaiki untuk desktop juga

| Cacat | Penyebab dan perbaikan |
|---|---|
| Tanda centang **menembus kotak** 16px | Ikon 12px dengan stroke 2,5: path centang selebar 20 unit dan garisnya keluar dari kotak. Diganti ikon 10px dengan stroke 1,75, pas di dalam kotak |

Cacat ini juga ada di **desktop** sejak awal, bukan hanya di mobile. Karena itu frame 21 desktop
ikut berubah, dan itu memang perbaikan. Dibandingkan berdampingan: centang lama keluar di sudut kiri
atas dan kanan bawah, yang baru rapi di dalam.

### Verifikasi

- `verify.mjs`: 71 frame, tidak ada tabrakan, tidak ada teks melewati kotak.
- Regresi: 43 dari 44 frame desktop identik; frame 21 berubah karena perbaikan centang.
- Audit simpul: tidak ada frame mobile yang runtuh.

### Sisa pekerjaan mobile

Kelima layar ini adalah kelompok pertama yang mewakili pola utama: daftar, navigasi, form, detail,
dan filter. Surat Keluar dan Nota Dinas kini lengkap. Yang belum punya versi mobile: modul pengguna, disposisi, keadaan kosong dan galat,
serta panel filter modul selain surat masuk.

Delapan layar yang ada mewakili semua pola: navigasi, daftar bergulir, form, detail, filter,
ringkasan, dan autentikasi. Sisanya mengikuti pola yang sama, jadi dapat dikerjakan per modul
bila diperlukan.

## 7. Langkah Berikutnya (menunggu persetujuan)

Urutan ini mengikuti ketergantungan di `WORKFLOW.md`, bukan sekadar urutan menu. Catatan penting:
**Daftar Pegawai harus lebih dulu daripada Pemberian Disposisi**, karena penerima disposisi dipilih
dari modul pegawai dan tidak diketik manual (WORKFLOW C3, PRD 5.1).

Urutan yang saya sarankan:

1. ~~Surat Masuk: daftar, form tambah, detail + pratinjau PDF.~~ Selesai, Tahap 3. (Alur A1–A4)
2. ~~Daftar Pegawai dan Detail Pegawai.~~ Selesai, Tahap 4. (Alur C)
3. ~~Pemberian Disposisi dan Daftar Disposisi.~~ Selesai, Tahap 5. (Alur A5–A10)
4. ~~Surat Keluar.~~ Selesai, Tahap 6. (Alur B)
5. ~~Pengguna & Hak Akses.~~ Selesai, Tahap 7. (Alur D)
6. ~~Keadaan kosong, memuat, gagal, validasi, tidak berwenang, tidak ditemukan.~~ Selesai, Tahap 8.
7. **Versi mobile setiap layar (UI_UX bagian 9).** Berikutnya: 360px, 768px, 1280px.

Catatan: WORKFLOW D3 (konfigurasi sistem) tetap **[BELUM DIDESAIN]** karena daftar konfigurasi
belum dirinci di PRD. Jangan digambar sebelum ada rincian.

Sebelum tiap langkah dimulai, periksa tanda pada butir terkait di `WORKFLOW.md`. Butir bertanda
**[TERBUKA]** berarti layarnya belum boleh dibangun tanpa keputusan Anda.

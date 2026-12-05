# UI_UX.md — Panduan Desain Dashboard TAPEM

**Dokumen:** Panduan UI/UX
**Acuan:** PRD Dashboard TAPEM v1.0 dan WORKFLOW.md
**Cakupan:** Modul E-Surat dan Daftar Pegawai (MVP)
**Pembaca:** Developer dan AI coding agent

Dokumen ini adalah **aturan wajib**, bukan saran. Jika ada keraguan, ikuti dokumen ini. Jika dokumen ini tidak menjawab, **tanyakan**, jangan menebak.

Pembagian kewenangan antar dokumen acuan: `PRD.md` menetapkan kebutuhan dan aturan bisnis,
`WORKFLOW.md` menetapkan urutan kerja dan siapa mengerjakan apa, dokumen ini menetapkan tampilan.
Bila terjadi benturan, urutannya PRD, lalu WORKFLOW, lalu dokumen ini. Benturan dilaporkan, bukan
diputuskan sendiri.

---

## 1. Karakter Visual yang Dituju

Dashboard TAPEM adalah aplikasi administrasi pemerintahan. Tampilannya harus terasa seperti **sistem kerja yang resmi, tenang, rapi, dan dapat diandalkan**. Bukan landing page startup, bukan template dashboard SaaS.

Kata kunci: **formal, datar, padat informasi, konsisten, mudah dibaca.**

### 1.1 Yang HARUS terlihat

- Warna solid, sedikit, dan konsisten.
- Sudut sedikit membulat (kecil), garis tepi tipis yang jelas.
- Tabel sebagai elemen utama, rapat tetapi terbaca.
- Hierarki jelas: judul halaman, bagian, isi.
- Teks bahasa Indonesia yang lugas.

### 1.2 Yang DILARANG (ciri desain "buatan AI" / tren berlebihan)

| Dilarang | Alasan |
|---|---|
| Gradient pada background, tombol, kartu, atau teks | Terlihat template AI |
| Glassmorphism, blur, efek kaca | Tren, bukan fungsi |
| Bayangan besar atau berwarna (glow) | Tidak resmi |
| Sudut sangat bulat (`rounded-2xl`, `rounded-3xl`, pill pada kartu/tombol) | Tidak konsisten dengan gaya resmi |
| Emoji di UI, label, tombol, atau judul | Tidak profesional |
| Palet ungu/biru-ungu/neon | Ciri khas output AI |
| Animasi dekoratif (bounce, floating, parallax, fade berlebihan) | Mengganggu kerja |
| Ilustrasi dekoratif, gambar hero, ikon besar sebagai hiasan | Tidak ada nilai fungsi |
| Pengecualian yang disetujui: garis gelombang satu warna di dasar sidebar | Lihat 1.2a |
| Kartu statistik berukuran besar dengan ikon berwarna-warni | Pola template dashboard |
| Mode gelap (dark mode) | Di luar MVP |
| Banyak font berbeda | Tidak konsisten |
| Teks pemasaran ("Selamat datang di masa depan administrasi") | Tidak relevan |
| Data contoh palsu yang mengarang nama instansi/orang/nomor nyata | Lihat bagian 12 |

**Aturan emas:** setiap elemen visual harus punya fungsi. Jika dihapus dan tidak mengurangi fungsi, hapus.

### 1.2a Pengecualian yang Disetujui

Tabel di atas melarang hiasan dekoratif. Satu pengecualian telah disetujui:

| Hal | Ketentuan |
|---|---|
| Nama | Garis gelombang di dasar sidebar |
| Dipakai | Hanya pada sidebar, di dasar (bukan di antara item menu) |
| Warna | Putih transparan dua tingkat (7% dan 4%) di atas `--color-primary`. **Tanpa gradient, tanpa warna kedua** |
| Bentuk | Dua garis gelombang halus, lebar 260px, amplitudo 3px dan 2px, tanpa animasi |
| Sifat | Boleh dihapus tanpa mengurangi fungsi. Inilah sebabnya ia masuk daftar larangan di atas, dan hanya diterima sebagai pengecualian yang disetujui pemilik produk |
| Dapat dimatikan | `SIDEBAR_WAVE = false` di `design/build.mjs` |
| Yang tetap dilarang | Gradient apa pun, warna kedua, blur, glow, animasi, ilustrasi figuratif (mentah, pohon, rumah, orang) |

Alasan pengecualian: ruang kosong di dasar sidebar terasa mati pada layar dengan menu pendek, dan
pemilik produk meminta penyempurnaan visual. Batasnya dibuat ketat supaya pengecualian ini tidak
menjadi pintu masuk gaya template AI yang dilarang pada tabel di atas.

---

## 2. Design Token (Satu-satunya Sumber Nilai)

Seluruh warna, ukuran, jarak, dan radius **wajib** diambil dari token di bawah. Dilarang menulis nilai warna/ukuran di luar token (tidak ada hex acak, tidak ada `margin: 13px`).

Definisikan sebagai CSS variables di satu berkas global, lalu rujuk dari seluruh komponen.

### 2.1 Warna

**Warna utama (institusional, hijau tua lambang Kabupaten PALI)**

| Token | Nilai | Penggunaan |
|---|---|---|
| `--color-primary` | `#076533` | Tombol utama, sidebar, tautan aktif |
| `--color-primary-hover` | `#054B26` | Hover tombol utama |
| `--color-primary-soft` | `#E1EDE7` | Latar item menu aktif, baris terpilih |

Aksen diambil dari warna dominan lambang resmi Kabupaten PALI (`assets/Logo_PALI.png`),
bukan dikarang. Emas pada lambang (`#D4C033`) **tidak** dipakai di UI: aturan satu aksen tetap berlaku,
emas hanya ada di dalam berkas logo.

**Netral**

| Token | Nilai | Penggunaan |
|---|---|---|
| `--color-bg` | `#F4F5F7` | Latar halaman |
| `--color-surface` | `#FFFFFF` | Kartu, tabel, form, modal |
| `--color-surface-alt` | `#F9FAFB` | Header tabel, area sekunder |
| `--color-border` | `#D1D5DB` | Garis tepi umum |
| `--color-border-strong` | `#9CA3AF` | Garis tepi input saat hover |
| `--color-text` | `#1F2937` | Teks utama |
| `--color-text-muted` | `#6B7280` | Teks bantu, label sekunder |
| `--color-text-inverse` | `#FFFFFF` | Teks di atas warna primer |

**Semantik (hanya untuk status dan pesan sistem)**

| Makna | Teks | Latar | Garis |
|---|---|---|---|
| Menunggu / Peringatan | `#92400E` | `#FEF3C7` | `#F59E0B` |
| Diproses / Info | `#1E40AF` | `#DBEAFE` | `#3B82F6` |
| Selesai / Sukses | `#166534` | `#DCFCE7` | `#22C55E` |
| Dibatalkan / Netral | `#374151` | `#F3F4F6` | `#9CA3AF` |
| Bahaya / Error | `#991B1B` | `#FEE2E2` | `#EF4444` |

Aturan warna:

1. Hanya **satu** warna aksen: biru tua primer. Tidak ada warna aksen kedua.
2. Warna semantik **tidak boleh** dipakai untuk dekorasi.
3. Warna tidak boleh menjadi satu-satunya pembeda status; selalu sertakan teks label.
4. Rasio kontras teks minimal 4,5:1.

### 2.2 Tipografi

- **Satu keluarga font:** `"Source Sans 3", "Segoe UI", Roboto, Arial, sans-serif`
- Angka pada tabel, nomor surat, dan tanggal menggunakan `font-variant-numeric: tabular-nums`.
- Nomor surat tidak memakai font monospace khusus; cukup tabular-nums.

| Peran | Ukuran | Berat | Tinggi baris |
|---|---|---|---|
| Judul halaman (H1) | 22px | 600 | 30px |
| Judul bagian (H2) | 18px | 600 | 26px |
| Sub-bagian (H3) | 15px | 600 | 22px |
| Isi / default | 14px | 400 | 22px |
| Label form | 13px | 600 | 18px |
| Teks bantu, keterangan | 12px | 400 | 16px |
| Header tabel | 12px | 600, huruf kapital, letter-spacing 0.04em | 16px |

Aturan: tidak ada ukuran di luar tabel ini. Tidak ada teks di bawah 12px. Tidak ada huruf miring untuk penekanan.

### 2.3 Jarak (skala 4px)

`4 · 8 · 12 · 16 · 24 · 32 · 48` px. Tidak ada nilai lain.

- Jarak antar field form: 16px.
- Padding kartu: 16px (kompak) atau 24px (form besar).
- Padding sel tabel: 10px vertikal, 12px horizontal.
- Jarak antar bagian halaman: 24px.

### 2.4 Bentuk

| Token | Nilai | Dipakai pada |
|---|---|---|
| `--radius` | `4px` | **Semua** elemen: tombol, input, kartu, tabel, modal, badge |
| `--border` | `1px solid var(--color-border)` | Semua garis tepi |
| `--shadow-modal` | `0 4px 16px rgba(0,0,0,0.15)` | Hanya modal dan dropdown |

Aturan bentuk:

1. **Satu radius untuk semuanya (4px).** Tidak ada pill, tidak ada lingkaran selain avatar inisial.
2. Kartu dan tabel dibedakan oleh **garis tepi**, bukan bayangan.
3. Bayangan hanya untuk elemen melayang (modal, dropdown, toast).
4. Tidak ada garis tepi tebal (>1px) kecuali indikator fokus.

### 2.5 Ikon

- Satu set ikon: **Lucide**, stroke 1.75, ukuran 16px (inline) atau 18px (menu).
- Warna ikon mengikuti warna teks di sekitarnya.
- Ikon selalu **mendampingi teks** pada tombol dan menu. Tombol berikon saja hanya untuk aksi baris tabel dan wajib punya tooltip serta `aria-label`.
- Tidak ada ikon dekoratif tanpa fungsi.
- **Pengecualian chevron dropdown: 5x5, stroke 1.5** (`SELECT_CHEVRON` di `design/build.mjs`).
  Ditetapkan pemilik produk 30 November 2026 setelah menyesuaikan langsung field Jenis Kelamin.
  Panah 16px stroke 1.75 terbaca lebih berat daripada teks 14px di dalam field setinggi 36px.
  Chevron di dropdown maupun di pemilih status pada baris judul memakai konstanta yang sama,
  supaya seluruh dropdown di aplikasi seragam.

---

## 3. Kerangka Tata Letak (App Shell)

```text
┌──────────┬─────────────────────────────────────────┐
│          │ Topbar (tinggi 56px)                     │
│ Sidebar  ├─────────────────────────────────────────┤
│ 240px    │ Judul halaman + aksi utama               │
│          │ ─────────────────────────────────────── │
│          │ Konten                                   │
└──────────┴─────────────────────────────────────────┘
```

### 3.1 Sidebar

- Lebar 240px, latar `--color-primary`, teks putih.
- Bagian atas: lambang resmi Kabupaten PALI (`assets/Logo_PALI.png`, lebar 32px) di kiri, lalu nama aplikasi **"Dashboard TAPEM"** dan baris bawah "Pemerintah Kabupaten PALI". Lambang sudah tersedia, jadi aturan "jika logo resmi tersedia, gunakan" berlaku. Jangan membuat logo karangan.
- Struktur menu **mengikuti PRD bagian 2.2** dan tidak boleh ditambah:

```text
Dashboard
E-Surat
  Surat Masuk
  Surat Keluar
  Nota Dinas
  Disposisi
Daftar Pegawai
Pengguna & Hak Akses   (hanya jika berhak)
```

Nota Dinas ditambahkan 30 November 2026 (spesifikasi modul Nota Dinas). Urutannya setelah Surat
Keluar karena keduanya berbagi pola pencatatan dan penomoran.

- Item aktif: latar `rgba(255,255,255,0.12)` dan garis kiri putih 3px.
- Teks menu tidak aktif: `#D3E4DA` (kontras 5,44:1 di atas `#076533`) dan label grup `#C8DCD0` (5,00:1).
  Nilai lama `#B9C6D6` dan `#A6B6CB` gagal 4,5:1 di atas hijau, jadi **tidak boleh** dipakai lagi.
- Menu yang tidak berhak diakses **tidak ditampilkan** (tetapi backend tetap menolak akses; lihat bagian 10).
- Menu "Modul Mendatang" **tidak ditampilkan** sama sekali.
- Di bawah 1024px, sidebar menjadi drawer yang dibuka dengan tombol menu di topbar.

### 3.2 Topbar

- Latar putih, garis bawah 1px.
- Kiri: lambang resmi Kabupaten PALI (lebar 28px), tombol menu (hanya mobile), dan breadcrumb.
- Kanan: nama pengguna, peran, tombol **Keluar**. Tidak ada ikon lonceng notifikasi (notifikasi MVP via WhatsApp).
- **Tombol Keluar memakai modal konfirmasi**, bukan langsung mengakhiri sesi. Alasannya: menekan
  Keluar menghapus keadaan sesi, dan salah tekan berarti pengguna harus masuk ulang. Modal memakai
  pola yang sama dengan modal lain (4.6): judul "Keluar dari Dashboard TAPEM", ringkasan sesi
  (nama, peran), keterangan bahwa perubahan belum tersimpan akan hilang, dan pemberitahuan bahwa
  aktivitas keluar masuk audit log (PRD 11). Tombol **[Tetap Masuk] [Keluar]**, aksi utama varian
  bahaya karena mengakhiri sesi. Halaman tetap terlihat di belakang overlay 40%.

### 3.3 Area Konten

- Lebar maksimum 1280px, rata kiri, padding 24px.
- Baris judul: H1 di kiri, tombol aksi utama (maksimal satu tombol primer) di kanan.
- Breadcrumb pada halaman detail dan form.

---

## 4. Komponen Standar

Setiap komponen dibuat **sekali** dan dipakai ulang. Dilarang membuat varian baru tanpa alasan fungsional.

### 4.1 Tombol

| Varian | Tampilan | Dipakai untuk |
|---|---|---|
| Primer | Latar `--color-primary`, teks putih | Satu aksi utama per halaman/form (Simpan, Berikan Disposisi) |
| Sekunder | Latar putih, garis tepi, teks `--color-text` | Aksi biasa (Batal, Filter, Ekspor) |
| Bahaya | Latar `#991B1B`, teks putih | Aksi merusak/membatalkan data, selalu dengan konfirmasi |
| Teks | Tanpa garis tepi, teks primer | Aksi tersier (Lihat detail) |

- Tinggi 36px (default), 32px (di dalam tabel).
- Padding horizontal 16px. Radius 4px. Berat teks 600, ukuran 14px.
- Status: hover, fokus (outline 2px primer, offset 2px), disabled (opacity 0.5, kursor `not-allowed`), loading (teks berubah menjadi "Menyimpan…" dan tombol dinonaktifkan).
- Dalam satu form, urutan tombol: **[Batal] [Simpan]**, rata kanan.

### 4.2 Input Form

- Tinggi 36px, garis tepi 1px, radius 4px, padding 0 12px.
- Label **di atas** input, bukan placeholder. Placeholder hanya contoh format.
- Tanda wajib: tanda bintang merah setelah label, dan keterangan "* wajib diisi" di awal form.
- Pesan error di bawah input, teks `#991B1B` 12px, tepi input berwarna bahaya.
- Satu kolom form pada mobile. Maksimal dua kolom pada desktop.
- Field tanggal memakai pemilih tanggal asli browser atau komponen yang konsisten; tampilan tanggal **DD MMMM YYYY** (contoh: 24 November 2026).
- Dropdown pegawai: dapat dicari (ketik nama/NIP), menampilkan **Nama — Jabatan**.

### 4.3 Tabel Data

Tabel adalah komponen utama aplikasi.

- Latar putih, garis tepi luar 1px, garis pemisah baris 1px `--color-border`.
- Header: latar `--color-surface-alt`, teks muted, huruf kapital kecil (lihat tipografi).
- Baris: hover `--color-primary-soft`. Tidak ada zebra stripe.
- Teks rata kiri; angka dan tanggal rata kiri juga (konsisten), kolom aksi rata kanan.
- Kolom panjang (perihal, instruksi) dipotong maksimal 2 baris dengan elipsis; teks lengkap ada di halaman detail.
- Di atas tabel: baris alat (kolom pencarian di kiri, filter di kanan).
- Di bawah tabel: informasi "Menampilkan 1–10 dari 48 data" dan pagination (PRD 9.2 mewajibkan pagination).
- Di mobile: tabel dapat digulir horizontal di dalam wadahnya (`overflow-x: auto`); halaman tidak boleh ikut bergulir ke samping.
- Keadaan kosong, memuat, dan gagal wajib ada (bagian 6).

### 4.4 Badge Status

- Teks 12px, berat 600, padding 2px 8px, radius 4px (bukan pill).
- Warna mengikuti tabel semantik bagian 2.1.

| Status | Warna | Label persis |
|---|---|---|
| Menunggu | Peringatan | `Menunggu` |
| Diproses | Info | `Diproses` |
| Selesai | Sukses | `Selesai` |
| Dibatalkan | Netral | `Dibatalkan` |
| Terkirim (WA) | Sukses | `Terkirim` |
| Gagal (WA) | Bahaya | `Gagal` |
| Menunggu kirim (WA) | Peringatan | `Menunggu kirim` |

Label status memakai persis istilah PRD. Dilarang mengarang status baru.

### 4.5 Kartu

- Latar putih, garis tepi 1px, radius 4px, padding 16px atau 24px.
- Judul kartu H3 dengan garis pemisah tipis di bawahnya bila ada isi panjang.
- Tidak ada bayangan.

### 4.6 Modal / Dialog Konfirmasi

- Lebar 480px (maks 90% layar), latar overlay `rgba(0,0,0,0.4)` tanpa blur.
- Struktur: judul, isi, tombol [Batal] [Aksi].
- Wajib untuk: **keluar dari sesi**, pembatalan disposisi, penghapusan/pembatalan surat, penyimpanan surat keluar (konfirmasi nomor), perubahan role.
- Teks tombol aksi **spesifik** ("Batalkan Disposisi"), bukan "Ya" atau "OK".

**Panel filter bukan modal penuh layar.** Filter dipakai sambil membaca tabel, jadi tabel harus tetap
terlihat. Bentuknya popover yang menempel di bawah tombol Filter (lebar 360px, rata kanan dengan
tombolnya), memakai `--shadow-modal` karena melayang, dengan tombol [Atur Ulang] [Terapkan]
(UI_UX 4.1: aksi utama di kanan). Modal penuh layar tetap hanya untuk aksi merusak.

**Tombol Filter menampilkan jumlah filter aktif** (`Filter · 2`), memakai latar
`--color-primary-soft` dan teks `--color-primary` (kontras 5,99:1). Tanpa penanda ini pengguna
tidak tahu mengapa daftar tampak kosong, dan keadaan "Tidak ada data yang sesuai dengan pencarian"
(UI_UX 6) akan terasa seperti galat.

**Urutan tumpang:** panel digambar setelah baris tabel, jadi ia menutupi kolom Aksi selama terbuka.
Itu disengaja: panel melayang harus terbaca utuh dan kartu daftar memakai `clip`, sehingga panel di
dalam sel akan terpotong. Kolom Aksi kembali terlihat setelah panel ditutup.

### 4.7 Pesan Sistem

- **Toast** (kanan atas, hilang otomatis 5 detik) untuk hasil aksi: "Surat masuk berhasil disimpan."
- **Alert inline** (kotak berwarna semantik dengan garis kiri 3px) untuk peringatan di dalam halaman.
- Tidak ada pop-up `alert()` bawaan browser.

### 4.8 Pagination

Tombol: Sebelumnya, nomor halaman (maks 5 terlihat), Berikutnya. Default 10 baris/halaman, pilihan 10/25/50.

### 4.9 Avatar

Lingkaran 32px berisi inisial (maks 2 huruf), latar `--color-primary-soft`, teks primer. Tidak memakai foto acak atau gambar placeholder.

---

## 5. Spesifikasi Halaman

Tata letak dan isi halaman di bawah ini **mengikuti PRD**. Tidak boleh menambah kolom, fitur, atau menu di luar PRD.

### 5.1 Halaman Login

- Satu kartu terpusat (lebar 400px) di atas latar `--color-bg`.
- Isi: nama aplikasi, field **Username/Email**, field **Kata sandi** (dengan tombol tampilkan/sembunyikan), tombol **Masuk**.
- Pesan galat umum: "Username atau kata sandi salah." (jangan membocorkan mana yang salah).
- Tidak ada ilustrasi, tidak ada fitur "Daftar" (akun dibuat oleh admin, PRD 5.2.D).
- Tidak ada "Lupa kata sandi" kecuali telah diputuskan secara terpisah.
- Tidak memakai sidebar: halaman ini tampil sebelum aplikasi terbuka. Lambang resmi tetap dipakai di kartu.
- Digambar dalam dua keadaan: **bersih** dan **galat**. Pada keadaan galat, tepi kata sandi memakai warna bahaya dan pesan galat tampil sebagai alert, bukan pesan per field, supaya tidak membocorkan field mana yang salah.

### 5.2 Dashboard (PRD bagian 6)

Struktur:

1. Baris ringkasan: **4 kartu angka kecil** (garis tepi, angka 24px berat 600, label 12px). Tanpa ikon berwarna dan tanpa grafik dekoratif. Jika modul bertambah, baris ini boleh memuat sampai **8 kartu**; kartu ke-5 dan seterusnya membungkus ke baris berikutnya dengan lebar kartu yang sama.
2. Dua panel berdampingan (satu kolom di mobile) berisi tabel ringkas.

Isi per role (persis PRD):

| Role | Kartu ringkasan | Panel |
|---|---|---|
| Admin / Admin Utama | Surat masuk, Surat keluar, Disposisi, Pegawai | Aktivitas terbaru; Ringkasan disposisi |
| Atasan | Surat masuk, Disposisi belum selesai, Mendekati tenggat, Surat keluar | Surat masuk terbaru; Disposisi belum ditindaklanjuti; Mendekati tenggat |
| Staf | Disposisi diterima, Belum dikerjakan, Sedang diproses, Mendekati tenggat | Disposisi saya (diurutkan tenggat terdekat) |

Data hanya sesuai hak akses pengguna. Grafik **tidak** termasuk MVP; jika ingin ditambahkan, minta persetujuan.

**Admin dan Admin Utama memakai susunan dashboard yang sama** (satu baris tabel di atas), karena
yang membedakan keduanya adalah kewenangan, bukan isi ringkasan. Perbedaannya dua:

| Hal | Admin Utama | Admin |
|---|---|---|
| Peran pada topbar | `Admin Utama` | `Admin` |
| Menu Pengguna & Hak Akses | tampil | **tampil juga** |

Menu Pengguna & Hak Akses tetap tampil untuk Admin karena Admin berhak "mengelola pengguna sesuai
permission" (PRD 3.6). Yang tidak boleh dilakukan Admin adalah **mengatur role dan permission**, dan
itu diatur pada layar atur role, bukan dengan menyembunyikan menunya. Tombol yang tidak berhak tetap
tidak ditampilkan di layar itu (UI_UX 10.5).

### 5.3 Surat Masuk

**Daftar** (`Surat Masuk`)

- Aksi utama kanan atas: **Tambah Surat Masuk** (hanya jika berhak).
- Kolom, urut persis PRD 4.2: No. Agenda · No. Surat · Tgl. Surat · Tgl. Diterima · Asal Surat · Perihal · Status Disposisi · Aksi.
  Kolom "Status" pada versi sebelumnya **dihapus** karena PRD tidak menetapkan nilai status surat
  (keputusan 25 November 2026; lihat `SESSION.md` 6b dan `WORKFLOW.md` 8.1).
- Pencarian: kolom tunggal "Cari nomor, asal surat, atau perihal".
- Filter: rentang tanggal, asal surat, status.
- Aksi baris: **Lihat** (ikon mata + tooltip).

**Form Tambah / Ubah**

- Field persis PRD: Nomor agenda, Nomor surat, Tanggal surat, Tanggal diterima, Asal surat, Perihal, Keterangan, File surat.
- Nomor agenda: **belum ada aturan pembentukan** (PRD 14 no.1). Implementasikan sebagai field yang dapat diisi, lalu tandai `TODO: menunggu keputusan` di kode. Jangan membuat aturan penomoran sendiri.
- Unggah file: area unggah bergaris putus-putus sederhana + tombol **Pilih File**. Tampilkan nama file, ukuran, dan tombol **Hapus**. Validasi tipe (PDF) dan ukuran, pesan galat jelas.

**Detail**

Dua kolom pada desktop:

- Kiri (±40%): kartu **Informasi Surat** (daftar label–nilai), kartu **Disposisi** (daftar disposisi surat ini).
- Kanan (±60%): kartu **Dokumen Surat** berisi **pratinjau PDF** (bagian 7).
- Tombol **Berikan Disposisi** tampil hanya bagi pengguna yang berhak.
- Satu kolom pada mobile: informasi dulu, lalu dokumen.

### 5.4 Pemberian Disposisi

Berupa **halaman form** (bukan modal) agar atasan tetap dapat melihat konteks surat. Pada desktop: form di kiri, pratinjau surat di kanan.

Field (PRD 4.2.4): Surat (hanya baca, ditampilkan sebagai nomor + perihal), Pegawai penerima, Isi instruksi, Tenggat waktu, dan info Pemberi (otomatis dari akun, hanya baca).

- **Pegawai penerima:** PRD 14 no.6 belum memutuskan apakah boleh lebih dari satu penerima. Bangun dengan **satu penerima per disposisi**, dan "satu surat dapat memiliki beberapa disposisi" (PRD 4.2.4). Jangan membuat pemilih multi-penerima.
- **Tenggat waktu:** opsional (PRD 4.2.4), tetapi lihat PRD 14 no.8. Tampilkan sebagai opsional.
- Tombol: [Batal] [Simpan Disposisi].
- Setelah berhasil: toast "Disposisi berhasil disimpan." lalu kembali ke detail surat.
- Informasi WhatsApp: tampilkan teks bantu "Pegawai akan menerima pemberitahuan melalui WhatsApp." Jika penerima tidak memiliki nomor WhatsApp valid, tampilkan alert peringatan, **disposisi tetap dapat disimpan** (PRD 4.2.5).

### 5.5 Daftar Disposisi

- Kolom persis PRD 4.4: Surat Masuk (nomor/identitas) · Perihal · Tgl. Disposisi · Pemberi · Penerima · Instruksi · Tenggat · Status · Aksi.
- Filter: status, penerima (untuk atasan/admin), rentang tanggal.
- Staf hanya melihat disposisi yang ditujukan kepadanya.
- Baris yang melewati tenggat dan belum selesai: teks tenggat berwarna bahaya disertai label "Terlambat". Baris yang mendekati tenggat (≤ 3 hari): teks tenggat berwarna peringatan. (Nilai "3 hari" adalah asumsi tampilan; jadikan konstanta yang mudah diubah.)

**Detail Disposisi**

- Kiri: kartu Informasi Disposisi (pemberi, penerima, tanggal, tenggat, instruksi, status), kartu **Riwayat Status** (garis waktu vertikal sederhana: status, siapa, kapan), kartu **Status Pengiriman WhatsApp** (badge + waktu; tombol **Kirim Ulang** bila gagal dan pengguna berhak).
- Kanan: informasi surat masuk dan pratinjau dokumen.
- Pembaruan status: kontrol **dropdown status + tombol Perbarui**, hanya bagi yang berhak. Perubahan ke **Dibatalkan** memakai modal konfirmasi.
- PRD 14 no.7 belum memutuskan apakah staf perlu mengunggah laporan tindak lanjut. **Jangan** menambah fitur unggah laporan atau kolom catatan hasil sampai diputuskan.

### 5.6 Surat Keluar

**Revisi 29 November 2026.** Bagian ini disesuaikan dengan keputusan pemilik produk dan
spesifikasi modul Surat Keluar. Alurnya berubah dari "isi form lalu nomor terbit saat simpan"
menjadi **"ambil nomor dulu, dokumen dibuat di luar aplikasi, lalu lengkapi pencatatan"**.

**Daftar**

- Kolom persis PRD 4.3: Nomor Surat · Tgl. Surat · Perihal · Tujuan · Jenis · Dicatat Oleh · Status · Dokumen · Aksi.
- Pencarian nomor dan perihal; filter bulan, tahun, rentang tanggal.
- Status memakai tiga istilah saja: `Dialokasikan` (peringatan), `Tercatat` (sukses), `Dibatalkan` (netral). Tidak ada status lain.
- Kolom Dokumen berisi keadaan berkas, bukan tautan (tautan ada di kolom Aksi): `PDF` untuk surat Tercatat, `Belum ada` muted untuk surat Dialokasikan atau Dibatalkan.
- Aksi utama kanan atas: **Buat Nomor Surat** (bukan "Tambah Surat"), karena nomor diambil lebih dulu.

**Form Buat Nomor (langkah 1)**

Halaman, bukan modal, dan hanya dua field wajib:

- **Tanggal Surat** (wajib). Teks bantu: "Tanggal yang akan tercantum pada surat."
- **Periode Nomor** (hanya baca). Teks bantu: "Diambil dari tanggal surat, bukan tanggal hari ini."
- **Perihal Surat** (wajib).
- Tombol: **[Batal] [Ambil Nomor]**.
- Panel kanan menjelaskan cara kerja penomoran dan urutan kerja, karena nomornya belum ada di layar ini.

**Nomor Dialokasikan (langkah 2)**

- Nomor tampil besar (24px semibold) dalam kotak `--color-surface-alt`, dengan tombol **Salin Nomor**.
- Alert peringatan: nomor tidak dapat digunakan kembali, termasuk bila surat batal dibuat.
- Kartu **Data Terkunci**: tanggal surat, periode, perihal, status. Tanggal terkunci karena periode ikut terkunci.
- Teks bantu: bila tanggal surat salah, batalkan nomor lalu ambil nomor baru.
- Tombol: **[Lihat Daftar] [Lengkapi Pencatatan]**.

**Form Lengkapi Pencatatan (langkah 3)**

- **Nomor Surat** dan **Tanggal Surat** hanya baca, dengan teks bantu bahwa keduanya tidak dapat diubah.
- Field pelengkap: Perihal, Tujuan, Jenis Surat, Keterangan, **File Surat (PDF final)**.
- **Dicatat Oleh** hanya baca, diisi dari akun yang sedang login.
- Tombol: **[Batal] [Simpan Pencatatan]**.
- Alert info: "Tidak diperlukan persetujuan atasan di dalam aplikasi."

**Detail**

Satu kartu informasi (nomor, tanggal, perihal, tujuan, jenis, status, pencatat, waktu pencatatan), keterangan, dan kartu **Pembatalan Nomor**. Kartu dokumen menampilkan pratinjau PDF bila status Tercatat, dan keadaan kosong "Belum ada dokumen diunggah." bila status Dialokasikan.

**Pembatalan Nomor**

- Modal konfirmasi 480px, overlay tanpa blur, tombol **[Tidak Jadi] [Batalkan Nomor]** (bahaya).
- **Alasan pembatalan wajib diisi**, dengan teks bantu contoh alasan.
- Alert bahwa waktu dan pengguna pembatal masuk audit log.
- Tidak ada tombol **Edit Nomor** atau **Hapus**. Koreksi dilakukan dengan membatalkan lalu mengambil nomor baru (WORKFLOW B7).

**Yang berubah dari versi sebelumnya, dan alasannya**

| Hal | Versi lama | Versi sekarang | Alasan |
|---|---|---|---|
| Waktu nomor terkunci | Saat data disimpan ("pratinjau nomor") | **Saat nomor diambil** | Keputusan 29 November 2026 dan spesifikasi modul bagian 4: nomor diberikan sebelum dokumen dibuat, dan tidak boleh dipakai ulang |
| Field File surat | Satu form dengan nomor | Dipisah ke langkah Lengkapi Pencatatan | Nomor harus terbit dulu agar dapat dipakai pada dokumen yang dibuat di luar aplikasi |
| Pembatalan nomor | "Belum diputuskan, jangan dibuat" | **Dibuat**, dengan alasan wajib | PRD 14 no.4 diputuskan 29 November 2026 |
| Kolom Status | "Status mengikuti keputusan nanti" | Tiga status tetap | Spesifikasi modul bagian 5 |

**Nomor tidak pernah berstatus pratinjau.** Label "Pratinjau nomor" pada versi lama **dihapus**, karena nomor sekarang benar-benar terbit saat tombol Ambil Nomor ditekan. Ini pertentangan yang saya laporkan dan pemilik produk sudah memutuskan lewat spesifikasi modul.

**Jenis surat:** daftar jenis belum ditetapkan PRD. Form memakai dropdown dengan nilai contoh (Undangan, Permohonan, Laporan, Pemberitahuan) yang diambil dari sumber data yang dapat diatur, bukan daftar tetap di kode.

### 5.7 Daftar Pegawai

**Daftar**

- Kolom persis PRD 5.2.A: Nama Lengkap · NIP · Jabatan · Pangkat/Golongan · No. WhatsApp · Status Kepegawaian · Status Akun · Aksi.
- Pencarian nama dan NIP; filter jabatan dan status pegawai.
- Tombol **Tambah Pegawai** hanya bagi yang berhak.
- Status akun: badge `Aktif` (sukses) / `Belum Ada Akun` (netral) / `Nonaktif` (netral).

**Detail Pegawai**

Kartu per kelompok, dengan susunan label–nilai (label di kiri 180px, muted):

1. Identitas Pegawai
2. Informasi Kepegawaian
3. Informasi Kontak
4. Informasi Akun (hanya untuk yang berhak)

Tidak menampilkan data di luar daftar ini (PRD 5.2.B: data yang belum diperlukan tidak perlu ditampilkan). Cakupan data kepegawaian masih menunggu keputusan (PRD 14 no.10).

**Form Pegawai**

Dikelompokkan sesuai kartu detail. Hubungan akun: pilihan **Hubungkan dengan akun** atau **Buat akun baru**, hanya untuk yang berhak (PRD 5.2.D).

**Profil Saya**

Tampilan seperti detail pegawai untuk akun sendiri, hanya baca kecuali ada permission mengubah.

### 5.9 Nota Dinas

Ditambahkan 30 November 2026 atas spesifikasi modul Nota Dinas. Polanya **mengikuti Surat Keluar**
(UI_UX 5.6) karena mekanisme pencatatan dan penomorannya hampir sama. Yang berbeda hanya aturan
penomoran. Tidak ada komponen baru selain satu ikon menu.

**Penomoran (aturan bisnis, wajib):**

```text
KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN      contoh 100/2/XI/2026
```

| Aturan | Nilai |
|---|---|
| Kode TAPEM | Mengikuti konfigurasi kode Surat Keluar, tidak ditetapkan ulang di modul ini |
| Nomor urut | Otomatis, berlanjut **selama satu tahun** |
| Reset nomor urut | Setiap pergantian **tahun**, bukan bulan |
| Bulan | Angka Romawi (I sampai XII), mengikuti tanggal Nota Dinas |
| Tahun | Mengikuti tahun penerbitan |
| Counter | **Terpisah** dari Surat Keluar; keduanya tidak saling memengaruhi |
| Nomor batal | Tetap tercatat, tidak dapat dipakai ulang |
| Penghapusan | **Tidak ada** penghapusan permanen nomor yang sudah terbit |

Perbedaan penting dari Surat Keluar: Surat Keluar me-reset nomor urut **setiap bulan** dan memakai
bulan angka. Nota Dinas me-reset **setiap tahun** dan memakai bulan Romawi. Jangan menyamakan keduanya.

**Daftar**

- Kolom: Nomor Nota Dinas · Tanggal · Perihal · Tujuan · Dicatat Oleh · Status · Dokumen · Aksi.
- Tidak ada kolom Jenis: Nota Dinas tidak memiliki klasifikasi jenis surat.
- Pencarian nomor atau perihal; filter **bulan** dan **tahun**.
- Aksi utama: **Tambah Nota Dinas**. Aksi baris: **Lihat**.
- Status memakai tiga istilah yang sama dengan Surat Keluar: Dialokasikan, Tercatat, Dibatalkan.

**Form Tambah**

- Field: **Nomor Nota Dinas** (hanya baca, dari sistem), **Tanggal Nota Dinas** (wajib), **Perihal**
  (wajib), **Tujuan** (wajib), **Keterangan** (opsional), **File** (PDF, wajib).
- Teks bantu pada nomor: "Dibuat otomatis oleh sistem. Nomor urut berlanjut satu tahun."
- Teks bantu pada tanggal: "Bulan Romawi pada nomor mengikuti tanggal ini."
- Panel kanan memuat ketentuan penomoran, supaya aturan tahunan terbaca saat mengisi.
- Tombol: **[Batal] [Simpan Nota Dinas]**.

**Detail**

- Kartu Informasi Nota Dinas (nomor, tanggal, perihal, tujuan, status, pencatat, waktu) dan Keterangan.
- Kartu **Pembatalan Pencatatan** dengan tombol bahaya **Batalkan Nota Dinas**, disertai keterangan
  bahwa tidak ada penghapusan permanen dan nomor tidak dapat dipakai ulang.
- Kartu **Dokumen Nota Dinas** dengan pratinjau PDF, memakai komponen yang sama dengan Surat Masuk / Keluar.
- Aksi kepala halaman: **Ubah Metadata** (sekunder). Tidak ada tombol hapus.

**Hak akses**

Mengikuti aturan Surat Keluar yang sudah ada (WORKFLOW B1). Tidak ada role baru, dan tidak ada
perubahan pada hak akses Surat Keluar.

### 5.8 Pengguna & Hak Akses

Hanya untuk Admin Utama/Admin berhak. Tabel pengguna (nama, username, role, status) dan halaman atur role. Permission ditampilkan sebagai **daftar kotak centang yang dikelompokkan per modul** (E-Surat, Pegawai, Pengguna), bukan hanya per nama role (PRD 3.6). Perubahan role memakai modal konfirmasi.

**Daftar**

- Kolom: Nama · Username · Role · Status Akun · Aksi.
- Status akun memakai label yang sama dengan modul Pegawai: `Aktif` (sukses) dan `Nonaktif` (netral).
- Aksi baris: **Atur role** (ikon perisai + teks).
- Filter: **Role** dan **Status Akun**. Ditetapkan 30 November 2026; UI_UX versi sebelumnya tidak
  menyebut filter untuk halaman ini. Kedua field dipilih karena role dan status akun adalah kolom
  pada tabelnya, sehingga tidak menambah kolom atau data baru.
- Tidak ada tombol "Tambah Pengguna" dan tidak ada "Reset kata sandi": akun dibuat lewat modul Pegawai (PRD 5.2.D), dan keduanya tidak ada di PRD 5.8 maupun Alur D.

**Atur Role**

- Kiri: kartu **Informasi Akun** dan kartu **Role** berisi empat pilihan (Admin Utama, Admin, Atasan, Staf). Tidak ada role di luar PRD.
- Kanan: kartu izin **per modul**, masing-masing dengan hitungan "n dari m izin". Dua kolom kotak centang supaya tidak memanjang.
- Alert: perubahan role dan permission dicatat pada audit log (PRD 11).
- Tombol utama: **Simpan Perubahan**; perubahan role memakai modal konfirmasi "Ubah Role".

**Konfigurasi sistem**

Belum digambar. WORKFLOW D3 menandainya **[BELUM DIDESAIN]** karena daftar konfigurasi belum dirinci di PRD.

---

## 6. Keadaan Antarmuka (Wajib untuk Setiap Daftar dan Form)

| Keadaan | Perilaku |
|---|---|
| Memuat | Baris kerangka (skeleton abu-abu datar, tanpa animasi berkilau) atau teks "Memuat data…" |
| Kosong | Teks tengah di dalam tabel: "Belum ada data surat masuk." Jika ada filter: "Tidak ada data yang sesuai dengan pencarian." + tombol **Atur Ulang Filter**. Tanpa ilustrasi |
| Gagal | Alert bahaya: "Data tidak dapat dimuat. Silakan coba lagi." + tombol **Coba Lagi** |
| Tidak berwenang | Halaman sederhana: "Anda tidak memiliki akses ke halaman ini." + tautan ke Dashboard |
| Tidak ditemukan | "Data tidak ditemukan." + tautan kembali |
| Menyimpan | Tombol nonaktif dengan teks "Menyimpan…"; cegah klik ganda |
| Validasi gagal | Pesan di bawah field + ringkasan di atas form bila banyak galat; fokus berpindah ke field pertama yang salah |

**Rincian pelaksanaan (ditetapkan 30 November 2026, digambar pada frame 24 sampai 30):**

- **Kerangka** memakai tinggi baris yang sama dengan baris isi (48px) supaya tabel tidak melompat
  saat data datang. Batangnya diisi `--color-border` tanpa garis tepi, bukan `--color-surface-alt`
  yang hampir sama dengan putih kartu.
- **Saat gagal**, pencarian dan tombol Filter disembunyikan karena keduanya tidak berguna sebelum
  data berhasil diambil; judul tabel menggantikannya di bilah alat.
- **Kaki tabel** menulis "Tidak ada data" ketika totalnya nol, bukan rentang "1-0 dari 0".
- **Keadaan kosong tanpa filter** tidak menampilkan tombol **Atur Ulang Filter**, karena tidak ada
  filter yang aktif.
- **Cincin fokus** (2px primer, jarak 2px) hanya dipakai untuk menandai field pertama yang salah
  pada keadaan validasi, dan tidak menghapus warna bahaya pada kotak inputnya.
- **Keadaan tidak berwenang** memakai sidebar sesuai peran pengguna, jadi menu yang tidak berhak
  tetap tidak tampil. Halaman ini bukan halaman kosong dan bukan galat teknis.

---

## 7. Pratinjau Dokumen PDF

- Ditampilkan di dalam kartu dengan tinggi minimal 600px (desktop), lebar penuh kartu.
- Bilah alat sederhana di atas pratinjau: nama file, tombol **Unduh**, tombol **Layar Penuh**.
- Pratinjau diambil melalui endpoint yang **terotorisasi** (bukan URL publik; PRD 10).
- Keadaan: memuat, gagal ("Dokumen tidak dapat ditampilkan"), dan tidak ada file ("Belum ada dokumen diunggah.").
- Di mobile: tampilkan tombol **Buka Dokumen** (tab baru) bila pratinjau tertanam tidak nyaman.

---

## 8. Salinan Teks (Copywriting)

- Bahasa Indonesia baku, ringkas, kalimat aktif.
- Gunakan istilah **persis PRD**: Surat Masuk, Surat Keluar, Disposisi, Nomor Agenda, Tindak Lanjut, Tenggat Waktu, Pegawai Penerima.
- Tombol berupa kata kerja spesifik: **Simpan**, **Tambah Surat Masuk**, **Berikan Disposisi**, **Kirim Ulang**, **Perbarui Status**.
- Pesan sukses: "[Objek] berhasil [aksi]." Contoh: "Surat keluar berhasil disimpan."
- Pesan galat: sebutkan masalah dan solusi. Contoh: "Ukuran file melebihi batas. Pilih file PDF yang lebih kecil."
- Tidak memakai tanda seru berlebihan, singkatan gaul, atau bahasa pemasaran.
- Format tanggal: **24 November 2026**. Format tanggal-jam: **24 November 2026, 14.30 WIB**. Zona waktu mengikuti server/instansi, bukan perangkat pengguna.
- Format nomor surat ditampilkan persis `KODE/URUT/BULAN/TAHUN` tanpa spasi dan tanpa nol di depan (contoh `100/3/11/2026`).

---

## 9. Responsivitas

| Lebar | Perilaku |
|---|---|
| ≥ 1280px | Sidebar tetap, konten maks 1280px |
| 1024–1279px | Sidebar tetap, konten mengisi lebar |
| 768–1023px | Sidebar menjadi drawer; form satu atau dua kolom |
| < 768px | Satu kolom; kartu ringkasan 2 per baris; tabel digulir horizontal di dalam wadah; tombol utama selebar penuh pada form |

- Area sentuh minimal 40×40px pada layar sentuh.
- Teks isi tidak boleh turun di bawah 14px pada mobile.
- Pastikan aplikasi dapat digunakan di desktop, laptop, tablet, dan ponsel (PRD 9.3).

**Tinggi frame mobile mengikuti isi, minimal 800px.** Frame ponsel tidak dipatok 800px, karena
isi yang lebih panjang akan terpotong dan elemen terpenting justru hilang, misalnya tombol aksi di
dasar form. Tinggi minimum 800px menjaga layar pendek tetap seragam; layar panjang tumbuh sampai
seluruh isinya terlihat.

**Penanda batas layar.** Di dalam setiap frame mobile ada garis putus-putus pada y = 800 bernama
`batas-layar`, dengan label "batas layar 360 x 800". Bagian di atas garis terlihat tanpa menggulir,
bagian di bawahnya perlu digulir. Penanda ini alat baca untuk desainer dan developer, bukan elemen
antarmuka, dan boleh dihapus tanpa mengubah desain.

---

## 10. Aturan UI Terkait Hak Akses (RBAC)

1. UI menyembunyikan menu, tombol, dan kolom yang **tidak berhak**; ini hanya untuk kenyamanan.
2. **Keamanan sebenarnya ada di backend.** UI tidak boleh dianggap sebagai pengaman (PRD 3.6).
3. Kondisi tampil/sembunyi diambil dari **permission**, bukan pengecekan nama role yang ditulis keras di komponen.
4. Jika pengguna membuka URL yang tidak berhak, tampilkan halaman "tidak berwenang" (bukan halaman kosong atau error teknis).
5. Tombol yang tidak berhak **tidak ditampilkan**, bukan ditampilkan dalam keadaan nonaktif, kecuali ada alasan yang perlu dijelaskan.

---

## 11. Aksesibilitas Dasar

- Semua elemen interaktif dapat dijangkau dengan keyboard dan memiliki indikator fokus jelas (outline 2px primer).
- Semua input punya `<label>` yang terhubung.
- Tombol ikon memiliki `aria-label`.
- Modal menjebak fokus dan dapat ditutup dengan tombol Esc.
- Tabel memakai elemen tabel semantik (`<th scope>`).
- Status tidak hanya dibedakan lewat warna (selalu ada teks).

---

## 12. Aturan Anti-Halusinasi untuk AI Coding Agent

Bagian ini mengikat. Jika bertentangan dengan dorongan membuat tampilan "lebih bagus", **ikuti bagian ini**.

### 12.1 Jangan Mengarang

- Jangan menambah menu, halaman, fitur, kolom, status, atau role yang tidak ada di PRD.
- Jangan mengarang nama instansi, nama pejabat, NIP, nomor surat, atau logo resmi. Data contoh (seed/dummy) harus jelas fiktif, misalnya "Pegawai Contoh 1", "Instansi Contoh", dan tidak memakai nama orang atau lembaga nyata.
- Jangan mengarang aturan yang tercantum di **PRD bagian 14** ("Hal yang Masih Memerlukan Keputusan"). Untuk setiap item tersebut:
  1. Bangun bagian yang sudah pasti.
  2. Tandai bagian yang belum diputuskan dengan komentar `TODO(keputusan-PRD-14.x)`.
  3. Pilih implementasi paling sederhana dan mudah diubah, serta laporkan ke pengguna.
- Jangan menambah statistik, grafik, atau widget yang tidak tercantum di PRD bagian 6.

### 12.2 Jangan Menyimpang dari Sistem Desain

- Jangan menulis warna, ukuran, jarak, atau radius di luar token bagian 2.
- Jangan memasang pustaka UI baru yang membawa gaya visual sendiri tanpa menimpa seluruhnya dengan token. Jika memakai pustaka komponen (misalnya shadcn/ui, Headless UI), **seluruh tampilan wajib disesuaikan** dengan dokumen ini (radius 4px, warna token, tanpa bayangan dekoratif).
- Jangan membuat varian komponen baru bila yang ada sudah cukup. Perlu varian baru → sampaikan alasannya.
- Pakai komponen bersama: satu `Button`, satu `Input`, satu `DataTable`, satu `StatusBadge`, satu `PageHeader`, satu `Modal`, satu `Toast`, satu `PdfPreview`. Dilarang menulis ulang gaya tabel atau tombol di tiap halaman.

### 12.3 Jangan Membuat Desain Terlihat "Dibuat AI"

Tolak godaan berikut: gradient, kartu berbayang lembut berlapis, sudut sangat bulat, emoji, ikon berwarna di tiap kartu, hero section, ilustrasi, animasi masuk, teks sapaan panjang, warna ungu/neon, label "Premium/Pro/Smart/AI".

### 12.4 Konsistensi

- Pola yang sama harus tampil sama di seluruh halaman: judul halaman, bilah alat tabel, filter, form, badge, toast, modal.
- Satu istilah untuk satu konsep. Contoh: selalu "Pegawai Penerima", tidak berganti-ganti dengan "Assignee" atau "Penerima Tugas".
- Urutan tombol, posisi aksi utama, dan format tanggal sama di semua tempat.

### 12.5 Bila Ragu

Pilih tampilan yang **lebih sederhana**, lalu tanyakan. Jangan menebak lalu membangun.

---

## 13. Daftar Periksa Sebelum Menyatakan Halaman Selesai

- [ ] Hanya memakai token warna, ukuran, jarak, dan radius dari dokumen ini.
- [ ] Tidak ada gradient, blur, emoji, bayangan dekoratif, atau animasi dekoratif.
- [ ] Menggunakan komponen bersama, bukan gaya baru.
- [ ] Kolom, field, status, dan istilah sesuai PRD.
- [ ] Ada keadaan memuat, kosong, gagal, dan tidak berwenang.
- [ ] Tabel memakai pagination, pencarian, dan filter sesuai PRD.
- [ ] Tombol utama hanya satu per halaman/form; urutan tombol benar.
- [ ] Tampilan tanggal dan nomor surat sesuai format.
- [ ] Menu/tombol mengikuti permission dan backend tetap memeriksa hak akses.
- [ ] Aksi merusak memakai modal konfirmasi dengan teks tombol spesifik.
- [ ] Berfungsi di lebar 360px, 768px, dan 1280px tanpa halaman bergulir ke samping.
- [ ] Dapat dioperasikan dengan keyboard; fokus terlihat jelas.
- [ ] Butir PRD bagian 14 yang terkait sudah ditandai `TODO` dan dilaporkan, tidak dikarang.

---

## 14. Catatan Perubahan Dokumen

| Versi | Keterangan |
|---|---|
| 1.0 | Versi awal, disusun dari PRD Dashboard TAPEM v1.0 |

Setiap perubahan pada token desain atau pola komponen harus **diperbarui di dokumen ini lebih dulu**, baru diterapkan ke kode.
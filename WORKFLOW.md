# WORKFLOW.md: Cara Dashboard TAPEM Digunakan

**Status:** Dokumen acuan pengembangan, wajib dibaca bersama `PRD.md` dan `UI_UX.md`.
**Kewenangan:** Tertinggi untuk urutan kerja dan pembagian tugas. Tunduk pada `PRD.md` untuk aturan
bisnis, dan menjadi dasar isi bagi `UI_UX.md`.

Dokumen ini menjelaskan **siapa mengerjakan apa, di layar mana, dengan data apa, dan apa yang
terjadi setelahnya**. Acuan isinya `PRD.md` dan `UI_UX.md`. Tidak ada aturan baru di sini.

Kegunaan dokumen ini ada tiga:

1. Menjadi rujukan bersama saat membangun aplikasi, supaya fitur tidak dikarang di luar alur.
2. Menjadi alat periksa bagi Anda: setiap langkah bernomor, jadi Anda bisa menunjuk
   "langkah A5 ini tidak sesuai keinginan saya" tanpa harus menjelaskan ulang seluruh alur.
3. Menjadi penentu urutan pembangunan: bagian yang bertanda **[TERBUKA]** tidak boleh dibangun
   lebih dulu, dan bagian bertanda **[TERKUNCI]** boleh dikerjakan tanpa menunggu keputusan.

### Hubungan dengan Dokumen Lain

```text
PRD.md            aturan bisnis dan kebutuhan produk        (tertinggi untuk isi)
   |
   v
WORKFLOW.md       urutan kerja, siapa mengerjakan apa        (dokumen ini)
   |
   v
UI_UX.md          tampilan dari alur yang sudah pasti        (tertinggi untuk tampilan)
```

Bila terjadi benturan antar dokumen, jangan diputuskan sendiri. Laporkan benturannya, sebut nomor
butirnya, lalu tunggu keputusan. Ini sama dengan aturan PRD 15.5.

## 0. Cara Membaca

Setiap butir diberi salah satu tanda:

| Tanda | Arti |
|---|---|
| **[TERKUNCI]** | Sudah ditetapkan PRD atau UI_UX. Boleh dibangun apa adanya. |
| **[TERBUKA PRD 14 no. n]** | Belum diputuskan dan sudah tercatat di daftar PRD 14. Jangan dibangun sebelum Anda memutuskan. |
| **[TERBUKA]** | Belum diputuskan tetapi **tidak** tercantum di PRD 14. Dirinci di bagian 8.1. |
| **[ASUMSI TAMPILAN]** | Nilai yang dipakai desain agar bisa digambar, bukan aturan bisnis. Boleh diubah tanpa mengubah alur. |
| **[BELUM DIDESAIN]** | Alurnya sudah ada di PRD, layarnya belum dibuat di FigCraft. |

Nomor butir tidak akan diubah setelah disepakati, supaya rujukan tetap sahih.

---

## 1. Aktor

Empat aktor. Tiga role utama, satu akun dengan kewenangan penuh.

| Aktor | Peran sehari-hari | Dasar |
|---|---|---|
| **Admin Utama** | Pengelola sistem. Satu-satunya yang boleh mengatur role dan permission. Melihat dan mengelola seluruh data. | PRD 3.5 |
| **Admin** | Operator administrasi. Mencatat surat masuk, mengunggah dokumen, mengelola surat keluar dan data pegawai. | PRD 3.2 |
| **Atasan** | Pemberi arahan. Melihat surat masuk, memberikan disposisi, memantau tindak lanjut. | PRD 3.3 |
| **Staf** | Pelaksana. Menerima disposisi, mengerjakan instruksi, memperbarui status. | PRD 3.4 |

Satu orang bisa memiliki lebih dari satu kemampuan, tetapi **kemampuan ditentukan permission, bukan
nama role** (PRD 3.6 catatan). Artinya Admin bisa diberi izin memberi disposisi, dan Atasan bisa
diberi izin mencatat surat, tanpa membuat role baru.

### 1.1 Yang tidak boleh dilakukan siapa pun

- Memberi disposisi atas nama orang lain. Pemberi disposisi selalu diambil dari akun yang sedang login
  **[TERKUNCI]** (UI_UX 5.4).
- Mengakses dokumen lewat tautan publik. Pratinjau diambil lewat endpoint terotorisasi **[TERKUNCI]**
  (PRD 9.1, UI_UX 7).
- Mengubah audit log **[TERKUNCI]** (PRD 11).
- Mengandalkan penyembunyian menu sebagai pengaman. Backend tetap menolak **[TERKUNCI]** (UI_UX 10).

---

## 2. Peta Layar

Menu di sidebar mengikuti PRD 2.2. Tanda kurung adalah status desain saat ini.

```text
Login                      [SUDAH] bersih dan galat
Dashboard                  [SUDAH] 3 layar: Admin Utama, Atasan, Staf
E-Surat
  Surat Masuk              [SUDAH] daftar, form tambah, detail + pratinjau PDF
  Surat Keluar             [SUDAH] daftar, buat nomor, nomor dialokasikan, lengkapi, detail, batalkan
  Nota Dinas               [SUDAH] daftar, tambah, detail, batalkan, filter
  Disposisi                [SUDAH] berikan, daftar, detail
Daftar Pegawai             [SUDAH] daftar, detail, tambah
Pengguna & Hak Akses       [SUDAH] daftar pengguna, atur role, konfirmasi role
```

Catatan penting: **memberi disposisi bukan menu sendiri**, melainkan aksi di halaman detail Surat
Masuk (UI_UX 5.4). Menu Disposisi dipakai untuk melihat dan memantau, bukan untuk membuat.

---

## 3. Alur A: Surat Masuk sampai Tindak Lanjut

Alur inti aplikasi. Enam tahap, melibatkan tiga aktor berbeda.

### A1. Surat fisik atau digital diterima TAPEM **[TERKUNCI]** (PRD 7.1)

Di luar aplikasi. Tidak ada pencatatan di sistem pada tahap ini.

### A2. Admin mencatat surat masuk **[TERKUNCI]** (PRD 4.2.B.2)

- Layar: Surat Masuk, tombol **Tambah Surat Masuk** kanan atas.
- Data yang diisi: Nomor agenda, Nomor surat, Tanggal surat, Tanggal diterima, Asal surat,
  Perihal, Keterangan, File surat.
- Nomor agenda: **[TERBUKA PRD 14 no.1]**. Belum ada aturan pembentukan, jadi untuk sementara
  berupa field yang dapat diisi manual. Jangan membuat aturan penomoran sendiri.
- File surat: PDF. Sistem menampilkan nama dan ukuran berkas, menyediakan tombol **Hapus**, dan
  menolak berkas dengan tipe atau ukuran yang salah **[TERKUNCI]** (UI_UX 5.3).
- Setelah **Simpan**, surat muncul di daftar dengan status awal.

**Yang perlu Anda putuskan:** apakah Admin boleh mengubah surat yang sudah dicatat, dan apakah
surat boleh dihapus atau hanya dibatalkan. Lihat bagian 8.

### A3. Sistem menyimpan surat dan dokumennya **[TERKUNCI]** (PRD 10)

- Data administrasi masuk ke database.
- Berkas PDF disimpan di penyimpanan dokumen, database hanya menyimpan rujukannya.
- Penyedia penyimpanan: **[TERBUKA PRD 14 no.12]**.
- Surat kini dapat dibuka Atasan dan Staf yang berhak, dengan pratinjau PDF di dalam halaman detail.

### A4. Atasan melihat surat masuk **[TERKUNCI]** (PRD 3.3, 4.2.B.3)

- Layar: Surat Masuk, daftar dengan pencarian dan filter tanggal, asal surat, status.
- Atasan membuka satu surat: kolom kiri berisi Informasi Surat dan daftar Disposisi, kolom kanan
  berisi pratinjau PDF (UI_UX 5.3).
- Untuk Staf, surat yang tampil hanya yang menjadi hak aksesnya **[TERKUNCI]** (PRD 3.4).

### A5. Atasan memberikan disposisi **[TERKUNCI]** (PRD 4.2.B.4, UI_UX 5.4)

Halaman form, bukan modal, supaya surat tetap terlihat saat mengisi.

- Tombol **Berikan Disposisi** hanya tampil bagi yang berhak.
- Isian: Surat (hanya baca), Pegawai penerima, Isi instruksi, Tenggat waktu, Pemberi (otomatis).
- Pegawai penerima dipilih dari modul Daftar Pegawai, bukan diketik manual (PRD 5.1).
- **Satu penerima per disposisi.** Satu surat boleh punya beberapa disposisi, tetapi satu form
  menghasilkan satu penerima. Multi-penerima masih **[TERBUKA PRD 14 no.6]**.
- Tenggat waktu opsional **[TERKUNCI]** yang bersinggungan dengan **[TERBUKA PRD 14 no.8]**.
- Tombol: **[Batal] [Simpan Disposisi]**.
- Status disposisi setelah disimpan: **Menunggu**.

### A6. Sistem mengirim notifikasi WhatsApp **[TERKUNCI]** (PRD 4.2.B.5)

- Dikirim setelah disposisi berhasil disimpan, bukan sebelumnya.
- Isi minimal: ada disposisi baru, perihal surat, nama pemberi, ringkasan instruksi, tautan ke detail.
- Gagal kirim **tidak boleh** menghilangkan data disposisi. Status kirim dicatat dan ada mekanisme
  kirim ulang.
- Jika penerima tidak punya nomor WhatsApp valid: sistem menampilkan peringatan, **disposisi tetap
  tersimpan** (UI_UX 5.4).
- Penyedia WhatsApp: **[TERBUKA PRD 14 no.9]**.

### A7. Staf menerima dan membuka disposisi **[TERKUNCI]** (PRD 3.4, 4.4)

- Staf menerima pesan WhatsApp, lalu masuk ke aplikasi.
- Layar: Dashboard Staf (panel "Disposisi saya", urut tenggat terdekat) atau menu Disposisi.
- Staf hanya melihat disposisi yang ditujukan kepadanya. Melihat seluruh disposisi bukan haknya.
- Detail disposisi memuat surat terkait, pratinjau dokumen, pemberi, penerima, instruksi,
  tanggal, tenggat, dan status.

### A8. Staf melaksanakan instruksi di luar aplikasi **[TERKUNCI]** (PRD 7.1)

Pekerjaan sebenarnya terjadi di luar sistem. Aplikasi hanya mencatat statusnya.

### A9. Staf memperbarui status disposisi **[TERKUNCI]** (PRD 4.4.B.3)

- Status yang boleh dipakai hanya empat: **Menunggu**, **Diproses**, **Selesai**, **Dibatalkan**.
- Perubahan status harus tercatat agar riwayatnya dapat ditelusuri (PRD 4.4.B.4).
- Apakah Staf hanya mengubah status, atau juga wajib mengunggah laporan hasil:
  **[TERBUKA PRD 14 no.7]**.

### A10. Atasan memantau progres **[TERKUNCI]** (PRD 4.4.B.4)

- Layar: menu Disposisi, dengan filter status, penerima, dan rentang tanggal.
- Baris yang melewati tenggat dan belum selesai: tanggal berwarna bahaya dengan label **Terlambat**.
- Baris yang mendekati tenggat: warna peringatan. Batas "3 hari" adalah **[ASUMSI TAMPILAN]**
  (UI_UX 5.5), bukan aturan bisnis.
- Dashboard Atasan memuat kartu "Disposisi belum selesai" dan "Mendekati tenggat" sebagai ringkasan.

### A11. Selesai

Disposisi berstatus **Selesai** (PRD 4.4.B.3). Surat tetap tersimpan sebagai arsip beserta riwayat
disposisinya (PRD 4.4.B.4, PRD 10).

---

## 4. Alur B: Surat Keluar

**Keputusan 29 November 2026.** Alur ini disempurnakan dari spesifikasi modul Surat Keluar yang
diberikan pemilik produk. Tiga hal ditetapkan: siapa yang boleh membuat nomor, waktu nomor
dialokasikan, dan bahwa tidak ada approval di dalam aplikasi. Nomor butir tidak berubah; isi
butir B1, B3, dan B4 yang sebelumnya bertanda **[TERBUKA]** sekarang **[TERKUNCI]**.

Prinsip alur: pembuatan isi surat, pemeriksaan, dan penandatanganan tetap dilakukan **di luar
aplikasi**. Dashboard TAPEM hanya mengurus registrasi nomor, pencatatan metadata, dan arsip digital.

### B1. Pengguna membuka menu Surat Keluar **[TERKUNCI 29 November 2026]** (PRD 14 no.3)

- Admin, Atasan, dan Staf **sama-sama boleh** membuat atau mengambil nomor surat keluar.
- Pelaksanaannya mengikuti permission masing-masing role (PRD 3.6), bukan nama role yang ditulis keras.
- Kewenangan pengelolaan data tidak sama antar role: mengubah dan membatalkan mengikuti permission.
- **Tidak ada approval atasan di dalam aplikasi** (sekaligus menjawab PRD 14 no.14).
- Aksi utama pada layar daftar adalah **Buat Nomor Surat**.

### B2. Mengisi data awal untuk mengambil nomor **[TERKUNCI 29 November 2026]** (spesifikasi modul bagian 6)

- Layar: Surat Keluar, tombol **Buat Nomor Surat** kanan atas.
- Isian minimal: **Tanggal surat** dan **Perihal**. Keduanya wajib.
- Periode penomoran ditampilkan sebagai field hanya baca, diturunkan dari tanggal surat.

### B3. Sistem mengalokasikan nomor **[TERKUNCI 29 November 2026]** (spesifikasi modul bagian 4)

Format: `KODE / NOMOR URUT / BULAN / TAHUN`, contoh `100/1/11/2026`.

| Aturan | Nilai |
|---|---|
| Nomor urut mulai dari | 1 |
| Direset | setiap pergantian bulan, dan mengikuti pergantian tahun |
| Bulan dan tahun | diambil dari **tanggal surat**, bukan tanggal mengambil nomor |
| Nomor diberikan | **sebelum** dokumen surat dibuat atau ditandatangani |
| Nomor terbit | tidak boleh dipakai ulang, termasuk bila surat batal dibuat |
| Nomor ganda | dilarang, termasuk saat dua pengguna mengambil nomor bersamaan |
| Perubahan tanggal surat setelah nomor terbit | nomor lama dibatalkan lebih dulu, lalu ambil nomor baru dengan tanggal benar |

Contoh dasar periode: nomor diambil 30 November 2026 dengan tanggal surat 1 Desember 2026,
maka nomor yang diberikan memakai counter **Desember 2026**, bukan November.

Kode `100` apakah permanen masih **[TERBUKA PRD 14 no.2]**.

### B3a. Nomor ditampilkan dan dapat disalin **[TERKUNCI 29 November 2026]**

- Setelah nomor dialokasikan, nomor tampil besar dan ada tombol **Salin Nomor**.
- Tanggal surat dan periode terkunci setelah nomor terbit.
- Layar memberi tahu bahwa surat harus dibuat dan ditandatangani di luar aplikasi.

### B4. Dokumen dibuat dan ditandatangani di luar aplikasi **[TERKUNCI 29 November 2026]**

- Pegawai membuat dokumen (misalnya Microsoft Word) memakai nomor yang sudah diperoleh.
- Surat diperiksa dan ditandatangani sesuai prosedur administrasi yang berlaku.
- Aplikasi tidak ikut membuat, memeriksa, atau menandatangani surat.

### B5. Pegawai melengkapi pencatatan **[TERKUNCI 29 November 2026]** (spesifikasi modul bagian 3 langkah 9)

- Layar: Detail Surat Keluar, tombol **Lengkapi Pencatatan**.
- Isian pelengkap: Tujuan, Jenis surat, Keterangan, dan **File surat (PDF final)**.
- Nomor surat dan tanggal surat hanya baca di sini.
- Setelah disimpan, status berubah dari **Dialokasikan** menjadi **Tercatat**.

### B6. Dokumen menjadi arsip **[TERKUNCI]** (PRD 4.3.D.4)

Surat keluar tersimpan sebagai arsip digital dan dapat dibuka kembali oleh yang berhak.
Penghapusan data surat tidak otomatis menghapus arsip tanpa kebijakan (PRD 10).

### B7. Pembatalan nomor **[TERKUNCI 29 November 2026]** (spesifikasi modul bagian 4, Pembatalan Nomor)

Menjawab PRD 14 no.4. Pembatalan **menggantikan** koreksi langsung: nomor tidak pernah diedit.

| Aturan | Nilai |
|---|---|
| Nomor dihapus permanen | tidak boleh |
| Tanda | status **Dibatalkan** |
| Alasan pembatalan | wajib diisi |
| Waktu dan pengguna pembatal | tersimpan, masuk audit log (PRD 11) |
| Nomor dipakai ulang | tidak boleh |
| Bila tanggal surat salah | batalkan nomor lama, lalu ambil nomor baru |

### B8. Status surat keluar **[TERKUNCI 29 November 2026]** (spesifikasi modul bagian 5)

Menjawab celah di bagian 8.1. Hanya tiga status, dan semuanya menggambarkan kondisi
administrasi, bukan keabsahan surat.

| Status | Arti |
|---|---|
| Dialokasikan | Nomor sudah diberikan, dokumen final belum diunggah |
| Tercatat | Data lengkap dan PDF final sudah diunggah |
| Dibatalkan | Nomor atau pencatatan dibatalkan |

### B4. Pengguna memeriksa lalu menyimpan **[TERKUNCI]** (PRD 7.2)

Nomor tampil sebelum simpan. Nomor dipastikan unik saat penyimpanan, memakai transaksi dan
penguncian agar tidak ada dua nomor sama.

### B5. Dokumen menjadi arsip **[TERKUNCI]** (PRD 4.3.D.4)

Surat keluar tersimpan sebagai arsip digital dan dapat dibuka kembali oleh yang berhak.
Penghapusan data surat tidak otomatis menghapus arsip tanpa kebijakan (PRD 10).

---

## 4A. Alur B2: Nota Dinas

**Ditambahkan 30 November 2026** atas spesifikasi modul Nota Dinas. Alur ini **mengikuti Alur B**
(Surat Keluar) langkah demi langkah: nomor dialokasikan lebih dulu, dokumen dibuat dan ditandatangani
di luar aplikasi, lalu pencatatan dilengkapi. Yang berbeda hanya aturan penomorannya.

### B2.1 Hak akses **[TERKUNCI 30 November 2026]**

Mengikuti aturan yang sama dengan Surat Keluar (B1): Admin, Atasan, dan Staf boleh mengambil nomor
dan mencatat, mengikuti permission masing-masing. **Tidak ada role baru** dan tidak ada perubahan
pada hak akses Surat Keluar. Tidak ada approval di dalam aplikasi.

### B2.2 Penomoran **[TERKUNCI 30 November 2026]**

Format: `KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN`, contoh `100/2/XI/2026`.

| Aturan | Nilai |
|---|---|
| Nomor urut mulai dari | 1 |
| Direset | setiap pergantian **tahun**, bukan bulan |
| Bulan | angka Romawi I sampai XII, mengikuti tanggal Nota Dinas |
| Tahun | mengikuti tahun penerbitan |
| Counter | **terpisah** dari Surat Keluar |
| Nomor terbit | tidak boleh dipakai ulang |

Contoh yang menjadi acuan penerimaan:

| Tanggal | Nomor |
|---|---|
| 10 Januari 2026 | `100/1/I/2026` |
| 15 Februari 2026 | `100/2/II/2026` |
| 20 Maret 2026 | `100/3/III/2026` |
| 10 November 2026 | `100/4/XI/2026` |
| 15 Januari 2027 | `100/1/I/2027` |

Perhatikan: nomor urut **tidak** kembali ke 1 pada November 2026, dan baru kembali ke 1 pada
Januari 2027. Ini yang membedakannya dari Surat Keluar, yang me-reset setiap bulan.

### B2.3 Pembatalan **[TERKUNCI 30 November 2026]**

Sama dengan B7: nomor tidak dihapus permanen, ditandai Dibatalkan dengan alasan wajib, waktu dan
pengguna pembatal masuk audit log, dan nomor tidak dapat dialokasikan ulang. **Tidak ada
penghapusan permanen nomor yang sudah terbit.**

### B2.4 Status **[TERKUNCI 30 November 2026]**

Tiga status yang sama dengan Surat Keluar (B8): Dialokasikan, Tercatat, Dibatalkan.

### B2.5 Pada tahap desain

Penomoran disimulasikan dengan data contoh di frontend (`nextNotaNumber()` di `design/build.mjs`),
bukan sistem produksi. Tidak ada counter persisten, transaksi, atau penguncian baris di tahap ini.

---

## 5. Alur C: Pegawai dan Akun

### C1. Admin menambah data pegawai **[TERKUNCI]** (PRD 5.2.A)

- Layar: Daftar Pegawai, kolom Nama Lengkap, NIP, Jabatan, Pangkat/Golongan, No. WhatsApp,
  Status Kepegawaian, Status Akun, Aksi.
- Pencarian nama dan NIP, filter jabatan dan status pegawai.

### C2. Data pegawai dan akun login adalah dua hal berbeda **[TERKUNCI]** (PRD 5.2.D)

- Pegawai boleh ada tanpa akun login.
- Admin membuat akun baru atau menghubungkan akun ke data pegawai.
- Satu akun terhubung ke satu identitas pegawai.
- Data apa saja yang wajib diisi **[TERBUKA PRD 14 no.10]**.
- Hubungan jabatan, atasan, dan staf **[TERBUKA PRD 14 no.11]**. Ini memengaruhi apakah sistem bisa
  menyarankan atasan otomatis saat disposisi. Untuk sekarang, penerima disposisi dipilih manual.

### C3. Data pegawai dipakai modul lain **[TERKUNCI]** (PRD 5.1)

Saat Atasan memberi disposisi, daftar penerima diambil dari sini. Ini alasan modul pegawai dibangun
lebih dulu daripada disposisi.

### C4. Profil pegawai **[TERKUNCI]** (PRD 5.2.C)

Pengguna melihat profilnya sendiri sesuai hak akses. Perubahan hanya oleh yang berpermission.

---

## 6. Alur D: Admin Utama Mengatur Akses

### D1. Melihat daftar pengguna **[TERKUNCI]** (UI_UX 5.8)

Tabel: nama, username, role, status. Hanya Admin Utama dan yang berpermission.

### D2. Mengatur role **[TERKUNCI]** (PRD 3.6, UI_UX 5.8)

- Permission ditampilkan sebagai daftar kotak centang yang **dikelompokkan per modul**
  (E-Surat, Pegawai, Pengguna), bukan hanya per nama role.
- Perubahan role memakai modal konfirmasi.
- Setiap perubahan role dan permission masuk audit log (PRD 11).

### D3. Konfigurasi sistem **[BELUM DIDESAIN]**

PRD 3.5 menyebut "mengatur konfigurasi sistem", tetapi daftar konfigurasi yang dimaksud belum
dirinci di PRD. Jangan membuat layar konfigurasi sebelum ada rincian.

---

## 7. Status Disposisi

Satu-satunya istilah status yang boleh muncul di UI (PRD 4.4.B.3).

```text
   [disposisi disimpan]
            |
            v
        MENUNGGU ---------> DIBATALKAN
            |                 (oleh yang berwenang)
            v
        DIPROSES
            |
            v
         SELESAI
```

| Status | Arti | Siapa yang boleh mengubah | Dasar |
|---|---|---|---|
| Menunggu | Sudah diberikan, belum ditindaklanjuti | Staf penerima, Atasan pemberi, yang berpermission | PRD 4.4.B.3, 3.6 |
| Diproses | Sedang dikerjakan | sama | sama |
| Selesai | Instruksi telah ditindaklanjuti | sama | sama |
| Dibatalkan | Dibatalkan pihak berwenang | yang berwenang | PRD 4.4.B.3 |

Apakah pembatalan hanya boleh oleh pemberi disposisi atau juga Admin Utama, belum dirinci.
Untuk sementara ikuti matriks PRD 3.6 dan permission.

---

## 8. Yang Belum Diputuskan dan Pengaruhnya

Diambil langsung dari PRD 14. Kolom terakhir menjelaskan **layar atau alur mana yang tertahan**.
Jangan menebak; tunggu keputusan Anda.

| No. | Belum diputuskan | Menahan apa |
|---|---|---|
| 1 | Format nomor agenda surat masuk | Form Tambah Surat Masuk, kolom No. Agenda |
| 2 | Kode TAPEM 100 permanen atau tidak | Penomoran surat keluar |
| ~~3~~ | ~~Siapa boleh membuat surat keluar~~ | **DIPUTUSKAN 29 November 2026: Admin, Atasan, dan Staf, mengikuti permission. Lihat B1** |
| ~~4~~ | ~~Nomor surat boleh dikoreksi atau dibatalkan~~ | **DIPUTUSKAN 29 November 2026: dikoreksi dengan membatalkan nomor lalu mengambil nomor baru; alasan wajib. Lihat B7** |
| 5 | Surat dihapus atau dibatalkan | Aksi hapus di daftar dan detail |
| 6 | Satu surat ke beberapa penerima sekaligus | Form Disposisi (sekarang satu penerima) |
| 7 | Staf cukup ubah status atau wajib unggah laporan | Detail Disposisi sisi Staf |
| 8 | Tenggat wajib atau opsional | Form Disposisi (sekarang opsional) |
| 9 | Penyedia WhatsApp | Integrasi notifikasi |
| 10 | Cakupan data kepegawaian | Form dan detail pegawai |
| 11 | Struktur jabatan, atasan, staf | Saran penerima disposisi |
| 12 | Penyimpanan dokumen | Unggah dan pratinjau berkas |
| 13 | Masa retensi dokumen | Kebijakan hapus arsip |
| ~~14~~ | ~~Surat keluar perlu persetujuan atau tidak~~ | **DIPUTUSKAN 29 November 2026: tidak ada approval di dalam aplikasi. Lihat B1** |

### 8.1 Celah yang saya temukan saat menyusun dokumen ini

Tiga hal ini wajib ada menurut PRD, tetapi nilainya belum pernah ditetapkan, dan **tidak** tercantum
di daftar PRD 14. Saya catat supaya tidak terlewat.

| Hal | Kenapa penting | Dasar |
|---|---|---|
| Nilai kolom **Status surat** pada surat masuk | PRD mewajibkan kolomnya di daftar, tetapi tidak pernah menyebut nilai apa saja yang boleh dipakai | PRD 4.2.B.1 |
| ~~Nilai kolom **Status surat** pada surat keluar~~ | **SELESAI 29 November 2026: tiga status, Dialokasikan, Tercatat, Dibatalkan. Lihat B8** | PRD 4.3.D.1 |
| Siapa yang boleh **membatalkan disposisi** | Status Dibatalkan ada, tetapi kewenangan pembatalnya tidak dirinci | PRD 4.4.B.3 |

Saran saya: untuk status surat, jangan mengarang istilah baru. Kalau memang tidak ada status
selain "tercatat", lebih jujur kolomnya diganti "Status Disposisi" saja untuk surat masuk, dan
untuk surat keluar dipakai status penerbitan yang akan ditentukan pada PRD 14 no.14.

**Pembaruan 29 November 2026:** status surat keluar sudah ditetapkan (B8). Status surat masuk
tetap diganti "Status Disposisi" seperti keputusan 25 November 2026.

---

## 9. Pembagian Kerja per Aktor

Ringkasan supaya mudah diperiksa: apakah kolom "tidak boleh" sudah sesuai keinginan Anda.

Setiap baris berasal dari matriks PRD 3.6. "Sesuai permission" berarti izinnya diatur Admin Utama,
bukan otomatis mengikuti nama role.

### 9.1 Admin Utama

| Boleh | Tidak boleh |
|---|---|
| Segala yang boleh dilakukan Admin, Atasan, dan Staf | Tidak ada pembatasan permission pengguna biasa (PRD 3.5) |
| Mengatur role dan permission | |
| Seluruh data surat, disposisi, pegawai, konfigurasi | |

### 9.2 Admin

Rujukan: PRD 3.2 dan baris Admin pada matriks PRD 3.6.

| Boleh | Tidak boleh |
|---|---|
| Mencatat dan mengubah surat masuk | Mengatur role dan permission |
| Menghapus surat masuk, sesuai permission | Konfigurasi sistem |
| Mencatat surat keluar | |
| Memberi disposisi, sesuai permission | |
| Melihat semua disposisi dan memantau | |
| Mengelola data pegawai | |
| Mengelola pengguna, sesuai permission | |

### 9.3 Atasan

Rujukan: PRD 3.3 dan baris Atasan pada matriks PRD 3.6.

| Boleh | Tidak boleh |
|---|---|
| Melihat surat masuk dan pratinjau dokumennya | Mencatat surat masuk |
| Mengubah data surat masuk, sesuai permission | Menghapus surat masuk |
| Memberi disposisi | Mengatur role dan permission |
| Memperbarui tindak lanjut | Mengelola pengguna |
| Memantau tindak lanjut seluruh disposisi | |
| Melihat surat keluar dan menambahnya, sesuai permission | |
| Melihat data dan detail pegawai | |
| Mengelola data pegawai, sesuai permission | |

### 9.4 Staf

Rujukan: PRD 3.4 dan baris Staf pada matriks PRD 3.6.

| Boleh | Tidak boleh |
|---|---|
| Melihat disposisi yang ditujukan kepadanya | Melihat disposisi pegawai lain |
| Memperbarui status tindak lanjut | Memberi disposisi |
| Melihat surat masuk sesuai aksesnya | Mencatat surat masuk |
| Melihat surat keluar | Mengelola pegawai |
| Menambah surat keluar, sesuai permission | Mengelola pengguna |
| Melihat profil sendiri dan pegawai yang diizinkan | Mengatur role dan permission |

---

## 10. Yang Dicatat Sistem (Audit Log)

Tidak ada layar audit di MVP saat ini, tetapi datanya wajib ada sejak awal (PRD 11).

| Kejadian | Dicatat |
|---|---|
| Login dan logout | ya |
| Tambah atau ubah surat masuk | ya |
| Tambah surat keluar dan penerbitan nomor | ya |
| Pembuatan disposisi | ya |
| Perubahan status disposisi dan riwayatnya | ya |
| Perubahan data pegawai | ya |
| Perubahan role dan permission | ya |
| Penghapusan atau pembatalan data | ya |

Isi minimal tiap catatan: siapa, aktivitas apa, data terkait, kapan, dan perubahan datanya.

---

## 11. Kondisi Gagal yang Wajib Ditangani

Bagian ini sering terlewat. Setiap butir harus punya perilaku yang jelas di UI (UI_UX 6).

| Kondisi | Perilaku |
|---|---|
| Data sedang dimuat | Kerangka abu-abu datar atau teks "Memuat data…" |
| Daftar kosong | "Belum ada data surat masuk." Tanpa ilustrasi |
| Filter tidak menemukan apa pun | "Tidak ada data yang sesuai dengan pencarian." + **Atur Ulang Filter** |
| Gagal memuat | "Data tidak dapat dimuat. Silakan coba lagi." + **Coba Lagi** |
| Tidak berwenang | "Anda tidak memiliki akses ke halaman ini." + tautan Dashboard |
| Data tidak ditemukan | "Data tidak ditemukan." + tautan kembali |
| Sedang menyimpan | Tombol nonaktif bertuliskan "Menyimpan…", cegah klik ganda |
| Validasi gagal | Pesan di bawah field, fokus ke field pertama yang salah |
| WhatsApp gagal terkirim | Disposisi tetap tersimpan, status kirim tercatat, ada kirim ulang |
| Nomor surat bentrok | Penyimpanan ditolak, nomor diambil ulang, pengguna diberi tahu |

---

## 12. Daftar Periksa untuk Anda

Beri tanda pada butir yang **tidak** sesuai keinginan Anda, lalu sebutkan nomornya. Ini cara
tercepat memakai dokumen ini.

| No. | Periksa apakah sudah benar | Dasar |
|---|---|---|
| 1 | Admin yang mencatat surat masuk, bukan Atasan atau Staf | PRD 7.1 |
| 2 | Atasan memberi disposisi dari halaman detail surat, bukan dari menu Disposisi | UI_UX 5.4 |
| 3 | Satu disposisi hanya untuk satu pegawai | PRD 14 no.6 |
| 4 | Status disposisi hanya empat: Menunggu, Diproses, Selesai, Dibatalkan | PRD 4.4.B.3 |
| 5 | Staf boleh mengubah status disposisinya sendiri | PRD 3.4 |
| 6 | Staf tidak boleh melihat disposisi pegawai lain | PRD 3.4 |
| 7 | Nomor surat keluar otomatis, reset tiap bulan, format 100/1/11/2026 | PRD 4.3.C |
| 8 | Nomor surat tidak bisa diketik manual oleh pengguna | PRD 4.3.D.2 |
| 9 | Notifikasi WhatsApp dikirim setelah disposisi tersimpan | PRD 4.2.B.5 |
| 10 | Gagal WhatsApp tidak membatalkan disposisi | PRD 4.2.B.5 |
| 11 | Tenggat disposisi opsional, bukan wajib | PRD 4.2.B.4 |
| 12 | "Terlambat" muncul saat tenggat lewat dan status belum selesai | UI_UX 5.5 |
| 13 | Batas "mendekati tenggat" 3 hari hanya asumsi tampilan | UI_UX 5.5 |
| 14 | Menu Pengguna & Hak Akses tidak tampil untuk Atasan dan Staf | UI_UX 3.1, 10 |
| 15 | Permission diatur per modul, bukan hanya per nama role | PRD 3.6 |
| 16 | Akun boleh ada tanpa data pegawai, dan sebaliknya | PRD 5.2.D |
| 17 | Audit log mencatat perubahan status disposisi | PRD 11 |
| 18 | Semua penolakan akses terjadi di backend, bukan hanya di UI | PRD 3.6, UI_UX 10 |

---

## 13. Cara Menjaga Dokumen Ini

- Satu perubahan aturan bisnis berarti satu perubahan di dokumen ini, disertai nomor butirnya.
- Keputusan yang sudah diambil dipindahkan dari bagian 8 ke alurnya, dan tanda **[TERBUKA]**
  diganti **[TERKUNCI]** beserta tanggal keputusan.
- Nomor butir yang sudah dirujuk jangan diubah. Tambahkan butir baru di akhir alur terkait.
- Bila ada alur baru yang belum tercakup, tulis dulu di sini sebelum menggambar layarnya.
  Ini mencegah desain mendahului aturan.

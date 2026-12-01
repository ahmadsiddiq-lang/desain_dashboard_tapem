# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# DASHBOARD TAPEM

**Nama Proyek:** Dashboard TAPEM  
**Dokumen:** Product Requirements Document  
**Versi:** 1.0  
**Status:** Draft  
**Fokus Pengembangan:** Modul E-Surat dan Daftar Pegawai

**Dokumen acuan pengembangan (wajib dibaca berurutan):**

| Urutan | Dokumen | Isi | Kewenangan |
|---|---|---|---|
| 1 | `PRD.md` (dokumen ini) | Kebutuhan produk dan aturan bisnis | Tertinggi untuk kebutuhan dan aturan bisnis |
| 2 | `WORKFLOW.md` | Alur kerja per pengguna, langkah demi langkah, beserta penanda bagian yang belum diputuskan | Wajib untuk memahami urutan kerja dan siapa mengerjakan apa |
| 3 | `UI_UX.md` | Token, komponen, dan aturan tampilan | Tertinggi untuk tampilan, tunduk pada PRD untuk isi |

`WORKFLOW.md` dan `UI_UX.md` adalah **acuan wajib**, bukan pelengkap. Ketiganya saling mengunci:

- `WORKFLOW.md` menjabarkan alur dari PRD tanpa menambah aturan bisnis baru.
- `UI_UX.md` mengatur tampilan dari isi yang sudah ditetapkan PRD.
- Bila terjadi benturan, urutan kewenangan di atas yang berlaku, dan benturan tersebut harus
  dilaporkan, bukan diputuskan sendiri.

---

## 1. Pendahuluan

### 1.1 Latar Belakang

Dashboard TAPEM merupakan aplikasi berbasis web yang dikembangkan untuk membantu meningkatkan efektivitas pengelolaan administrasi, persuratan, data pegawai, serta aktivitas pekerjaan di lingkungan TAPEM.

Dalam pelaksanaan pekerjaan sehari-hari, terdapat berbagai aktivitas administrasi yang membutuhkan pencatatan, pengarsipan, koordinasi, dan pemantauan. Apabila aktivitas tersebut dilakukan secara terpisah, proses pencarian informasi dan pengelolaan data dapat menjadi kurang efisien.

Oleh karena itu, diperlukan sebuah aplikasi terpusat yang dapat membantu pegawai TAPEM mengelola berbagai kebutuhan administrasi dalam satu sistem.

Dashboard TAPEM dirancang sebagai aplikasi modular. Artinya, aplikasi ini tidak hanya dibuat untuk memenuhi satu kebutuhan, tetapi memiliki fondasi yang memungkinkan penambahan berbagai modul sesuai kebutuhan organisasi di masa mendatang.

### 1.2 Tujuan Pengembangan

Tujuan utama pengembangan Dashboard TAPEM adalah:

1. Mempermudah pengelolaan surat masuk dan surat keluar.
2. Membantu proses pemberian dan pemantauan disposisi surat.
3. Mengotomatisasi penomoran surat keluar.
4. Mempermudah pencatatan dan pengarsipan dokumen persuratan.
5. Mempermudah pengelolaan data dan profil pegawai TAPEM.
6. Mempermudah koordinasi antara atasan dan staf.
7. Menyediakan sistem administrasi terpusat yang mudah digunakan.
8. Menjadi fondasi bagi pengembangan modul-modul lainnya.

### 1.3 Prinsip Pengembangan

Dashboard TAPEM harus dikembangkan dengan prinsip berikut:

- **Mudah digunakan:** Antarmuka harus sederhana dan mudah dipahami oleh seluruh pegawai.
- **Menyelesaikan masalah:** Setiap fitur harus memiliki tujuan yang jelas dan membantu pekerjaan.
- **Tidak mempersulit pekerjaan:** Sistem tidak boleh menambahkan proses administrasi yang tidak diperlukan.
- **Terstruktur:** Data harus tersimpan secara terorganisasi dan mudah ditemukan.
- **Aman:** Setiap pengguna hanya dapat mengakses fitur dan data sesuai hak aksesnya.
- **Berkembang:** Arsitektur aplikasi harus memungkinkan penambahan modul baru tanpa membangun ulang keseluruhan sistem.
- **Dapat dipelihara:** Kode dan struktur aplikasi harus jelas agar mudah dikembangkan oleh developer maupun AI coding agent.

---

## 2. Gambaran Umum Aplikasi

### 2.1 Konsep Aplikasi

Dashboard TAPEM adalah aplikasi administrasi internal berbasis web dengan sistem autentikasi dan pembagian hak akses berdasarkan peran pengguna (Role-Based Access Control/RBAC).

Aplikasi akan memiliki beberapa modul utama yang dapat dikembangkan secara bertahap.

Pada tahap awal, pengembangan difokuskan pada dua modul:

1. **Modul E-Surat**
2. **Modul Daftar Pegawai**

Modul lainnya akan ditambahkan pada tahap pengembangan berikutnya.

### 2.2 Struktur Modul

Gambaran struktur modul Dashboard TAPEM:

```text
DASHBOARD TAPEM
│
├── Dashboard
│
├── E-Surat
│   ├── Surat Masuk
│   ├── Surat Keluar
│   └── Disposisi
│
├── Daftar Pegawai
│   ├── Data Pegawai
│   ├── Detail Pegawai
│   └── Profil Pegawai
│
└── Modul Mendatang
    ├── Tracking Task
    ├── Modul Administrasi
    └── Modul Lainnya
```

Catatan: Struktur modul mendatang merupakan gambaran rencana pengembangan, bukan fitur yang harus dibangun pada tahap pertama.

---

## 3. Pengguna dan Hak Akses

### 3.1 Jenis Pengguna

Dashboard TAPEM memiliki tiga jenis role utama:

1. Admin
2. Atasan
3. Staf

Selain ketiga role tersebut, sistem memiliki satu akun **Admin Utama (Super Admin)** yang mempunyai kewenangan penuh terhadap keseluruhan aplikasi.

Admin Utama merupakan tingkat kewenangan tertinggi dan bukan berarti harus menjadi role keempat yang terpisah dari ketiga role utama.

### 3.2 Admin

Admin bertugas mengelola operasional aplikasi dan administrasi data.

Hak akses dasar yang direncanakan:

- Mengakses dashboard.
- Melihat dan mengelola data surat masuk.
- Melihat dan mengelola data surat keluar.
- Melihat dan mengelola data disposisi.
- Mengelola data pegawai sesuai kewenangannya.
- Mengelola informasi dan dokumen persuratan.
- Membantu pengelolaan data pengguna.

Admin tidak otomatis memiliki seluruh kewenangan khusus atasan, misalnya memberikan disposisi. Kewenangan tersebut harus ditentukan melalui konfigurasi permission.

### 3.3 Atasan

Atasan bertugas melakukan pengawasan, memberikan arahan, serta mengelola proses disposisi surat masuk.

Hak akses dasar yang direncanakan:

- Melihat dashboard.
- Melihat daftar surat masuk.
- Membuka dan melihat preview dokumen surat masuk.
- Memberikan disposisi kepada pegawai.
- Melihat daftar disposisi.
- Memantau tindak lanjut disposisi.
- Melihat data surat keluar.
- Melihat daftar pegawai dan detail pegawai sesuai kewenangan.

Atasan memiliki kewenangan untuk memberikan arahan kepada pegawai melalui mekanisme disposisi.

### 3.4 Staf

Staf merupakan pengguna yang melaksanakan kegiatan administrasi dan pekerjaan yang diberikan melalui disposisi.

Hak akses dasar yang direncanakan:

- Melihat dashboard.
- Melihat surat masuk yang menjadi hak aksesnya.
- Melihat disposisi yang ditujukan kepadanya.
- Membuka detail dan dokumen disposisi.
- Memperbarui status tindak lanjut disposisi sesuai kewenangan.
- Melihat data surat keluar.
- Menambahkan data surat keluar sesuai permission yang diberikan.
- Melihat data pegawai sesuai kewenangan.

### 3.5 Admin Utama (Super Admin)

Admin Utama memiliki akses penuh terhadap seluruh sistem.

Hak akses:

- Mengakses seluruh modul.
- Melihat, menambah, mengubah, dan menghapus data sesuai kebijakan sistem.
- Mengelola akun pengguna.
- Mengatur role dan permission.
- Mengelola data pegawai.
- Mengelola seluruh data surat masuk.
- Mengelola seluruh data surat keluar.
- Mengelola seluruh disposisi.
- Mengatur konfigurasi sistem.
- Mengakses seluruh data yang tersedia.
- Melakukan pengawasan dan pemeliharaan sistem.

Admin Utama harus memiliki kemampuan untuk mengelola seluruh aplikasi tanpa dibatasi oleh permission pengguna biasa.

### 3.6 Matriks Hak Akses Awal

Tabel berikut merupakan rancangan awal. Hak akses final dapat disesuaikan dengan kebijakan TAPEM.

| Aktivitas | Admin Utama | Admin | Atasan | Staf |
|---|---|---|---|---|
| Melihat dashboard | Ya | Ya | Ya | Ya |
| Melihat surat masuk | Ya | Ya | Ya | Sesuai akses |
| Menambahkan surat masuk | Ya | Ya | Tidak | Tidak |
| Mengubah data surat masuk | Ya | Ya | Sesuai permission | Tidak |
| Menghapus surat masuk | Ya | Sesuai permission | Tidak | Tidak |
| Memberikan disposisi | Ya | Sesuai permission | Ya | Tidak |
| Melihat semua disposisi | Ya | Ya | Ya | Tidak |
| Melihat disposisi pribadi | Ya | Ya | Ya | Ya |
| Memperbarui tindak lanjut | Ya | Sesuai permission | Ya | Ya |
| Melihat surat keluar | Ya | Ya | Ya | Ya |
| Menambahkan surat keluar | Ya | Ya | Sesuai permission | Sesuai permission |
| Mengelola data pegawai | Ya | Ya | Sesuai permission | Tidak |
| Melihat profil pegawai | Ya | Ya | Ya | Ya |
| Mengelola pengguna | Ya | Sesuai permission | Tidak | Tidak |
| Mengelola role dan permission | Ya | Tidak | Tidak | Tidak |
| Konfigurasi sistem | Ya | Tidak | Tidak | Tidak |

**Catatan penting:**

- Matriks ini merupakan baseline, bukan ketentuan final.
- Permission harus dapat diatur secara terpisah, tidak hanya berdasarkan nama role.
- Hak akses harus diterapkan pada backend, bukan hanya menyembunyikan menu di frontend.
- Pengguna tidak boleh dapat mengakses data dengan memanipulasi URL atau request API.
- Admin Utama selalu memiliki kewenangan tertinggi.

---

# 4. Modul E-Surat

## 4.1 Gambaran Umum

Modul E-Surat merupakan modul utama pada tahap pertama pengembangan Dashboard TAPEM.

Modul ini bertujuan untuk membantu pengelolaan administrasi persuratan secara digital, mulai dari pencatatan surat masuk, pengelolaan surat keluar, hingga proses pemberian dan pemantauan disposisi.

Modul E-Surat memiliki empat menu utama:

1. Surat Masuk
2. Surat Keluar
3. Nota Dinas
4. Disposisi

**Catatan 30 November 2026:** menu **Nota Dinas** ditambahkan atas spesifikasi modul
tersendiri. Nota Dinas memakai mekanisme pencatatan dan penomoran yang hampir sama dengan
Surat Keluar, tetapi aturan penomorannya berbeda: nomor urut berlanjut **satu tahun**
(reset tiap tahun) dengan bulan **Romawi**, dan counternya **terpisah** dari Surat Keluar.
Rincian di `WORKFLOW.md` Alur B2 dan `UI_UX.md` 5.9.

---

## 4.2 Menu Surat Masuk

### A. Deskripsi

Menu Surat Masuk digunakan untuk mencatat dan mengelola seluruh surat yang diterima oleh TAPEM dari instansi lain, organisasi, maupun pihak terkait.

Setiap surat masuk harus memiliki data administrasi dan dokumen digital yang dapat dibuka melalui fitur preview.

Surat masuk juga menjadi sumber utama dalam proses pemberian disposisi oleh atasan.

### B. Fitur Utama

**1. Daftar Surat Masuk**

Menampilkan seluruh data surat masuk dalam bentuk tabel.

Informasi yang ditampilkan minimal:

- Nomor agenda atau nomor registrasi internal.
- Nomor surat dari pengirim.
- Tanggal surat.
- Tanggal diterima.
- Asal surat atau instansi pengirim.
- Perihal surat.
- Status surat.
- Status disposisi.

Pengguna dapat melakukan:

- Pencarian surat.
- Filter berdasarkan tanggal.
- Filter berdasarkan asal surat.
- Filter berdasarkan status.
- Melihat detail surat.
- Membuka dokumen surat.

**2. Tambah Surat Masuk**

Admin atau pengguna yang memiliki permission dapat menambahkan data surat masuk.

Data yang perlu dicatat:

| Field | Keterangan |
|---|---|
| Nomor agenda | Nomor registrasi internal surat |
| Nomor surat | Nomor surat dari pengirim |
| Tanggal surat | Tanggal yang tercantum pada surat |
| Tanggal diterima | Tanggal surat diterima TAPEM |
| Asal surat | Instansi atau pihak pengirim |
| Perihal | Ringkasan isi surat |
| Keterangan | Informasi tambahan jika diperlukan |
| File surat | Dokumen digital, misalnya PDF |

Nomor agenda merupakan identitas pencatatan internal. Aturan pembentukan nomor agenda perlu ditetapkan secara terpisah.

**3. Detail dan Preview Surat**

Ketika pengguna membuka salah satu surat, sistem menampilkan halaman detail yang memuat:

- Informasi lengkap surat.
- Identitas pengirim.
- Tanggal surat dan tanggal diterima.
- Perihal surat.
- Dokumen surat dalam bentuk preview.
- Informasi disposisi jika sudah tersedia.

Dokumen PDF sebaiknya dapat dilihat langsung melalui browser tanpa harus mengunduhnya terlebih dahulu.

**4. Pemberian Disposisi**

Atasan dapat memberikan disposisi berdasarkan surat masuk.

Alur pemberian disposisi:

1. Atasan membuka menu Surat Masuk.
2. Atasan memilih salah satu surat.
3. Atasan membuka detail surat.
4. Atasan memilih fitur Berikan Disposisi.
5. Sistem menampilkan formulir disposisi.
6. Atasan memilih pegawai penerima disposisi.
7. Atasan mengisi instruksi atau arahan.
8. Atasan menentukan tenggat waktu jika diperlukan.
9. Atasan menyimpan disposisi.
10. Sistem menyimpan data disposisi dan mengirimkan notifikasi WhatsApp kepada pegawai yang dituju.

Data disposisi minimal:

- Surat yang didisposisikan.
- Pegawai penerima.
- Isi instruksi disposisi.
- Tanggal disposisi.
- Tenggat waktu (opsional).
- Pembuat disposisi.
- Status tindak lanjut.

Satu surat masuk dapat memiliki lebih dari satu disposisi apabila diperlukan.

**5. Notifikasi WhatsApp**

Setelah disposisi berhasil disimpan, sistem akan mengirimkan pesan WhatsApp kepada pegawai yang dituju.

Isi notifikasi minimal:

- Informasi bahwa terdapat disposisi baru.
- Perihal surat.
- Nama pemberi disposisi.
- Ringkasan instruksi.
- Tautan menuju detail disposisi pada Dashboard TAPEM.

Ketentuan:

- Pengiriman WhatsApp dilakukan melalui layanan atau API WhatsApp yang sah.
- Nomor WhatsApp pegawai harus tersedia dan valid.
- Pengiriman pesan dilakukan setelah data disposisi berhasil disimpan.
- Kegagalan pengiriman WhatsApp tidak boleh menyebabkan data disposisi hilang.
- Sistem harus mencatat status pengiriman pesan.
- Jika pengiriman gagal, sistem menyediakan mekanisme pengiriman ulang.

Notifikasi WhatsApp merupakan sarana pemberitahuan, sedangkan data resmi disposisi tetap tersimpan di Dashboard TAPEM.

---

## 4.3 Menu Surat Keluar

### A. Deskripsi

Menu Surat Keluar digunakan untuk mencatat dan mengelola seluruh surat yang diterbitkan oleh TAPEM.

Fitur utama pada menu ini adalah pembuatan nomor surat secara otomatis berdasarkan format penomoran yang telah ditentukan.

Tujuannya adalah menghindari penomoran ganda, mempermudah pencatatan, dan menjaga konsistensi administrasi persuratan.

### B. Format Penomoran Surat

Format penomoran surat keluar:

```text
KODE TAPEM / NOMOR URUT / BULAN / TAHUN
```

Contoh:

```text
100/1/11/2026
100/2/11/2026
100/3/11/2026
```

Keterangan:

| Bagian | Keterangan |
|---|---|
| 100 | Kode TAPEM |
| 1 | Nomor urut surat |
| 11 | Bulan penerbitan |
| 2026 | Tahun penerbitan |

Kode TAPEM merupakan kode tetap yang digunakan dalam format penomoran awal.

### C. Aturan Penomoran Otomatis

Sistem harus menerapkan aturan berikut:

1. Nomor surat dibuat secara otomatis oleh sistem.
2. Nomor urut dimulai dari angka 1.
3. Nomor urut bertambah setiap kali surat baru berhasil diregistrasikan.
4. Nomor urut di-reset setiap pergantian bulan.
5. Bulan mengikuti bulan penerbitan surat.
6. Tahun mengikuti tahun penerbitan surat.
7. Nomor surat tidak boleh digunakan lebih dari satu kali.
8. Nomor yang sudah diterbitkan tidak boleh digunakan kembali.
9. Pembuatan nomor harus dilakukan secara aman untuk mencegah dua pengguna mendapatkan nomor yang sama secara bersamaan.

Contoh simulasi:

| Tanggal | Nomor Surat |
|---|---|
| 01 November 2026 | 100/1/11/2026 |
| 05 November 2026 | 100/2/11/2026 |
| 20 November 2026 | 100/3/11/2026 |
| 01 Desember 2026 | 100/1/12/2026 |
| 05 Desember 2026 | 100/2/12/2026 |
| 01 Januari 2027 | 100/1/1/2027 |

**Penting:** Nomor urut harus dihitung berdasarkan periode bulan dan tahun. Nomor bulan dan tahun tidak boleh diambil dari waktu perangkat pengguna secara sembarangan.

Sistem harus menggunakan tanggal penerbitan yang ditetapkan pada saat registrasi surat.

Untuk menghindari duplikasi, proses pembuatan nomor harus menggunakan transaksi database dan mekanisme penguncian atau mekanisme atomik yang sesuai.

### D. Fitur Utama

**1. Daftar Surat Keluar**

Menampilkan seluruh surat yang telah dicatat atau diterbitkan.

Informasi yang ditampilkan:

- Nomor surat.
- Tanggal surat.
- Perihal.
- Tujuan surat.
- Jenis surat.
- Pembuat atau pencatat.
- Status surat.
- Dokumen surat.

Pengguna dapat melakukan:

- Pencarian berdasarkan nomor surat.
- Pencarian berdasarkan perihal.
- Filter berdasarkan tanggal.
- Filter berdasarkan tahun.
- Filter berdasarkan bulan.
- Melihat detail surat.
- Membuka preview dokumen.

**2. Tambah Surat Keluar**

Pengguna yang memiliki permission dapat menambahkan data surat keluar.

Formulir minimal:

| Field | Keterangan |
|---|---|
| Nomor surat | Dibuat otomatis oleh sistem |
| Tanggal surat | Tanggal penerbitan surat |
| Perihal | Judul atau ringkasan surat |
| Tujuan | Instansi atau pihak penerima |
| Jenis surat | Klasifikasi surat |
| Keterangan | Informasi tambahan |
| File surat | Dokumen surat dalam format PDF |

Ketentuan:

- Pengguna tidak perlu mengetik nomor surat secara manual.
- Nomor surat ditampilkan oleh sistem.
- Nomor surat harus dipastikan unik sebelum data disimpan.
- Data surat harus tersimpan dengan nomor yang telah diterbitkan.
- Pengguna tidak boleh mengubah nomor surat secara bebas.

**3. Detail Surat Keluar**

Menampilkan seluruh informasi surat keluar, termasuk:

- Nomor surat.
- Tanggal penerbitan.
- Perihal.
- Tujuan.
- Jenis surat.
- Informasi pencatatan.
- Dokumen surat.

**4. Arsip Surat Keluar**

Seluruh surat keluar harus tersimpan sebagai arsip digital.

Dokumen dapat berupa PDF dan harus dapat dibuka kembali oleh pengguna yang memiliki hak akses.

---

## 4.4 Menu Disposisi

### A. Deskripsi

Menu Disposisi digunakan untuk menampilkan dan mengelola seluruh disposisi yang berasal dari surat masuk.

Menu ini menjadi tempat pemantauan instruksi atasan kepada pegawai.

Disposisi bukan merupakan surat yang berdiri sendiri, melainkan bagian dari proses pengelolaan surat masuk.

### B. Fitur Utama

**1. Daftar Disposisi**

Menampilkan data disposisi dalam bentuk tabel.

Informasi yang ditampilkan:

- Nomor atau identitas surat masuk.
- Perihal surat.
- Tanggal disposisi.
- Pemberi disposisi.
- Pegawai penerima.
- Instruksi disposisi.
- Tenggat waktu.
- Status tindak lanjut.

**2. Detail Disposisi**

Ketika pengguna membuka salah satu disposisi, sistem menampilkan:

- Informasi surat masuk terkait.
- Preview dokumen surat.
- Nama pemberi disposisi.
- Nama pegawai penerima.
- Isi instruksi.
- Tanggal pemberian disposisi.
- Tenggat waktu.
- Status tindak lanjut.

**3. Status Disposisi**

Status awal yang direncanakan:

| Status | Keterangan |
|---|---|
| Menunggu | Disposisi sudah diberikan, belum ditindaklanjuti |
| Diproses | Pegawai sedang melaksanakan instruksi |
| Selesai | Instruksi telah ditindaklanjuti |
| Dibatalkan | Disposisi dibatalkan oleh pihak berwenang |

Status harus diperbarui oleh pengguna yang memiliki kewenangan.

**4. Pemantauan Disposisi**

Atasan dapat melihat seluruh disposisi yang diberikan dan memantau progresnya.

Staf dapat melihat disposisi yang ditujukan kepadanya dan memperbarui status tindak lanjut sesuai permission.

Perubahan status harus tercatat agar riwayat pelaksanaan disposisi dapat ditelusuri.

---

# 4A. Modul Nota Dinas (ditambahkan 30 November 2026)

## 4A.1 Gambaran Umum

Nota Dinas adalah dokumen administrasi internal TAPEM. Pencatatan dan penomorannya mengikuti pola
Surat Keluar (PRD 4.3), termasuk prinsip bahwa pembuatan, pemeriksaan, dan penandatanganan dokumen
tetap dilakukan di luar aplikasi. Aplikasi hanya mengurus registrasi nomor, pencatatan metadata,
dan pengarsipan digital.

## 4A.2 Format Penomoran

```text
KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN
```

Contoh: `100/2/XI/2026`.

| Ketentuan | Nilai |
|---|---|
| Kode TAPEM | Mengikuti konfigurasi kode pada Surat Keluar, bukan ditetapkan ulang |
| Nomor urut | Otomatis, berlanjut satu tahun |
| Reset | Setiap pergantian tahun |
| Bulan | Angka Romawi, mengikuti tanggal Nota Dinas |
| Tahun | Mengikuti tahun penerbitan |
| Counter | Terpisah dari Surat Keluar, tidak saling memengaruhi |
| Nomor batal | Tetap tercatat, tidak dapat dipakai ulang |

## 4A.3 Status

| Status | Keterangan |
|---|---|
| Dialokasikan | Nomor sudah diberikan, dokumen final belum diunggah |
| Tercatat | Data lengkap dan PDF final sudah diunggah |
| Dibatalkan | Nomor atau pencatatan dibatalkan |

## 4A.4 Larangan

- Nomor yang sudah terbit **tidak boleh dihapus permanen**.
- Nomor yang dibatalkan **tidak boleh dipakai ulang**.
- Counter Nota Dinas tidak boleh berbagi data dengan counter Surat Keluar.

## 4A.5 Hak Akses

Mengikuti hak akses Surat Keluar (PRD 3.6). Tidak ada role baru.

---

# 5. Modul Daftar Pegawai

## 5.1 Gambaran Umum

Modul Daftar Pegawai digunakan untuk menyimpan dan mengelola informasi seluruh pegawai di lingkungan TAPEM.

Modul ini menjadi pusat data pegawai yang dapat digunakan oleh modul lainnya.

Sebagai contoh, ketika atasan memberikan disposisi, sistem mengambil daftar pegawai dari modul ini sehingga atasan tidak perlu mengetik nama penerima secara manual.

Modul ini juga menjadi dasar untuk menghubungkan akun pengguna dengan identitas pegawai.

## 5.2 Fitur Utama

### A. Daftar Pegawai

Menampilkan seluruh pegawai dalam bentuk tabel.

Informasi yang ditampilkan minimal:

- Nama lengkap.
- NIP.
- Jabatan.
- Pangkat atau golongan.
- Nomor WhatsApp.
- Status kepegawaian.
- Status akun aplikasi.

Fitur daftar pegawai meliputi:

- Pencarian nama.
- Pencarian NIP.
- Filter jabatan.
- Filter status pegawai.
- Melihat detail pegawai.
- Menambahkan data pegawai.
- Mengubah data pegawai sesuai permission.

### B. Detail Pegawai

Setiap pegawai memiliki halaman detail yang berisi informasi lengkap.

Informasi yang direncanakan:

**Identitas Pegawai**
- Nama lengkap.
- NIP.
- Tempat lahir.
- Tanggal lahir.
- Jenis kelamin.

**Informasi Kepegawaian**
- Jabatan.
- Pangkat.
- Golongan.
- Unit kerja.
- Status kepegawaian.

**Informasi Kontak**
- Nomor telepon.
- Nomor WhatsApp.
- Email.

**Informasi Akun**
- Username atau email login.
- Role pengguna.
- Status akun.

Data yang belum diperlukan tidak harus ditampilkan pada tahap awal.

### C. Profil Pegawai

Setiap pegawai memiliki profil yang dapat digunakan untuk melihat informasi dirinya.

Pengguna dapat melihat informasi profil sesuai hak akses.

Perubahan data profil hanya dapat dilakukan oleh pengguna yang memiliki permission.

### D. Pengelolaan Akun Pegawai

Modul ini perlu mendukung hubungan antara data pegawai dan akun pengguna aplikasi.

Ketentuan:

1. Data pegawai tidak harus otomatis memiliki akun login.
2. Admin dapat membuat atau menghubungkan akun pengguna dengan data pegawai.
3. Setiap akun pengguna memiliki role.
4. Satu akun pengguna harus terhubung dengan identitas pegawai yang sesuai apabila akun tersebut merupakan akun pegawai TAPEM.
5. Admin Utama dapat mengelola akun dan role seluruh pengguna.

### E. Hak Akses Modul Pegawai

Hak akses disesuaikan dengan role dan permission.

Gambaran awal:

- Admin Utama: dapat melakukan seluruh pengelolaan data pegawai.
- Admin: dapat menambah, melihat, dan mengubah data pegawai sesuai permission.
- Atasan: dapat melihat data dan profil pegawai.
- Staf: dapat melihat profil sendiri dan informasi pegawai yang diizinkan.

---

# 6. Dashboard Utama

Dashboard merupakan halaman pertama yang ditampilkan setelah pengguna berhasil login.

Informasi yang ditampilkan dapat menyesuaikan role pengguna.

### 6.1 Informasi Umum

Dashboard dapat menampilkan:

- Jumlah surat masuk.
- Jumlah surat keluar.
- Jumlah disposisi.
- Jumlah disposisi yang belum selesai.
- Jumlah pegawai.
- Aktivitas terbaru.

### 6.2 Dashboard Atasan

Informasi tambahan yang relevan:

- Surat masuk terbaru.
- Disposisi yang belum ditindaklanjuti.
- Disposisi yang mendekati tenggat waktu.
- Ringkasan progres disposisi.

### 6.3 Dashboard Staf

Informasi tambahan yang relevan:

- Disposisi yang diterima.
- Disposisi yang belum dikerjakan.
- Disposisi yang sedang diproses.
- Disposisi yang mendekati tenggat waktu.

### 6.4 Dashboard Admin

Informasi tambahan yang relevan:

- Ringkasan seluruh surat masuk.
- Ringkasan seluruh surat keluar.
- Ringkasan disposisi.
- Aktivitas administrasi terbaru.

Dashboard harus menampilkan data sesuai hak akses masing-masing pengguna.

---

# 7. Alur Kerja Utama (Business Workflow)

Bagian ini menjelaskan bagaimana pengguna berinteraksi dengan sistem dalam aktivitas sehari-hari.

## 7.1 Alur Surat Masuk dan Disposisi

```text
SURAT DITERIMA TAPEM
        |
        v
ADMIN MENCATAT SURAT
        |
        v
ADMIN MENGUNGGAH DOKUMEN
        |
        v
SURAT TERSIMPAN DI SISTEM
        |
        v
ATASAN MELIHAT SURAT MASUK
        |
        v
ATASAN MEMBUAT DISPOSISI
        |
        v
MEMILIH PEGAWAI PENERIMA
        |
        v
MENYIMPAN DISPOSISI
        |
        v
SISTEM MENGIRIM NOTIFIKASI WA
        |
        v
STAF MENERIMA NOTIFIKASI
        |
        v
STAF MEMBUKA DETAIL DISPOSISI
        |
        v
STAF MELAKSANAKAN INSTRUKSI
        |
        v
STAF MEMPERBARUI STATUS
        |
        v
ATASAN MEMANTAU PROGRES
```

## 7.2 Alur Surat Keluar

```text
PENGGUNA MEMBUKA MENU SURAT KELUAR
        |
        v
MEMILIH TAMBAH SURAT
        |
        v
MENGISI DATA SURAT
        |
        v
SISTEM MEMBUAT NOMOR OTOMATIS
        |
        v
PENGGUNA MEMERIKSA DATA
        |
        v
PENGGUNA MENYIMPAN SURAT
        |
        v
DATA DAN NOMOR SURAT TERSIMPAN
        |
        v
DOKUMEN MENJADI ARSIP SURAT KELUAR
```

Nomor surat harus diterbitkan melalui proses penyimpanan yang aman. Sistem tidak boleh menghasilkan nomor yang sama untuk dua surat berbeda.

---

# 8. Kebutuhan Fungsional Sistem

Berikut daftar kebutuhan fungsional yang harus dipenuhi.

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-001 | Sistem menyediakan login dan logout | Wajib |
| FR-002 | Sistem memiliki role Admin, Atasan, dan Staf | Wajib |
| FR-003 | Sistem memiliki Admin Utama dengan akses penuh | Wajib |
| FR-004 | Sistem menerapkan permission berdasarkan role | Wajib |
| FR-005 | Admin dapat mencatat surat masuk | Wajib |
| FR-006 | Sistem dapat mengunggah dokumen surat masuk | Wajib |
| FR-007 | Sistem dapat menampilkan preview surat PDF | Wajib |
| FR-008 | Atasan dapat memberikan disposisi | Wajib |
| FR-009 | Atasan dapat memilih pegawai penerima disposisi | Wajib |
| FR-010 | Sistem mengirim notifikasi WhatsApp setelah disposisi dibuat | Wajib |
| FR-011 | Sistem mencatat status pengiriman WhatsApp | Wajib |
| FR-012 | Sistem menampilkan daftar disposisi | Wajib |
| FR-013 | Staf dapat melihat disposisi yang ditujukan kepadanya | Wajib |
| FR-014 | Staf dapat memperbarui status tindak lanjut | Wajib |
| FR-015 | Atasan dapat memantau progres disposisi | Wajib |
| FR-016 | Sistem menyediakan menu surat keluar | Wajib |
| FR-017 | Sistem menghasilkan nomor surat secara otomatis | Wajib |
| FR-018 | Nomor urut surat di-reset setiap bulan | Wajib |
| FR-019 | Sistem mencegah nomor surat ganda | Wajib |
| FR-020 | Sistem menyimpan arsip digital surat keluar | Wajib |
| FR-021 | Sistem menyediakan daftar pegawai | Wajib |
| FR-022 | Sistem menyediakan detail profil pegawai | Wajib |
| FR-023 | Admin dapat mengelola data pegawai | Wajib |
| FR-024 | Sistem menghubungkan akun dengan data pegawai | Wajib |
| FR-025 | Sistem menyediakan dashboard berdasarkan role | Wajib |

---

# 9. Kebutuhan Non-Fungsional

Kebutuhan non-fungsional menjelaskan standar kualitas yang harus dipenuhi oleh aplikasi.

### 9.1 Keamanan

- Password pengguna harus disimpan menggunakan hashing yang aman.
- Sistem harus menerapkan autentikasi.
- Sistem harus menerapkan otorisasi pada backend.
- Pengguna tidak boleh mengakses data di luar kewenangannya.
- File dokumen harus dilindungi dari akses publik yang tidak sah.
- Proses unggah file harus memvalidasi tipe dan ukuran file.
- Sistem harus memiliki mekanisme pencatatan aktivitas penting (audit log).
- Aksi sensitif harus dapat ditelusuri berdasarkan pengguna dan waktu.

### 9.2 Performa

- Halaman harus dapat dibuka dengan cepat.
- Tabel harus mendukung pagination.
- Pencarian dan filter harus berjalan secara efisien.
- Dokumen PDF tidak perlu diunduh seluruhnya jika mekanisme preview memungkinkan streaming.
- Proses pengiriman notifikasi WhatsApp sebaiknya dilakukan melalui background job agar tidak menghambat proses penyimpanan disposisi.

### 9.3 Responsivitas

Aplikasi harus dapat digunakan melalui:

- Komputer desktop.
- Laptop.
- Tablet.
- Smartphone.

Tampilan harus menyesuaikan ukuran perangkat.

### 9.4 Keandalan Data

- Data surat tidak boleh hilang akibat kegagalan pengiriman notifikasi.
- Nomor surat harus unik.
- Perubahan data penting harus dapat ditelusuri.
- Sistem harus memiliki mekanisme backup database.
- Arsip digital harus memiliki mekanisme backup dan pemulihan.

### 9.5 Kemudahan Pemeliharaan

- Struktur kode harus modular.
- Komponen yang digunakan berulang harus dipisahkan.
- Logika bisnis tidak boleh seluruhnya ditempatkan di frontend.
- Setiap modul harus memiliki batas tanggung jawab yang jelas.
- Perubahan pada satu modul sebisa mungkin tidak merusak modul lainnya.

---

# 10. Pengelolaan Dokumen dan Arsip Digital

Dokumen persuratan merupakan salah satu data penting dalam Dashboard TAPEM.

Sistem harus mendukung penyimpanan dokumen digital, khususnya PDF.

Jenis dokumen:

1. Dokumen surat masuk.
2. Dokumen surat keluar.
3. Dokumen pendukung persuratan jika diperlukan.

Ketentuan:

- File disimpan menggunakan sistem penyimpanan yang sesuai.
- Database menyimpan metadata dan referensi lokasi file.
- Database tidak perlu menyimpan isi file PDF secara langsung.
- Dokumen tidak boleh dapat diakses secara publik tanpa otorisasi.
- Pengguna yang memiliki hak akses dapat melihat atau mengunduh dokumen.
- Sistem harus dapat menemukan dokumen berdasarkan data surat.
- Penghapusan data surat tidak boleh secara otomatis menghapus arsip penting tanpa kebijakan yang jelas.

Penyedia penyimpanan dokumen akan ditentukan pada tahap perancangan teknis.

---

# 11. Audit Log dan Riwayat Aktivitas

Sistem harus mencatat aktivitas penting agar pengelolaan administrasi dapat dipertanggungjawabkan.

Aktivitas yang perlu dicatat:

- Pengguna login dan logout.
- Penambahan surat masuk.
- Perubahan data surat masuk.
- Penambahan surat keluar.
- Penerbitan nomor surat.
- Pembuatan disposisi.
- Perubahan status disposisi.
- Perubahan data pegawai.
- Perubahan role dan permission.
- Penghapusan atau pembatalan data.

Informasi audit log minimal:

- Pengguna yang melakukan aktivitas.
- Jenis aktivitas.
- Data yang berkaitan.
- Waktu aktivitas.
- Perubahan data jika relevan.

Audit log harus dilindungi dari perubahan oleh pengguna biasa.

---

# 12. Batasan Pengembangan Tahap Pertama (MVP)

Pengembangan awal harus berfokus pada fitur yang benar-benar diperlukan untuk menjalankan proses persuratan dan pengelolaan data pegawai.

### 12.1 Fitur yang Termasuk MVP

**Fondasi aplikasi**
- Login dan logout.
- Role dan permission.
- Admin Utama.
- Dashboard berdasarkan role.

**E-Surat**
- Surat masuk.
- Unggah dan preview dokumen.
- Pencatatan surat masuk.
- Pemberian disposisi.
- Notifikasi WhatsApp.
- Daftar disposisi.
- Pemantauan status disposisi.
- Surat keluar.
- Penomoran otomatis.
- Pengarsipan surat keluar.

**Daftar Pegawai**
- Daftar pegawai.
- Detail pegawai.
- Profil pegawai.
- Pengelolaan data pegawai.
- Hubungan data pegawai dengan akun pengguna.

### 12.2 Fitur di Luar MVP

Fitur berikut belum menjadi prioritas pengembangan pertama:

- Tracking Task.
- Manajemen kegiatan tahunan.
- Manajemen agenda kegiatan.
- Pengelolaan konten website utama TAPEM.
- Sistem tanda tangan elektronik.
- Integrasi dengan sistem pemerintahan lainnya.
- Workflow persetujuan surat yang kompleks.
- Aplikasi mobile native.

Fitur tersebut dapat dipertimbangkan pada tahap pengembangan berikutnya.

---

# 13. Kriteria Keberhasilan (Acceptance Criteria)

Pengembangan tahap pertama dianggap berhasil apabila:

### Autentikasi dan Hak Akses
- Pengguna dapat login dan logout.
- Setiap pengguna memiliki role.
- Setiap role memiliki hak akses yang sesuai.
- Admin Utama dapat mengakses seluruh fitur.
- Pengguna tidak dapat mengakses fitur yang tidak menjadi haknya.

### Surat Masuk
- Admin dapat mencatat surat masuk.
- Dokumen dapat diunggah.
- Dokumen dapat ditampilkan melalui preview.
- Atasan dapat melihat surat masuk.
- Surat masuk dapat digunakan sebagai sumber disposisi.

### Disposisi
- Atasan dapat membuat disposisi.
- Atasan dapat memilih pegawai penerima.
- Data disposisi tersimpan dengan benar.
- Notifikasi WhatsApp dikirimkan setelah disposisi berhasil disimpan.
- Kegagalan WhatsApp tidak menghilangkan data disposisi.
- Staf dapat melihat disposisi yang ditujukan kepadanya.
- Staf dapat memperbarui status sesuai kewenangan.
- Atasan dapat memantau status tindak lanjut.

### Surat Keluar
- Pengguna berwenang dapat mencatat surat keluar.
- Nomor surat dihasilkan secara otomatis.
- Format nomor sesuai ketentuan.
- Nomor urut bertambah dalam bulan yang sama.
- Nomor urut kembali ke 1 pada bulan berikutnya.
- Tidak ada nomor surat ganda, termasuk ketika beberapa pengguna membuat surat secara bersamaan.
- Dokumen surat dapat diarsipkan dan dibuka kembali.

### Daftar Pegawai
- Admin dapat mengelola data pegawai.
- Pengguna dapat melihat detail pegawai sesuai hak akses.
- Akun pengguna dapat dihubungkan dengan data pegawai.
- Atasan dapat memilih pegawai dari daftar yang tersedia saat membuat disposisi.

---

# 14. Hal yang Masih Memerlukan Keputusan

Bagian ini sangat penting.

Tidak semua aturan operasional sudah ditentukan. AI maupun developer tidak boleh menganggap keputusan di bawah ini sudah final.

Sebelum implementasi fitur terkait, keputusan berikut perlu dikonfirmasi.

| No. | Hal yang Perlu Diputuskan | Keterangan |
|---|---|---|
| 1 | Format nomor agenda surat masuk | Apakah menggunakan nomor urut atau format tertentu? |
| 2 | Kode TAPEM | Apakah kode 100 berlaku permanen? |
| ~~3~~ | ~~Siapa yang boleh membuat surat keluar?~~ | **DIPUTUSKAN 29 November 2026.** Admin, Atasan, dan Staf sama-sama boleh membuat atau mengambil nomor, mengikuti permission masing-masing role. Rincian di `WORKFLOW.md` B1 |
| ~~4~~ | ~~Pengeditan nomor surat~~ | **DIPUTUSKAN 29 November 2026.** Nomor tidak diedit. Bila salah, nomor dibatalkan dengan alasan wajib, lalu diambil nomor baru. Nomor yang dibatalkan tidak dapat dipakai ulang. Rincian di `WORKFLOW.md` B7 |
| 5 | Penghapusan surat | Apakah data dapat dihapus atau hanya dibatalkan? |
| 6 | Pengelolaan disposisi | Apakah satu surat dapat didisposisikan kepada beberapa pegawai sekaligus? |
| 7 | Tindak lanjut disposisi | Apakah staf cukup mengubah status atau juga perlu mengunggah laporan hasil tindak lanjut? |
| 8 | Tenggat waktu | Apakah semua disposisi wajib memiliki tenggat waktu? |
| 9 | WhatsApp | Menggunakan penyedia layanan/API apa? |
| 10 | Data pegawai | Apakah seluruh data kepegawaian akan dimasukkan atau hanya data yang dibutuhkan aplikasi? |
| 11 | Struktur jabatan | Bagaimana hubungan jabatan, atasan, dan staf di TAPEM? |
| 12 | Arsip digital | Menggunakan penyimpanan lokal server, object storage, atau Google Drive? |
| 13 | Retensi dokumen | Berapa lama dokumen harus disimpan? |
| ~~14~~ | ~~Approval surat keluar~~ | **DIPUTUSKAN 29 November 2026.** Tidak ada approval di dalam aplikasi. Pembuatan dan penandatanganan surat dilakukan di luar aplikasi. Rincian di `WORKFLOW.md` B1 |

Keputusan pada bagian ini harus diperbarui ketika kebijakan sudah ditetapkan.

### 14.1 Keputusan Modul Surat Keluar (29 November 2026)

Tiga butir di atas ditutup oleh spesifikasi modul Surat Keluar dari pemilik produk. Spesifikasi itu
juga menetapkan hal yang belum pernah tertulis di PRD:

| Hal | Keputusan |
|---|---|
| Waktu nomor dialokasikan | Nomor diberikan **sebelum** dokumen surat dibuat, bukan saat data disimpan |
| Periode penomoran | Mengikuti **tanggal surat**, bukan tanggal mengambil nomor |
| Status surat keluar | Tiga status: **Dialokasikan**, **Tercatat**, **Dibatalkan** |
| Urutan kerja | Ambil nomor, buat dan tandatangani surat di luar aplikasi, lalu lengkapi pencatatan dan unggah PDF final |
| Kewenangan membatalkan | Mengikuti permission; waktu dan pengguna pembatal masuk audit log |

Butir yang masih terbuka dan menyentuh modul ini: **no.2** (kode TAPEM 100 permanen),
**no.12** (penyimpanan dokumen), **no.13** (retensi dokumen).

**Catatan pertentangan:** PRD 4.3.C butir 3 sebelumnya menyiratkan nomor terbit saat registrasi surat
("bertambah setiap kali surat baru berhasil diregistrasikan"). Keputusan 29 November 2026 menggeser
waktu itu ke saat nomor diambil, dan 4.3.C butir 9 tetap berlaku (aman terhadap nomor ganda).
Perbedaan ini sudah disetujui pemilik produk lewat spesifikasi modul, bukan diputuskan sendiri.

---

# 15. Arahan untuk AI Coding Agent

Bagian ini menjadi aturan penting bagi AI yang akan membantu proses pengembangan Dashboard TAPEM.

AI harus membaca dan memahami **ketiga dokumen acuan** sebelum mengerjakan fitur apa pun:

1. `PRD.md` (dokumen ini): kebutuhan produk dan aturan bisnis.
2. `WORKFLOW.md`: alur kerja per pengguna, urutan langkah, dan penanda bagian yang belum diputuskan.
3. `UI_UX.md`: token, komponen, dan aturan tampilan.

Membaca PRD saja **tidak cukup**. Sebagian besar kesalahan implementasi terjadi karena alur kerja
dan kepemilikan aksi tidak dibaca: siapa mencatat surat, siapa memberi disposisi, di layar mana aksi
itu berada, dan apa yang terjadi setelahnya. Semua itu ada di `WORKFLOW.md`.

### 15.1 Memahami Kebutuhan

- Jadikan PRD ini sebagai acuan kebutuhan produk.
- Jadikan `WORKFLOW.md` sebagai acuan urutan kerja dan pembagian tugas antar pengguna.
- Jangan membuat fitur yang tidak memiliki dasar kebutuhan.
- Jangan mengubah alur bisnis tanpa persetujuan.
- Jangan mengasumsikan aturan yang belum ditentukan.
- Jangan membangun bagian yang ditandai **[TERBUKA]** atau **[TERBUKA PRD 14 no. n]** di
  `WORKFLOW.md` sebelum keputusannya ditetapkan.
- Jika ada kebutuhan yang belum jelas, tanyakan sebelum membuat keputusan yang berdampak pada sistem.

### 15.1a Urutan Kerja yang Wajib Diikuti

Sebelum menulis kode untuk sebuah fitur:

1. Cari alur yang memuat fitur tersebut di `WORKFLOW.md` (Alur A, B, C, atau D).
2. Periksa tanda pada butir terkait. Bila **[TERBUKA]**, berhenti dan tanyakan.
3. Periksa pembagian kerja per aktor di `WORKFLOW.md` bagian 9, siapa boleh melakukan apa.
4. Periksa kondisi gagal di `WORKFLOW.md` bagian 11, setiap daftar dan form wajib punya perilakunya.
5. Baru tentukan tampilannya menurut `UI_UX.md`.

Bila produk yang diminta tidak ada di alur mana pun, jangan langsung membangun. Laporkan bahwa
alurnya belum ada, lalu minta keputusan.

### 15.2 Pengembangan Bertahap

- Bangun aplikasi secara bertahap.
- Jangan membangun semua modul sekaligus.
- Prioritaskan fondasi aplikasi sebelum fitur kompleks.
- Pastikan setiap fitur selesai dan dapat diuji sebelum melanjutkan ke fitur berikutnya.
- Jangan merusak fitur yang sudah berjalan ketika menambahkan fitur baru.

### 15.3 Arsitektur dan Kode

- Gunakan struktur kode yang modular.
- Pisahkan frontend, backend, dan database sesuai tanggung jawabnya.
- Pisahkan logika bisnis dari komponen antarmuka.
- Terapkan validasi pada frontend dan backend.
- Terapkan permission pada setiap endpoint yang membutuhkan otorisasi.
- Gunakan transaksi database untuk proses yang membutuhkan konsistensi data, terutama penerbitan nomor surat.
- Hindari duplikasi kode.
- Hindari membuat abstraksi yang tidak diperlukan.
- Dokumentasikan keputusan teknis yang penting.

### 15.4 Menjaga Integritas Produk

- Jangan mengubah format nomor surat tanpa persetujuan.
- Jangan mengubah hubungan antara surat masuk dan disposisi tanpa persetujuan.
- Jangan memberikan akses pengguna di luar permission.
- Jangan menganggap notifikasi WhatsApp sebagai pengganti data disposisi.
- Jangan menyimpan dokumen sensitif pada lokasi publik tanpa perlindungan.
- Jangan menghapus data penting secara permanen tanpa kebijakan yang jelas.

### 15.5 Prinsip Utama

AI harus bertindak sebagai asisten developer yang memahami kebutuhan aplikasi, bukan sekadar generator kode.

Jika terdapat konflik antara implementasi yang sedang dibuat dengan kebutuhan dalam PRD, AI harus menjelaskan konflik tersebut dan meminta konfirmasi sebelum mengubah aturan bisnis.

---

# 16. Penutup

Dashboard TAPEM dikembangkan sebagai sistem administrasi internal yang bertujuan membantu pekerjaan pegawai menjadi lebih mudah, terstruktur, dan efisien.

Pengembangan dilakukan secara bertahap dengan memprioritaskan kebutuhan yang paling mendesak.

Pada tahap pertama, fokus utama adalah Modul E-Surat dan Daftar Pegawai.

Kedua modul tersebut akan menjadi fondasi bagi pengembangan fitur-fitur lainnya.

Keberhasilan Dashboard TAPEM tidak hanya diukur dari banyaknya fitur yang tersedia, tetapi dari seberapa besar aplikasi mampu membantu pekerjaan sehari-hari tanpa menambah kerumitan administrasi.

**Prinsip akhir pengembangan: Bangun aplikasi yang benar-benar digunakan karena membantu pekerjaan, bukan aplikasi yang justru menjadi pekerjaan tambahan.**
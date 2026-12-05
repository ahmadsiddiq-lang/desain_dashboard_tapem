import { writeFileSync } from 'node:fs';
import {
  script, tokens, note, bandTitle, BAND_TITLE_H,
  dashboardAdmin, dashboardAtasan, dashboardStaf,
  suratMasukDaftar, suratMasukTambah, suratMasukDetail,
  pegawaiDaftar, pegawaiDetail, pegawaiTambah,
  disposisiBerikan, disposisiDaftar, disposisiDetail,
  suratKeluarDaftar, suratKeluarBuatNomor, suratKeluarNomorDialokasikan,
  suratKeluarLengkapi, suratKeluarDetail, suratKeluarBatalkan,
  login, loginGalat, penggunaDaftar, penggunaAturRole, penggunaUbahRole,
  keadaanKosong, keadaanKosongFilter, keadaanMemuat, keadaanGagal,
  keadaanTidakBerwenang, keadaanTidakDitemukan, keadaanValidasi,
  filterSuratMasuk, filterSuratKeluar, filterDisposisi, filterPegawai, filterPengguna,
  notaDinasDaftar, notaDinasTambah, notaDinasDetail, notaDinasBatalkan, filterNotaDinas,
  konfirmasiKeluar, dashboardAdminRole, mobileSuratMasukDaftar,
  mobileDrawer, mobileSuratMasukTambah, mobileSuratMasukDetail, mobileFilter,
  mobileDashboard, mobileLogin, mobileDashboardAtasan, mobileDashboardStaf,
  mobileSuratKeluarDaftar, mobileSuratKeluarBuatNomor, mobileSuratKeluarNomor,
  mobileSuratKeluarLengkapi, mobileSuratKeluarDetail,
  mobileNotaDinasDaftar, mobileNotaDinasTambah, mobileNotaDinasDetail,
  mobilePegawaiDaftar, mobilePegawaiDetail, mobilePegawaiTambah,
  mobileDisposisiDaftar, mobileDisposisiBerikan, mobileDisposisiDetail,
  mobilePenggunaDaftar, mobilePenggunaAturRole, mobilePenggunaUbahRole,
  mobileKonfirmasiKeluar, mobileSuratKeluarBatalkan, mobileNotaDinasBatalkan,
  mobileKeadaanKosong, mobileKeadaanKosongFilter, mobileKeadaanMemuat,
  mobileKeadaanGagal, mobileKeadaanValidasi, mobileKeadaanTidakBerwenang,
  mobileKeadaanTidakDitemukan, mobileFilterSuratKeluar, mobileFilterDisposisi,
  mobileFilterNotaDinas, mobileFilterPegawai, mobileFilterPengguna,
  profilSaya, mobileProfilSaya
} from './build.mjs';

/* ============================================================ tata letak kanvas
   Kanvas disusun PER MODUL, bukan per tahap pembangunan. Satu blok = satu modul,
   disusun vertikal mengikuti urutan menu di sidebar. Di dalam satu blok:
     baris 1  judul blok
     baris 2  layar desktop, berderet horizontal mengikuti alur kerja
     baris 3  layar ponsel dari alur yang sama, berderet horizontal

   Sebelumnya seluruh kanvas satu kolom: 94.560px tinggi dengan lebar 2.240px
   (rasio 42:1), dan layar ponsel diberi pitch tetap 1.700px sehingga menyisakan
   banyak ruang mati. Sekarang lebar baris mengikuti jumlah layar, dan jarak antar
   layar tetap.

   TINGGI LAYAR PONSEL. Layar ponsel tingginya mengikuti isi (hug), jadi tinggi
   sebenarnya baru diketahui setelah FigCraft menata letak, bukan saat skrip ini
   berjalan. Karena itu tinggi tiap layar ponsel ditulis pada MOBILE_HEIGHTS: hasil
   pengukuran build, bukan tebakan. Angka itu hanya bergantung pada ISI layar, bukan
   posisinya, jadi tetap benar walau letaknya berpindah. Layar desktop selalu 900px.

   Agar angka di MOBILE_HEIGHTS tidak diam-diam usang, skrip ini juga menulis
   `layout.json` berisi tinggi yang DIASUMSIKAN untuk setiap layar. `node verify.mjs`
   membandingkannya dengan tinggi hasil build, dan gagal bila berbeda lebih dari 1px.
   Bila build melaporkan selisih, perbarui MOBILE_HEIGHTS dengan angka dari verify. */

const DESKTOP_W = 1440;
const DESKTOP_H = 900;
const MOBILE_W = 360;

const GAP = 96;           // jarak antar layar dalam satu baris
const ROW_GAP = 96;       // jarak baris desktop ke baris ponsel
const BAND_GAP = 160;     // jarak antar blok modul
const TITLE_GAP = 40;     // jarak judul blok ke baris pertama

/* Tinggi nyata layar ponsel, diukur dari dashboard-tapem.figcraft (Tahap 13).
   Layar yang tidak tercatat memakai MOBILE_FALLBACK_H dan akan ditandai verify. */
const MOBILE_HEIGHTS = {
  '49 · Mobile, Login': 800,
  '49 · Mobile, Login Galat': 800,
  '48 · Mobile, Dashboard': 867,
  '50 · Mobile, Dashboard Atasan': 867,
  '51 · Mobile, Dashboard Staf': 800,
  '44 · Mobile, Drawer': 800,
  '43 · Mobile, Surat Masuk Daftar': 800,
  '45 · Mobile, Surat Masuk Tambah': 1075,
  '46 · Mobile, Surat Masuk Detail': 896,
  '47 · Mobile, Panel Filter': 800,
  '52 · Mobile, Surat Keluar Daftar': 800,
  '53 · Mobile, Surat Keluar Buat Nomor': 995,
  '54 · Mobile, Surat Keluar Nomor Dialokasikan': 1003,
  '55 · Mobile, Surat Keluar Lengkapi': 1021,
  '56 · Mobile, Surat Keluar Detail': 800,
  '57 · Mobile, Nota Dinas Daftar': 800,
  '58 · Mobile, Nota Dinas Tambah': 1033,
  '59 · Mobile, Nota Dinas Detail': 920,
  '60 · Mobile, Daftar Pegawai': 800,
  '61 · Mobile, Detail Pegawai': 1021,
  '62 · Mobile, Tambah Pegawai': 1541,
  '63 · Mobile, Disposisi Daftar': 800,
  '64 · Mobile, Disposisi Berikan': 1019,
  '65 · Mobile, Disposisi Detail': 1210,
  '66 · Mobile, Pengguna Daftar': 800,
  '67 · Mobile, Pengguna Atur Role': 1453,
  '68 · Mobile, Pengguna Konfirmasi Role': 800,
  '69 · Mobile, Konfirmasi Keluar': 867,
  '70 · Mobile, Surat Keluar Batalkan Nomor': 800,
  '71 · Mobile, Nota Dinas Batalkan': 800,
  '72 · Mobile, Keadaan Kosong': 800,
  '73 · Mobile, Keadaan Kosong Filter Aktif': 800,
  '74 · Mobile, Keadaan Memuat': 800,
  '75 · Mobile, Keadaan Gagal': 800,
  '76 · Mobile, Keadaan Validasi Gagal': 1239,
  '77 · Mobile, Keadaan Tidak Berwenang': 800,
  '78 · Mobile, Keadaan Tidak Ditemukan': 800,
  '79 · Mobile, Filter Surat Keluar': 800,
  '80 · Mobile, Filter Disposisi': 800,
  '81 · Mobile, Filter Nota Dinas': 800,
  '82 · Mobile, Filter Pegawai': 800,
  '83 · Mobile, Filter Pengguna': 800,
  '85 · Mobile, Profil Saya': 1079
};
const MOBILE_FALLBACK_H = 1000;
const TOKEN_H = { '00 · Token Desain': 1166, 'Catatan pembangunan, Tahap 1 sampai 10': 800 };

const assumed = [];

/* Satu item baris: lebar, tinggi, dan cara membuatnya. */
const D = (build, name, w = DESKTOP_W, h = DESKTOP_H) => {
  assumed.push({ name, h });
  return { w, h, build: p => build(p) };
};
const M = (name, build) => {
  const h = MOBILE_HEIGHTS[name] ?? MOBILE_FALLBACK_H;
  assumed.push({ name, h });
  return { w: MOBILE_W, h, build: p => build(p) };
};

/* Tempatkan deretan item pada satu baris; kembalikan tinggi baris. */
const placeRow = (items, y) => {
  let x = 0;
  let rowH = 0;
  for (const it of items) {
    it.build({ x, y });
    x += it.w + GAP;
    rowH = Math.max(rowH, it.h);
  }
  return rowH;
};

let cursorY = 0;

/* Satu blok modul. `desktop` dan `mobile` berisi item dari D() dan M(). */
const band = ({ title, subtitle, desktop = [], mobile = [] }) => {
  const startY = cursorY;
  const width = Math.max(
    desktop.length ? desktop.length * (DESKTOP_W + GAP) - GAP : 0,
    mobile.length ? mobile.length * (MOBILE_W + GAP) - GAP : 0,
    DESKTOP_W
  );

  bandTitle({
    x: 0, y: startY, w: width, title, subtitle,
    count: `${desktop.length} desktop · ${mobile.length} ponsel`
  });

  let y = startY + BAND_TITLE_H + TITLE_GAP;
  y += placeRow(desktop, y);
  if (desktop.length && mobile.length) y += ROW_GAP;
  y += placeRow(mobile, y);

  cursorY = y + BAND_GAP;
};

/* ------------------------------------------------- 1. Login dan sesi (FR-001) */
band({
  title: 'Login dan Sesi',
  subtitle: 'Masuk, galat masuk, konfirmasi keluar (UI_UX 5.1, PRD FR-001)',
  desktop: [
    D(p => login(p), '19 · Login'),
    D(p => loginGalat(p), '22 · Login, Galat'),
    D(p => konfirmasiKeluar(p), '41 · Konfirmasi Keluar')
  ],
  mobile: [
    M('49 · Mobile, Login', p => mobileLogin(p)),
    M('49 · Mobile, Login Galat', p => mobileLogin({ ...p, galat: true })),
    M('69 · Mobile, Konfirmasi Keluar', p => mobileKonfirmasiKeluar(p))
  ]
});

/* ------------------------------------------------ 2. Dashboard per role (PRD 6) */
band({
  title: 'Dashboard',
  subtitle: 'Satu dashboard per role: Admin Utama, Admin, Atasan, Staf (PRD 6, UI_UX 5.2)',
  desktop: [
    D(p => dashboardAdmin(p), '01 · Dashboard, Admin Utama'),
    D(p => dashboardAdminRole(p), '42 · Dashboard, Admin'),
    D(p => dashboardAtasan(p), '02 · Dashboard, Atasan'),
    D(p => dashboardStaf(p), '03 · Dashboard, Staf')
  ],
  mobile: [
    M('48 · Mobile, Dashboard', p => mobileDashboard(p)),
    M('50 · Mobile, Dashboard Atasan', p => mobileDashboardAtasan(p)),
    M('51 · Mobile, Dashboard Staf', p => mobileDashboardStaf(p)),
    M('44 · Mobile, Drawer', p => mobileDrawer(p))
  ]
});

/* ---------------------------------------- 3. E-Surat · Surat Masuk (Alur A1-A4) */
band({
  title: 'E-Surat · Surat Masuk',
  subtitle: 'Alur A: terima, catat, lihat, disposisi (UI_UX 5.3)',
  desktop: [
    D(p => suratMasukDaftar(p), '04 · Surat Masuk, Daftar'),
    D(p => suratMasukTambah(p), '05 · Surat Masuk, Tambah'),
    D(p => suratMasukDetail(p), '06 · Surat Masuk, Detail'),
    D(p => filterSuratMasuk(p), '31 · Filter, Surat Masuk')
  ],
  mobile: [
    M('43 · Mobile, Surat Masuk Daftar', p => mobileSuratMasukDaftar(p)),
    M('45 · Mobile, Surat Masuk Tambah', p => mobileSuratMasukTambah(p)),
    M('46 · Mobile, Surat Masuk Detail', p => mobileSuratMasukDetail(p)),
    M('47 · Mobile, Panel Filter', p => mobileFilter(p))
  ]
});

/* -------------------------- 4. E-Surat · Surat Keluar (Alur B, keputusan 29/11) */
band({
  title: 'E-Surat · Surat Keluar',
  subtitle: 'Alur B: buat nomor, dokumen dibuat di luar aplikasi, lengkapi, batalkan (UI_UX 5.6)',
  desktop: [
    D(p => suratKeluarDaftar(p), '13 · Surat Keluar, Daftar'),
    D(p => suratKeluarBuatNomor(p), '14 · Surat Keluar, Buat Nomor'),
    D(p => suratKeluarNomorDialokasikan(p), '15 · Surat Keluar, Nomor Dialokasikan'),
    D(p => suratKeluarLengkapi(p), '16 · Surat Keluar, Lengkapi'),
    D(p => suratKeluarDetail(p), '17 · Surat Keluar, Detail'),
    D(p => suratKeluarBatalkan(p), '18 · Surat Keluar, Batalkan Nomor'),
    D(p => filterSuratKeluar(p), '32 · Filter, Surat Keluar')
  ],
  mobile: [
    M('52 · Mobile, Surat Keluar Daftar', p => mobileSuratKeluarDaftar(p)),
    M('53 · Mobile, Surat Keluar Buat Nomor', p => mobileSuratKeluarBuatNomor(p)),
    M('54 · Mobile, Surat Keluar Nomor Dialokasikan', p => mobileSuratKeluarNomor(p)),
    M('55 · Mobile, Surat Keluar Lengkapi', p => mobileSuratKeluarLengkapi(p)),
    M('56 · Mobile, Surat Keluar Detail', p => mobileSuratKeluarDetail(p)),
    M('70 · Mobile, Surat Keluar Batalkan Nomor', p => mobileSuratKeluarBatalkan(p)),
    M('79 · Mobile, Filter Surat Keluar', p => mobileFilterSuratKeluar(p))
  ]
});

/* ----------------------------- 5. E-Surat · Nota Dinas (spesifikasi 30/11/2026) */
band({
  title: 'E-Surat · Nota Dinas',
  subtitle: 'Nomor 100/URUT/ROMAWI/TAHUN, urut tahunan, counter terpisah (PRD 4A)',
  desktop: [
    D(p => notaDinasDaftar(p), '36 · Nota Dinas, Daftar'),
    D(p => notaDinasTambah(p), '37 · Nota Dinas, Tambah'),
    D(p => notaDinasDetail(p), '38 · Nota Dinas, Detail'),
    D(p => notaDinasBatalkan(p), '39 · Nota Dinas, Batalkan'),
    D(p => filterNotaDinas(p), '40 · Filter, Nota Dinas')
  ],
  mobile: [
    M('57 · Mobile, Nota Dinas Daftar', p => mobileNotaDinasDaftar(p)),
    M('58 · Mobile, Nota Dinas Tambah', p => mobileNotaDinasTambah(p)),
    M('59 · Mobile, Nota Dinas Detail', p => mobileNotaDinasDetail(p)),
    M('71 · Mobile, Nota Dinas Batalkan', p => mobileNotaDinasBatalkan(p)),
    M('81 · Mobile, Filter Nota Dinas', p => mobileFilterNotaDinas(p))
  ]
});

/* ------------------------------------------------- 6. Disposisi (Alur A5, A9, A10) */
band({
  title: 'E-Surat · Disposisi',
  subtitle: 'Beri disposisi, daftar, detail, tindak lanjut (UI_UX 5.4 dan 5.5)',
  desktop: [
    D(p => disposisiDaftar(p), '11 · Disposisi, Daftar'),
    D(p => disposisiBerikan(p), '10 · Disposisi, Berikan'),
    D(p => disposisiDetail(p), '12 · Disposisi, Detail'),
    D(p => filterDisposisi(p), '33 · Filter, Disposisi')
  ],
  mobile: [
    M('63 · Mobile, Disposisi Daftar', p => mobileDisposisiDaftar(p)),
    M('64 · Mobile, Disposisi Berikan', p => mobileDisposisiBerikan(p)),
    M('65 · Mobile, Disposisi Detail', p => mobileDisposisiDetail(p)),
    M('80 · Mobile, Filter Disposisi', p => mobileFilterDisposisi(p))
  ]
});

/* ----------------------------------------------- 7. Daftar Pegawai (Alur C) */
band({
  title: 'Daftar Pegawai',
  subtitle: 'Alur C: daftar, detail, tambah, filter (UI_UX 5.7)',
  desktop: [
    D(p => pegawaiDaftar(p), '07 · Daftar Pegawai'),
    D(p => pegawaiDetail(p), '08 · Detail Pegawai'),
    D(p => pegawaiTambah(p), '09 · Tambah Pegawai'),
    D(p => filterPegawai(p), '34 · Filter, Pegawai'),
    D(p => profilSaya(p), '84 · Profil Saya')
  ],
  mobile: [
    M('60 · Mobile, Daftar Pegawai', p => mobilePegawaiDaftar(p)),
    M('61 · Mobile, Detail Pegawai', p => mobilePegawaiDetail(p)),
    M('62 · Mobile, Tambah Pegawai', p => mobilePegawaiTambah(p)),
    M('82 · Mobile, Filter Pegawai', p => mobileFilterPegawai(p)),
    M('85 · Mobile, Profil Saya', p => mobileProfilSaya(p))
  ]
});

/* --------------------------------- 8. Pengguna & Hak Akses (Alur D, UI_UX 5.8) */
band({
  title: 'Pengguna & Hak Akses',
  subtitle: 'Alur D: daftar pengguna, atur role, konfirmasi (UI_UX 5.8)',
  desktop: [
    D(p => penggunaDaftar(p), '20 · Pengguna & Hak Akses, Daftar'),
    D(p => penggunaAturRole(p), '21 · Pengguna, Atur Role'),
    D(p => penggunaUbahRole(p), '23 · Pengguna, Konfirmasi Role'),
    D(p => filterPengguna(p), '35 · Filter, Pengguna')
  ],
  mobile: [
    M('66 · Mobile, Pengguna Daftar', p => mobilePenggunaDaftar(p)),
    M('67 · Mobile, Pengguna Atur Role', p => mobilePenggunaAturRole(p)),
    M('68 · Mobile, Pengguna Konfirmasi Role', p => mobilePenggunaUbahRole(p)),
    M('83 · Mobile, Filter Pengguna', p => mobileFilterPengguna(p))
  ]
});

/* ------------------------- 9. Keadaan antarmuka, lintas modul (UI_UX bagian 6) */
band({
  title: 'Keadaan Antarmuka',
  subtitle: 'Kosong, kosong karena filter, memuat, gagal, validasi, tidak berwenang, tidak ditemukan',
  desktop: [
    D(p => keadaanKosong(p), '24 · Keadaan Kosong'),
    D(p => keadaanKosongFilter(p), '25 · Keadaan Kosong, Filter Aktif'),
    D(p => keadaanMemuat(p), '26 · Keadaan Memuat'),
    D(p => keadaanGagal(p), '27 · Keadaan Gagal'),
    D(p => keadaanValidasi(p), '30 · Keadaan Validasi Gagal'),
    D(p => keadaanTidakBerwenang(p), '28 · Keadaan Tidak Berwenang'),
    D(p => keadaanTidakDitemukan(p), '29 · Keadaan Tidak Ditemukan')
  ],
  mobile: [
    M('72 · Mobile, Keadaan Kosong', p => mobileKeadaanKosong(p)),
    M('73 · Mobile, Keadaan Kosong Filter Aktif', p => mobileKeadaanKosongFilter(p)),
    M('74 · Mobile, Keadaan Memuat', p => mobileKeadaanMemuat(p)),
    M('75 · Mobile, Keadaan Gagal', p => mobileKeadaanGagal(p)),
    M('76 · Mobile, Keadaan Validasi Gagal', p => mobileKeadaanValidasi(p)),
    M('77 · Mobile, Keadaan Tidak Berwenang', p => mobileKeadaanTidakBerwenang(p)),
    M('78 · Mobile, Keadaan Tidak Ditemukan', p => mobileKeadaanTidakDitemukan(p))
  ]
});

/* ------------------------------------------ 10. Rujukan: token dan catatan */
const NOTE_TITLE = 'Catatan pembangunan, Tahap 1 sampai 10';
const NOTE_LINES = [
  'Dashboard per role: Admin Utama, Admin, Atasan, Staf (PRD bagian 6, UI_UX bagian 5.2).',
  'Surat Masuk: daftar, tambah, detail dengan pratinjau PDF (UI_UX 5.3, WORKFLOW A1-A4).',
  'Surat Keluar: daftar, buat nomor, nomor dialokasikan, lengkapi, detail, batalkan.',
  'Nota Dinas: daftar, tambah, detail, batalkan, filter. Nomor 100/URUT/ROMAWI/TAHUN.',
  'Nomor Nota Dinas urut tahunan (reset tiap tahun), counter terpisah dari Surat Keluar.',
  'Disposisi: berikan, daftar, detail (UI_UX 5.4 dan 5.5, WORKFLOW A5, A9, A10).',
  'Daftar Pegawai: daftar, detail, tambah (UI_UX 5.7, WORKFLOW Alur C).',
  'Pengguna & Hak Akses: daftar pengguna dan atur role (UI_UX 5.8, WORKFLOW D1-D2).',
  'Permission sebagai kotak centang per modul, bukan per nama role (PRD 3.6).',
  'Login: kartu 400px tanpa sidebar, galat umum (UI_UX 5.1, PRD FR-001).',
  'Konfirmasi keluar: modal sebelum sesi berakhir (FR-001, UI_UX 4.6).',
  'Keadaan UI: kosong, kosong karena filter, memuat, gagal, validasi, tidak berwenang, tidak ditemukan.',
  'Keadaan memakai tabel dan halaman yang sama dengan layar aslinya (UI_UX bagian 6).',
  'Panel filter terbuka: lima daftar, satu komponen filterPanel (UI_UX 4.6, 5.3-5.7).',
  'Dashboard Admin: isi sama dengan Admin Utama, peran dan menu menyesuaikan PRD 3.6.',
  'Nomor Surat Keluar dialokasikan lebih dulu, dokumen dibuat di luar aplikasi (keputusan 29 November 2026).',
  'Status Surat Keluar tiga: Dialokasikan, Tercatat, Dibatalkan. Tanpa approval atasan.',
  'Kolom "Status" pada UI_UX 5.3 tidak dipakai: PRD tidak menetapkan nilai status surat.',
  'Status Kepegawaian memakai nilai contoh; daftar pilihannya diatur konfigurasi, bukan kode.',
  'Hubungan akun pada form pegawai: Buat akun baru, Hubungkan, atau Tanpa akun (PRD 5.2.D).',
  'Nomor agenda diisi manual, aturan pembentukan belum ditetapkan (PRD 14 no.1).',
  'Periode nomor surat keluar mengikuti TANGGAL SURAT, bukan tanggal mengambil nomor.',
  'Disposisi: satu penerima per form, tenggat opsional (PRD 4.2.B.4, 14 no.6).',
  'Tanpa unggah laporan tindak lanjut: belum diputuskan (PRD 14 no.7).',
  'Status WhatsApp memakai dua badge UI_UX 4.4: Terkirim dan Gagal, plus Kirim Ulang.',
  'Data contoh bersifat fiktif: "Pegawai Contoh n", "Instansi Contoh" (UI_UX bagian 12.1).',
  'Lambang: berkas resmi assets/Logo_PALI.png, hanya di sidebar 32px (UI_UX 3.1).',
  'Aksen warna dari lambang: hijau tua #076533 (UI_UX 2.1). Emas lambang tidak dipakai di UI.',
  'Grafik tidak dibuat: tidak termasuk MVP (UI_UX bagian 5.2).',
  'Modul Mendatang tidak ditampilkan di sidebar (UI_UX bagian 3.1).',
  'Menu Pengguna & Hak Akses tidak tampil untuk Atasan dan Staf (UI_UX bagian 10).'
];

band({
  title: 'Rujukan',
  subtitle: 'Token desain dan catatan pembangunan. Bukan layar aplikasi.',
  desktop: [
    D(p => tokens(p), '00 · Token Desain', 720, TOKEN_H['00 · Token Desain']),
    D(p => note({ ...p, w: 720, title: NOTE_TITLE, lines: NOTE_LINES }),
      NOTE_TITLE, 720, TOKEN_H[NOTE_TITLE])
  ]
});

const out = script();
writeFileSync(new URL('./script.json', import.meta.url), JSON.stringify(out, null, 1));
/* Tinggi yang diasumsikan tata letak, untuk diperiksa verify.mjs terhadap hasil build. */
writeFileSync(new URL('./layout.json', import.meta.url), JSON.stringify(assumed, null, 1));
console.log(`steps: ${out.length}`);
console.log(`kanvas: ${out.length} langkah, ${Math.round(cursorY)}px tinggi`);
console.log('setelah build, jalankan: node verify.mjs');

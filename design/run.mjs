import { writeFileSync } from 'node:fs';
import {
  script, tokens, note,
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
  mobilePenggunaDaftar, mobilePenggunaAturRole, mobilePenggunaUbahRole
} from './build.mjs';

/* Tata letak kanvas, disusun per tahap supaya mudah ditelusuri.

   Tahap 1 dan 2 (kolom kiri): dashboard per role.
   Tahap 3 (kolom kiri, di bawahnya): Surat Masuk, tiga layar.
   Kolom kanan: lembar token, catatan pembangunan, dan rujukan.

   Semua posisi dihitung dari konstanta, bukan angka yang ditulis ulang. Ini penting:
   tata letak pernah rusak karena catatan bertinggi 'hug' meninggi tanpa posisinya
   diubah. Jarak antarbaris sengaja besar (GAP) agar aman bila sebuah layar sedikit
   bertambah tinggi. `node verify.mjs` memeriksa tabrakan setelah build. */
const COL_LEFT = 0;
const COL_RIGHT = 1520;
const SCREEN_W = 1440;
const SCREEN_H = 900;
const GAP = 280;

/* Layar ponsel tingginya mengikuti isi (bisa lebih dari 1000px), sedangkan baris kanvas
   dihitung dari SCREEN_H + GAP. Karena itu jarak antar-frame mobile dihitung ulang setelah
   build memakai tinggi sebenarnya: `mobileRow()` mencatat frame yang dibuat dan menaikkan
   y sebesar tinggi nyata frame sebelumnya. Tanpa ini, frame 1541px akan menabrak frame
   berikutnya di baris yang hanya diberi 1180px. */
/* Tinggi frame mobile baru diketahui setelah auto layout di FigCraft, bukan di sini.
   Karena itu dipakai jarak tetap yang lebih besar dari layar mobile tertinggi saat ini
   (1541px). Bila nanti ada layar yang melebihi MOBILE_PITCH, `node verify.mjs` akan
   melaporkan tabrakan, jadi jarak ini aman untuk dijaga. */
const MOBILE_PITCH = 1700;
/* mobileBottom diisi saat blok mobile dimulai, yaitu setelah semua baris desktop selesai,
   supaya layar mobile tidak menimpa layar desktop. */
let mobileBottom = 0;
const mobileRow = (build) => {
  const startY = mobileBottom;
  const result = build(startY);
  mobileBottom = startY + MOBILE_PITCH;
  return result;
};

const TOKEN_H = 1166;
const TOKEN_W = 720;
const NOTE_GAP = 40;

let y = 0;
const nextRow = () => {
  const row = y;
  y += SCREEN_H + GAP;
  return row;
};

/* --- Tahap 1 dan 2: dashboard per role (PRD 6, UI_UX 5.2) --- */
const yAdmin = nextRow();
const yAdminRole = nextRow();
const yAtasan = nextRow();
const yStaf = nextRow();

dashboardAdmin({ x: COL_LEFT, y: yAdmin });
dashboardAdminRole({ x: COL_LEFT, y: yAdminRole });
dashboardAtasan({ x: COL_LEFT, y: yAtasan });
dashboardStaf({ x: COL_LEFT, y: yStaf });

/* --- Tahap 3: Surat Masuk (UI_UX 5.3, WORKFLOW Alur A1-A4) --- */
const yMasukDaftar = nextRow();
const yMasukTambah = nextRow();
const yMasukDetail = nextRow();

suratMasukDaftar({ x: COL_LEFT, y: yMasukDaftar });
suratMasukTambah({ x: COL_LEFT, y: yMasukTambah });
suratMasukDetail({ x: COL_LEFT, y: yMasukDetail });

/* --- Tahap 4: Daftar Pegawai (UI_UX 5.7, WORKFLOW Alur C) ---
   Dibangun sebelum Pemberian Disposisi karena penerima disposisi dipilih dari modul ini. */
const yPegawaiDaftar = nextRow();
const yPegawaiDetail = nextRow();
const yPegawaiTambah = nextRow();

pegawaiDaftar({ x: COL_LEFT, y: yPegawaiDaftar });
pegawaiDetail({ x: COL_LEFT, y: yPegawaiDetail });
pegawaiTambah({ x: COL_LEFT, y: yPegawaiTambah });

/* --- Tahap 5: Disposisi (UI_UX 5.4 dan 5.5, WORKFLOW Alur A5, A9, A10) --- */
const yDisposisiBerikan = nextRow();
const yDisposisiDaftar = nextRow();
const yDisposisiDetail = nextRow();

disposisiBerikan({ x: COL_LEFT, y: yDisposisiBerikan });
disposisiDaftar({ x: COL_LEFT, y: yDisposisiDaftar });
disposisiDetail({ x: COL_LEFT, y: yDisposisiDetail });

/* --- Tahap 6: Surat Keluar (UI_UX 5.6, WORKFLOW Alur B, keputusan 29 November 2026) ---
   Alur: buat nomor lebih dulu, dokumen dibuat di luar aplikasi, lalu pencatatan dilengkapi. */
const yKeluarDaftar = nextRow();
const yKeluarBuatNomor = nextRow();
const yKeluarDialokasi = nextRow();
const yKeluarLengkapi = nextRow();
const yKeluarDetail = nextRow();
const yKeluarBatalkan = nextRow();

suratKeluarDaftar({ x: COL_LEFT, y: yKeluarDaftar });
suratKeluarBuatNomor({ x: COL_LEFT, y: yKeluarBuatNomor });
suratKeluarNomorDialokasikan({ x: COL_LEFT, y: yKeluarDialokasi });
suratKeluarLengkapi({ x: COL_LEFT, y: yKeluarLengkapi });
suratKeluarDetail({ x: COL_LEFT, y: yKeluarDetail });
suratKeluarBatalkan({ x: COL_LEFT, y: yKeluarBatalkan });

/* --- Tahap 7: Login dan Pengguna & Hak Akses (UI_UX 5.1 dan 5.8, WORKFLOW Alur D) --- */
const yLogin = nextRow();
const yPenggunaDaftar = nextRow();
const yPenggunaAturRole = nextRow();

const yLoginGalat = nextRow();
const yPenggunaUbahRole = nextRow();

login({ x: COL_LEFT, y: yLogin });
loginGalat({ x: COL_LEFT, y: yLoginGalat });
penggunaDaftar({ x: COL_LEFT, y: yPenggunaDaftar });
penggunaAturRole({ x: COL_LEFT, y: yPenggunaAturRole });
penggunaUbahRole({ x: COL_LEFT, y: yPenggunaUbahRole });

/* --- Tahap 8: Keadaan UI (UI_UX bagian 6) ---
   Ditaruh setelah layar 04 karena memakai tabel dan halaman yang sama. */
const yKosong = nextRow();
const yKosongFilter = nextRow();
const yMemuat = nextRow();
const yGagal = nextRow();
const yValidasi = nextRow();
const yTidakBerwenang = nextRow();
const yTidakDitemukan = nextRow();

keadaanKosong({ x: COL_LEFT, y: yKosong });
keadaanKosongFilter({ x: COL_LEFT, y: yKosongFilter });
keadaanMemuat({ x: COL_LEFT, y: yMemuat });
keadaanGagal({ x: COL_LEFT, y: yGagal });
keadaanValidasi({ x: COL_LEFT, y: yValidasi });
keadaanTidakBerwenang({ x: COL_LEFT, y: yTidakBerwenang });
keadaanTidakDitemukan({ x: COL_LEFT, y: yTidakDitemukan });

/* --- Tahap 9: Panel Filter terbuka (UI_UX 5.3, 5.5, 5.6, 5.7) ---
   Satu frame per daftar, memakai layar daftar yang sama dengan panel terbuka. */
const yFilterMasuk = nextRow();
const yFilterKeluar = nextRow();
const yFilterDisposisi = nextRow();
const yFilterPegawai = nextRow();
const yFilterPengguna = nextRow();

filterSuratMasuk({ x: COL_LEFT, y: yFilterMasuk });
filterSuratKeluar({ x: COL_LEFT, y: yFilterKeluar });
filterDisposisi({ x: COL_LEFT, y: yFilterDisposisi });
filterPegawai({ x: COL_LEFT, y: yFilterPegawai });
filterPengguna({ x: COL_LEFT, y: yFilterPengguna });

/* --- Tahap 10: Nota Dinas (spesifikasi 30 November 2026) ---
   Pola sama dengan Surat Keluar, tetapi nomor memakai bulan Romawi dan urut tahunan. */
const yNotaDaftar = nextRow();
const yNotaTambah = nextRow();
const yNotaDetail = nextRow();
const yNotaBatalkan = nextRow();
const yNotaFilter = nextRow();

notaDinasDaftar({ x: COL_LEFT, y: yNotaDaftar });
notaDinasTambah({ x: COL_LEFT, y: yNotaTambah });
notaDinasDetail({ x: COL_LEFT, y: yNotaDetail });
notaDinasBatalkan({ x: COL_LEFT, y: yNotaBatalkan });
filterNotaDinas({ x: COL_LEFT, y: yNotaFilter });

/* --- Tahap 11: Konfirmasi keluar (FR-001) --- */
const yKonfirmasiKeluar = nextRow();
konfirmasiKeluar({ x: COL_LEFT, y: yKonfirmasiKeluar });

/* --- Tahap 13: Versi mobile (UI_UX bagian 9) ---
   Tinggi layar ponsel mengikuti isi, jadi posisi dihitung dari tinggi NYATA hasil build,
   bukan dari SCREEN_H. `mobileRow()` membuat frame lalu memakai tinggi sebenarnya untuk
   menaikkan baris berikutnya. Layar mobile disusun berurutan tanpa label posisi tetap,
   karena posisinya bergantung pada tinggi tiap layar. */
/* Semua baris desktop sudah selesai; mulai mobile di bawahnya. */
mobileBottom = y;

mobileRow((y) => mobileSuratMasukDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobileDrawer({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratMasukTambah({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratMasukDetail({ x: COL_LEFT, y }));
mobileRow((y) => mobileFilter({ x: COL_LEFT, y }));
mobileRow((y) => mobileDashboard({ x: COL_LEFT, y }));
mobileRow((y) => mobileLogin({ x: COL_LEFT, y }));
mobileRow((y) => mobileLogin({ x: COL_LEFT, y: y, galat: true }));
mobileRow((y) => mobileDashboardAtasan({ x: COL_LEFT, y }));
mobileRow((y) => mobileDashboardStaf({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratKeluarDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratKeluarBuatNomor({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratKeluarNomor({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratKeluarLengkapi({ x: COL_LEFT, y }));
mobileRow((y) => mobileSuratKeluarDetail({ x: COL_LEFT, y }));
mobileRow((y) => mobileNotaDinasDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobileNotaDinasTambah({ x: COL_LEFT, y }));
mobileRow((y) => mobileNotaDinasDetail({ x: COL_LEFT, y }));
mobileRow((y) => mobilePegawaiDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobilePegawaiDetail({ x: COL_LEFT, y }));
mobileRow((y) => mobilePegawaiTambah({ x: COL_LEFT, y }));
mobileRow((y) => mobileDisposisiDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobileDisposisiBerikan({ x: COL_LEFT, y }));
mobileRow((y) => mobileDisposisiDetail({ x: COL_LEFT, y }));
mobileRow((y) => mobilePenggunaDaftar({ x: COL_LEFT, y }));
mobileRow((y) => mobilePenggunaAturRole({ x: COL_LEFT, y }));
mobileRow((y) => mobilePenggunaUbahRole({ x: COL_LEFT, y }));

/* --- Kolom kanan: rujukan --- */
tokens({ x: COL_RIGHT, y: 0 });

const noteY = TOKEN_H + NOTE_GAP;
note({
  x: COL_RIGHT, y: noteY, w: TOKEN_W,
  title: 'Catatan pembangunan, Tahap 1 sampai 10',
  lines: [
    'Dashboard per role: Admin Utama, Atasan, Staf (PRD bagian 6, UI_UX bagian 5.2).',
    'Surat Masuk: daftar, tambah, detail dengan pratinjau PDF (UI_UX 5.3, WORKFLOW A1-A4).',
    'Daftar Pegawai: daftar, detail, tambah (UI_UX 5.7, WORKFLOW Alur C).',
    'Disposisi: berikan, daftar, detail (UI_UX 5.4 dan 5.5, WORKFLOW A5, A9, A10).',
    'Surat Keluar: daftar, buat nomor, nomor dialokasikan, lengkapi, detail, batalkan.',
    'Login: kartu 400px tanpa sidebar, galat umum (UI_UX 5.1, PRD FR-001).',
    'Pengguna & Hak Akses: daftar pengguna dan atur role (UI_UX 5.8, WORKFLOW D1-D2).',
    'Permission sebagai kotak centang per modul, bukan per nama role (PRD 3.6).',
    'Keadaan UI: kosong, kosong karena filter, memuat, gagal, validasi, tidak berwenang, tidak ditemukan.',
    'Keadaan memakai tabel dan halaman yang sama dengan layar aslinya (UI_UX bagian 6).',
    'Panel filter terbuka: lima daftar, satu komponen filterPanel (UI_UX 4.6, 5.3-5.7).',
    'Nota Dinas: daftar, tambah, detail, batalkan, filter. Nomor 100/URUT/ROMAWI/TAHUN.',
    'Nomor Nota Dinas urut tahunan (reset tiap tahun), counter terpisah dari Surat Keluar.',
    'Konfirmasi keluar: modal sebelum sesi berakhir (FR-001, UI_UX 4.6).',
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
  ]
});

const out = script();
writeFileSync(new URL('./script.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(`steps: ${out.length}`);
console.log(`layar: ${SCREEN_W}x${SCREEN_H}, ${(y / (SCREEN_H + GAP)).toFixed(0)} baris terpakai`);
console.log('setelah build, jalankan: node verify.mjs');

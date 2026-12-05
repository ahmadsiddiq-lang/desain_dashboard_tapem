/* Sumber kebenaran desain.
   Acuan wajib sebelum mengubah berkas ini:
     ../PRD.md        aturan bisnis dan kebutuhan
     ../WORKFLOW.md   alur kerja per pengguna, penanda bagian yang belum diputuskan
     ../UI_UX.md      token, komponen, aturan tampilan
   Bagian bertanda [TERBUKA] di WORKFLOW.md jangan digambar sebelum diputuskan. */

import { ICONS, assertIconPaths } from './icons.mjs';

assertIconPaths();

const C = [];
let n = 0;
const ref = () => `s${++n}`;

/* ------------------------------------------------------------------ tokens */
export const T = {
  primary: '#076533',
  primaryHover: '#054B26',
  primarySoft: '#E1EDE7',
  bg: '#F4F5F7',
  surface: '#FFFFFF',
  surfaceAlt: '#F9FAFB',
  border: '#D1D5DB',
  borderStrong: '#9CA3AF',
  text: '#1F2937',
  muted: '#6B7280',
  mutedOnBg: '#5C6775',
  navMuted: '#D3E4DA',
  navGroup: '#C8DCD0',
  inverse: '#FFFFFF',
  warnFg: '#92400E', warnBg: '#FEF3C7', warnBorder: '#F59E0B',
  infoFg: '#1E40AF', infoBg: '#DBEAFE', infoBorder: '#3B82F6',
  okFg: '#166534', okBg: '#DCFCE7', okBorder: '#22C55E',
  neutralFg: '#374151', neutralBg: '#F3F4F6', neutralBorder: '#9CA3AF',
  danFg: '#991B1B', danBg: '#FEE2E2', danBorder: '#EF4444'
};

const STYLE = {
  h1: { fontSize: 22, fontStyle: 'Semibold', lineHeight: 30 },
  h2: { fontSize: 18, fontStyle: 'Semibold', lineHeight: 26 },
  h3: { fontSize: 15, fontStyle: 'Semibold', lineHeight: 22 },
  body: { fontSize: 14, fontStyle: 'Regular', lineHeight: 22 },
  bodySm: { fontSize: 13, fontStyle: 'Regular', lineHeight: 20 },
  strong: { fontSize: 14, fontStyle: 'Semibold', lineHeight: 22 },
  label: { fontSize: 13, fontStyle: 'Semibold', lineHeight: 18 },
  helper: { fontSize: 12, fontStyle: 'Regular', lineHeight: 16 },
  helperStrong: { fontSize: 12, fontStyle: 'Semibold', lineHeight: 16 },
  th: { fontSize: 12, fontStyle: 'Semibold', lineHeight: 16, letterSpacing: 0.48, textCase: 'upper' },
  numLg: { fontSize: 24, fontStyle: 'Semibold', lineHeight: 30 }
};

const num = (extra = {}) => ({ features: { tnum: true }, ...extra });

/* Ukuran ikon chevron di dalam dropdown. Ditetapkan pemilik produk 30 November 2026:
   5x5 dengan stroke 1.5, mengikuti penyesuaian langsung pada field Jenis Kelamin di
   layar 09. Terpisah dari ikon 16px lain karena panah yang ramping lebih seimbang
   dengan teks 14px pada field setinggi 36px. Dipakai selectField() dan inlineSelect()
   supaya seluruh dropdown di aplikasi seragam. */
const SELECT_CHEVRON = 5;
const SELECT_CHEVRON_WEIGHT = 1.5;

/* Satu-satunya bayangan yang dipakai: --shadow-modal (UI_UX 2.4), hanya untuk elemen
   melayang seperti panel filter. Kartu dan tabel tetap dibedakan oleh garis tepi. */
const SHADOW_MODAL = true;

/* ------------------------------------------------------- penomoran Nota Dinas */
/* Spesifikasi 30 November 2026: KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN,
   contoh 100/2/XI/2026. Nomor urut berlanjut selama satu tahun dan di-reset pada
   tahun baru, berbeda dari Surat Keluar yang direset setiap bulan.
   Ini SIMULASI data contoh untuk desain, bukan sistem penomoran produksi: tidak ada
   transaksi, penguncian baris, atau unique constraint di sini. */
export const ROMAN_MONTHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/* Bangun nomor Nota Dinas dari kode, nomor urut, bulan (1-12), dan tahun. */
export function formatNotaNumber({ kode = '100', urut, bulan, tahun }) {
  if (!Number.isInteger(urut) || urut < 1) throw new Error(`nomor urut tidak sah: ${urut}`);
  const romawi = ROMAN_MONTHS[bulan - 1];
  if (!romawi) throw new Error(`bulan tidak sah: ${bulan}`);
  return `${kode}/${urut}/${romawi}/${tahun}`;
}

/* Counter simulasi: satu counter per tahun, terpisah dari counter Surat Keluar.
   Diberi nomor urut terakhir yang terpakai, fungsi ini mengembalikan nomor berikutnya
   beserta counter baru, tanpa memutasi apa pun. */
export function nextNotaNumber({ counter = {}, kode = '100', bulan, tahun }) {
  const key = String(tahun);
  const urut = (counter[key] || 0) + 1;
  return {
    nomor: formatNotaNumber({ kode, urut, bulan, tahun }),
    counter: { ...counter, [key]: urut }
  };
}

/* ------------------------------------------------------------- primitives */
function frame(parent, opts = {}) {
  const { w = 100, h = 100, fill, stroke, radius, layout, gap, pad, crossAlign,
    mainAlign, name, x, y, clip, fillV, fillH, grow, strokeWeight = 1, shadow, ...rest } = opts;
  const props = { ...rest };
  props.fill = fill || 'none';
  if (stroke) { props.stroke = stroke; props.strokeWeight = strokeWeight; props.strokeAlign = 'inside'; }
  /* Bayangan hanya untuk elemen melayang (UI_UX 2.4). Nilainya token --shadow-modal.
     FigCraft menamai kekaburan bayangan 'radius', bukan 'blur'. */
  if (shadow) {
    props.effects = [{
      type: 'dropShadow', color: '#00000026', offset: [0, 4], radius: 16, spread: 0, visible: true
    }];
  }
  if (radius !== undefined) props.cornerRadius = radius;
  if (layout) props.layout = layout;
  if (gap !== undefined) props.gap = gap;
  if (pad !== undefined) props.padding = pad;
  if (crossAlign) props.crossAlign = crossAlign;
  if (mainAlign) props.mainAlign = mainAlign;
  if (clip) props.clip = true;
  const as = ref();
  const params = { type: 'frame', props };
  if (parent) params.parent = parent;
  if (w === 'fill') { props.sizingH = 'fill'; params.width = 1; } else params.width = w;
  if (h === 'fill') { props.sizingV = 'fill'; params.height = 1; } else params.height = h;
  if (name) params.name = name;
  if (x !== undefined) params.x = x;
  if (y !== undefined) params.y = y;
  C.push({ command: 'node.create', as, params });
  return { $ref: as };
}

function rect(parent, { w = 100, h = 100, fill, stroke, radius, name, x, y, fillH, ...rest }) {
  const props = { ...rest };
  if (fill) props.fill = fill;
  if (stroke) { props.stroke = stroke; props.strokeWeight = 1; props.strokeAlign = 'inside'; }
  if (radius !== undefined) props.cornerRadius = radius;
  const as = ref();
  const params = { type: 'rectangle', props };
  if (parent) params.parent = parent;
  if (w === 'fill') { props.sizingH = 'fill'; params.width = 1; } else params.width = w;
  params.height = h;
  if (name) params.name = name;
  if (x !== undefined) params.x = x;
  if (y !== undefined) params.y = y;
  C.push({ command: 'node.create', as, params });
  return { $ref: as };
}

function txt(parent, content, style, color, extra = {}) {
  const { width, ...propsExtra } = extra;
  const as = ref();
  const params = {
    type: 'text', text: content,
    props: { fontFamily: 'Source Sans 3', ...(STYLE[style] || style), fill: color, ...propsExtra }
  };
  if (parent) params.parent = parent;
  if (width) params.width = width;
  C.push({ command: 'node.create', as, params });
  return { $ref: as };
}

function icon(parent, name, size, color, weight = 1.75) {
  const as = ref();
  const params = {
    type: 'vector', width: size, height: size, path: ICONS[name],
    props: { fill: 'none', stroke: color, strokeWeight: weight, strokeJoin: 'round', strokeCap: 'round' }
  };
  if (parent) params.parent = parent;
  C.push({ command: 'node.create', as, params });
  return { $ref: as };
}

/* Logo instansi resmi (UI_UX 3.1). Rasio berkas 720x901, jadi tinggi = lebar / 0.799. */
export const LOGO_PATH = new URL('../assets/Logo_PALI.png', import.meta.url).pathname;
const LOGO_RATIO = 901 / 720;

function logo(parent, width) {
  C.push({
    command: 'image.place',
    params: { path: LOGO_PATH, parent, x: 0, y: 0, width, height: Math.round(width * LOGO_RATIO) }
  });
}

const setP = (ids, props) => C.push({ command: 'node.set', params: { ids, props } });

/* --------------------------------------------------------------- fragments */
function hline(parent, color = T.border) {
  return frame(parent, { w: 'fill', h: 1, fill: color, name: 'divider' });
}

function badge(parent, label, tone) {
  const map = {
    warn: [T.warnBg, T.warnFg, T.warnBorder],
    info: [T.infoBg, T.infoFg, T.infoBorder],
    ok: [T.okBg, T.okFg, T.okBorder],
    neutral: [T.neutralBg, T.neutralFg, T.neutralBorder],
    dan: [T.danBg, T.danFg, T.danBorder]
  }[tone];
  const b = frame(parent, {
    w: 1, h: 20, layout: 'horizontal', pad: [2, 8, 2, 8], crossAlign: 'center',
    fill: map[0], stroke: map[2], radius: 4, name: `badge/${label}`
  });
  setP([b], { sizingH: 'hug' });
  txt(b, label, 'helperStrong', map[1]);
  return b;
}

function button(parent, label, { variant = 'primary', iconName, width } = {}) {
  const styles = {
    primary: { fill: T.primary, stroke: undefined, color: T.inverse },
    secondary: { fill: T.surface, stroke: T.border, color: T.text },
    danger: { fill: T.danFg, stroke: undefined, color: T.inverse },
    text: { fill: undefined, stroke: undefined, color: T.primary }
  }[variant];
  const b = frame(parent, {
    w: width || 1, h: 36, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16],
    crossAlign: 'center', fill: styles.fill, stroke: styles.stroke, radius: 4,
    name: `button/${label}`
  });
  if (!width) setP([b], { sizingH: 'hug' });
  if (iconName) icon(b, iconName, 16, styles.color);
  txt(b, label, 'strong', styles.color);
  return b;
}

function statCard(parent, label, value) {
  const card = frame(parent, {
    w: 'fill', h: 84, layout: 'vertical', gap: 4, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: `stat/${label}`
  });
  txt(card, label, 'helperStrong', T.muted);
  txt(card, value, 'numLg', T.text, num());
  return card;
}

/* Baris kartu ringkasan: lebar mengisi, 4 kolom. Kartu ke-5 dan seterusnya
   membungkus ke baris berikutnya tanpa mengubah lebar kartu. gridRows wajib
   dihitung, karena nilai bawaan grid menyisakan baris kosong. */
function statRow(parent, items, { columns = 4 } = {}) {
  const row = frame(parent, {
    w: 'fill', h: 'hug', layout: 'grid', gap: 16, crossGap: 16,
    gridColumns: columns, gridRows: Math.ceil(items.length / columns),
    columnTracks: Array(columns).fill('1fr'), name: 'Ringkasan'
  });
  setP([row], { sizingV: 'hug' });
  items.forEach(([label, value]) => statCard(row, label, value));
  return row;
}

/* ---------------------------------------------------------------- sidebar */
/* Struktur menu mengikuti PRD 2.2 lewat UI_UX 3.1. Modul baru ditambahkan
   sebagai satu entri di sini, bukan sebagai pemanggilan item() baru. */
const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { group: 'E-Surat', items: [
    { key: 'masuk', label: 'Surat Masuk', icon: 'inbox' },
    { key: 'keluar', label: 'Surat Keluar', icon: 'send' },
    /* Nota Dinas memakai pola Surat Keluar (spesifikasi 30 November 2026), tetapi
       counter nomornya terpisah dan urut tahunan dengan bulan Romawi. */
    { key: 'nota', label: 'Nota Dinas', icon: 'sticky-note' },
    { key: 'disposisi', label: 'Disposisi', icon: 'forward' }
  ] },
  { key: 'pegawai', label: 'Daftar Pegawai', icon: 'users' },
  { key: 'pengguna', label: 'Pengguna & Hak Akses', icon: 'shield-check', onlyFor: 'pengguna' }
];

/* Abstract Wave Lines di dasar sidebar.
   Keputusan pemilik produk (25 November 2026): ornamen dekoratif DIIZINKAN di sini, dan
   UI_UX 1.2 akan disesuaikan menyusul. Aturan tetap yang saya pegang agar hasilnya rapi:
   satu keluarga warna (putih transparan di atas --color-primary), tanpa animasi, tanpa
   ilustrasi figuratif, dan tidak menutupi item menu.
   Set `SIDEBAR_WAVE = false` untuk mengembalikan sidebar ke keadaan bersih. */
const SIDEBAR_WAVE = true;

/* Ukuran area ornamen. Lebar mengikuti isi sidebar (240 dikurangi padding 12 kiri dan
   kanan). */
const WAVE_W = 216;
const WAVE_H = 220;
const WAVE_FADE_H = 72;

const waveFixed = (v) => Number(v.toFixed(2));
const whiteAt = (alpha) =>
  `#FFFFFF${Math.round(Math.min(1, Math.max(0, alpha)) * 255).toString(16).padStart(2, '0')}`;

/* Bentuk gelombang. Semua garis memakai faktor kerapatan yang SAMA pada tiap x
   (`bunch` tidak bergantung pada i), sehingga garis mengumpul dan meregang bersama
   tanpa pernah saling menyilang. */
const WAVE = {
  top: 60, spacing: 14, bunch: 0.3, bunchPeriod: 340,
  amp: 10, wavePeriod: 300, phase: 0.8, tilt: 0.02
};

function waveY(i, x) {
  const bunch = 1 + WAVE.bunch * Math.sin((2 * Math.PI * x) / WAVE.bunchPeriod + WAVE.phase);
  const rise = WAVE.amp * Math.sin((2 * Math.PI * x) / WAVE.wavePeriod + WAVE.phase);
  return WAVE.top + i * WAVE.spacing * bunch + rise + WAVE.tilt * x;
}

/* Sampling 3px cukup halus pada skala ini dan jauh lebih pendek daripada kurva Bezier.
   Path sengaja berhenti tepat di x 0 dan x WAVE_W, bukan melewati tepi: gradient
   mendatar dinormalkan ke kotak bentuknya, jadi ujung path harus berimpit dengan titik
   nol gradient. Kalau path melewati tepi, gradient mencapai nol di luar area dan tepinya
   terpotong lurus sehingga terbaca sebagai kotak. */
const waveXs = [];
for (let x = 0; x <= WAVE_W; x += 3) waveXs.push(x);

function wavePath(i) {
  return waveXs.map((x, k) => `${k ? 'L' : 'M'}${waveFixed(x)} ${waveFixed(waveY(i, x))}`).join(' ');
}

/* Pita tertutup antara garis i dan garis j: sisi atas i dari kiri ke kanan, sisi bawah
   j dari kanan ke kiri. Tepinya mengikuti gelombang, jadi tidak ada garis lurus. */
function waveRibbon(i, j) {
  const top = waveXs.map((x, k) => `${k ? 'L' : 'M'}${waveFixed(x)} ${waveFixed(waveY(i, x))}`).join(' ');
  const bottom = [...waveXs].reverse().map((x) => `L${waveFixed(x)} ${waveFixed(waveY(j, x))}`).join(' ');
  return `${top} ${bottom} Z`;
}

/* Gradient mendatar yang hilang di tepi kiri dan kanan. Ini yang membuat ornamen
   menyatu ke sidebar, bukan berhenti dengan ujung terpotong. */
const waveFade = (alpha) => ({
  type: 'linearGradient',
  stops: [whiteAt(0), whiteAt(alpha), whiteAt(0)],
  from: [0, 0], to: [1, 0]
});

function sidebarWave(nav) {
  if (!SIDEBAR_WAVE) return null;

  /* Tanpa auto layout: anak-anaknya vector yang diletakkan dari koordinat path, jadi
     tidak boleh ikut mengalir dan mengubah posisinya. */
  const area = frame(nav, { w: 'fill', h: WAVE_H, clip: true, name: 'Abstract Wave Lines' });

  const layer = (name, type, params) => C.push({
    command: 'node.create',
    as: ref(),
    params: { type, parent: area, ...params, name }
  });

  /* Tiga bagian, dari belakang ke depan:

     1. Pita: bidang di antara dua garis berurutan, diisi gradient mendatar. Ini yang
        memberi bentuk dan kedalaman, bukan hanya goresan.
     2. Kontur: garis-garis tipis di atas pita, makin tebal dan terang ke tengah.
     3. Garis aksen: dua garis yang sengaja lebih terang, memberi titik fokus.

     Satu keluarga warna saja: putih dengan alpha berbeda. Tidak ada warna kedua,
     tidak ada blur, tidak ada bayangan, tidak ada animasi. */

  for (let i = 6; i >= 0; i--) {
    layer(`pita-${i}`, 'vector', {
      path: waveRibbon(i * 0.8, i * 0.8 + 1.4),
      props: { fills: [waveFade(0.055)], stroke: 'none' }
    });
  }

  const lines = 18;
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    layer(`kontur-${i}`, 'vector', {
      path: wavePath(i * 0.8 - 1),
      props: {
        fill: 'none',
        strokes: [waveFade(0.08 + 0.15 * Math.sin(Math.PI * t))],
        strokeWeight: waveFixed(0.9 + 0.45 * Math.sin(Math.PI * t)),
        strokeJoin: 'round',
        strokeCap: 'round'
      }
    });
  }

  for (const [i, alpha, weight] of [[4.4, 0.30, 1.4], [9.6, 0.26, 1.3]]) {
    layer(`aksen-${i}`, 'vector', {
      path: wavePath(i),
      props: {
        fill: 'none',
        strokes: [waveFade(alpha)],
        strokeWeight: weight,
        strokeJoin: 'round',
        strokeCap: 'round'
      }
    });
  }

  /* Garis yang melewati dasar area terpotong lurus oleh clip. Lapisan ini menutup
     potongan itu dengan gradient warna sidebar yang sama, dari transparan di atas ke
     pekat di bawah, sehingga garis memudar sebelum tepi. Warna kedua tidak dipakai:
     gradient ini hanya alpha dari --color-primary. */
  C.push({
    command: 'node.create',
    as: ref(),
    params: {
      type: 'rectangle',
      parent: area,
      name: 'fade-bawah',
      x: 0,
      y: WAVE_H - WAVE_FADE_H,
      width: WAVE_W,
      height: WAVE_FADE_H,
      props: {
        fills: [{ type: 'linearGradient', stops: [`${T.primary}00`, T.primary], from: [0, 0], to: [0, 1] }],
        stroke: 'none'
      }
    }
  });

  return area;
}

/* Sidebar. Di ponsel ia menjadi drawer (UI_UX 9), jadi dua hal bisa berbeda:
   tombol tutup di kepala drawer, dan blok pengguna + Keluar di dasarnya. Di desktop
   keduanya tidak dipakai karena nama pengguna sudah ada di bilah atas. */
function sidebar(screen, active, { pengguna = true, drawer = false, user = DEFAULT_USER } = {}) {
  const sb = frame(screen, {
    w: 240, h: 'fill', fill: T.primary, layout: 'vertical', pad: [20, 12, 20, 12],
    name: 'Sidebar'
  });

  /* Kepala sidebar. Sidebar sendiri sudah berpadding 12px kiri-kanan, jadi baris di sini
     tidak menambah padding lagi. Di drawer, tombol tutup mendapat barisnya sendiri:
     logo 32 + jarak 12 + tombol 40 meninggalkan 108px untuk teks merek, sedangkan
     "Dashboard TAPEM" pada 18px butuh 141px. */
  /* Padding 12px dipertahankan seperti versi sebelumnya: tanpa itu teks merek bergeser
     24px di seluruh layar desktop. Di drawer ruangnya tetap cukup karena tombol tutup
     sudah mendapat barisnya sendiri. */
  const brand = frame(sb, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [0, 12, 0, 12], name: 'Brand' });
  setP([brand], { sizingV: 'hug' });

  const brandRow = frame(brand, { w: 'fill', h: 40, layout: 'horizontal', gap: 12, crossAlign: 'center', name: 'Brand Row' });
  logo(brandRow, 32);
  const brandText = frame(brandRow, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0, name: 'Brand Text' });
  setP([brandText], { sizingV: 'hug' });
  txt(brandText, 'Dashboard TAPEM', { fontSize: 18, fontStyle: 'Semibold', lineHeight: 24 }, T.inverse);
  /* Di drawer ruang teks 148px, sedangkan baris ini butuh 158px pada 12px. Ukurannya
     diturunkan sedikit hanya di drawer, dan dibiarkan membungkus dua baris. */
  /* Di drawer ruang teks tinggal 148px, sedangkan baris ini butuh 158px pada 12px.
     Lebarnya dipaksa mengikuti ruang (sizingH fill) supaya membungkus dua baris,
     bukan terpotong. Desktop tidak terpengaruh. */
  txt(brandText, 'Pemerintah Kabupaten PALI', 'helper', T.navGroup,
    drawer ? { sizingH: 'fill', maxLines: 2, textAutoResize: 'height' } : {});

  if (drawer) {
    const closeRow = frame(brand, { w: 'fill', h: 40, layout: 'horizontal', mainAlign: 'max', crossAlign: 'center', name: 'Close Row' });
    const close = frame(closeRow, {
      w: 40, h: 40, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
      radius: 4, name: 'button/Tutup'
    });
    icon(close, 'x', 20, T.navMuted);
    txt(closeRow, 'Tutup menu', 'helper', T.navGroup);
  }

  const nav = frame(sb, { w: 'fill', h: 1, layout: 'vertical', gap: 2, name: 'Menu' });
  setP([nav], { sizingV: 'fill', paddingTop: 24 });

  const item = (label, iconName, isActive, indent = false) => {
    const it = frame(nav, {
      w: 'fill', h: 40, layout: 'horizontal', gap: 10,
      pad: indent ? [0, 12, 0, 28] : [0, 12, 0, 12],
      crossAlign: 'center', fill: isActive ? '#FFFFFF1A' : undefined,
      name: `nav/${label}`
    });
    if (isActive) {
      rect(it, { w: 3, h: 40, fill: T.inverse, x: -12, y: 0, absolute: true, name: 'active-bar' });
    }
    icon(it, iconName, 18, isActive ? T.inverse : T.navMuted);
    txt(it, label, isActive ? 'strong' : 'body', isActive ? T.inverse : T.navMuted);
    return it;
  };

  const groupLabel = (label, top = 16) => {
    const g = frame(nav, { w: 'fill', h: 34, layout: 'vertical', mainAlign: 'max', pad: [0, 12, 0, 12], name: `group/${label}` });
    setP([g], { paddingTop: top });
    txt(g, label, 'th', T.navGroup);
    return g;
  };

  const visible = (entry) => entry.onlyFor !== 'pengguna' || pengguna;

  NAV.filter(visible).forEach(entry => {
    if (entry.group) {
      groupLabel(entry.group);
      entry.items.filter(visible).forEach(it => item(it.label, it.icon, active === it.key, true));
    } else {
      item(entry.label, entry.icon, active === entry.key);
    }
  });

  /* Spacer mengisi sisa tinggi agar gelombang duduk di dasar sidebar, bukan
     menempel di bawah item menu terakhir. */
  frame(nav, { w: 'fill', h: 'fill', name: 'spacer-bawah' });

  /* Di drawer, dasar sidebar dipakai untuk pengguna dan tombol Keluar, karena di
     360px bilah atas tidak muat untuk keduanya. Ornamen gelombang tidak dipakai di
     sini supaya tidak bersaing dengan tombol penting. */
  if (drawer) {
    const foot = frame(sb, {
      w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: [16, 12, 0, 12], name: 'Drawer Foot'
    });
    setP([foot], { sizingV: 'hug' });
    setP([foot], { stroke: T.inverse, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    const u = frame(foot, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0 });
    setP([u], { sizingV: 'hug' });
    txt(u, user.name, 'strong', T.inverse);
    txt(u, user.role, 'helper', T.navGroup);
    button(foot, 'Keluar', { variant: 'secondary', iconName: 'log-out', width: 'fill' });
    return sb;
  }

  sidebarWave(nav);

  return sb;
}

/* ----------------------------------------------------------------- topbar */
function topbar(main, crumbText, user = DEFAULT_USER, { ditekan = false } = {}) {
  const tb = frame(main, {
    w: 'fill', h: 56, layout: 'horizontal', pad: [0, 24, 0, 24],
    crossAlign: 'center', gap: 12, fill: T.surface, name: 'Topbar'
  });
  setP([tb], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  txt(tb, crumbText, 'body', T.muted);
  frame(tb, { w: 'fill', h: 1, name: 'spacer' });

  const u = frame(tb, { w: 1, h: 34, layout: 'vertical', crossAlign: 'max', name: 'User' });
  setP([u], { sizingH: 'hug' });
  txt(u, user.name, 'label', T.text);
  txt(u, user.role, 'helper', T.muted);

  /* Keadaan tombol saat ditekan: cincin fokus 2px primer, sama dengan field (UI_UX 4.1). */
  const keluar = button(tb, 'Keluar', { variant: 'secondary', iconName: 'log-out' });
  if (ditekan) setP([keluar], { stroke: T.primary, strokeWeight: 2 });
  return tb;
}

/* ------------------------------------------------------------------ screen */
/* Overlay gelap tanpa blur untuk modal (UI_UX 4.6). Dipakai modal konfirmasi mana pun,
   supaya latarnya sama persis dan tidak ada nilai rgba yang ditulis ulang. */
function modalOverlay(screen, name = 'overlay') {
  return frame(screen, {
    w: 1440, h: 900, x: 0, y: 0, absolute: true, fill: '#00000066', name
  });
}

/* Latar halaman yang sengaja dikosongkan di belakang modal: hanya bentuk kasar kartu,
   supaya modal terbaca sebagai lapisan, bukan halaman kosong (pola frame 18 dan 23). */
function ghostPage(content) {
  /* Absolute, bukan anak layout biasa: kalau ikut mengalir, rangka latar ini mendorong
     judul dan isi halaman ke bawah, dan tingginya runtuh jadi kotak kosong. Dengan
     absolute, isi halaman asli tetap di tempatnya dan hanya ditutup lapisan modal. */
  const ghost = frame(content, {
    w: 1152, h: 720, x: 0, y: 24, absolute: true,
    layout: 'horizontal', gap: 16, name: 'Halaman'
  });
  frame(ghost, { w: 448, h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });
  frame(ghost, { w: 'fill', h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });
  return ghost;
}

/* Nilai bawaan pengguna dipakai bersama topbar dan modal keluar, supaya nama pada modal
   tidak pernah kosong ketika layar tidak menyebut pengguna secara eksplisit. */
const DEFAULT_USER = { name: 'Pegawai Contoh 1', role: 'Admin Utama' };

/* Ukuran layar ponsel. UI_UX 9 memakai 360px sebagai lebar terkecil yang harus jalan. */
export const MOBILE_W = 360;
export const MOBILE_H = 800;

/* Penanda batas layar ponsel: garis putus-putus pada y = MOBILE_H. Bukan elemen
   antarmuka, hanya alat baca untuk desainer dan developer. */
function viewportMarker(screen) {
  C.push({
    command: 'node.create',
    as: ref(),
    params: {
      type: 'frame', parent: screen, name: 'batas-layar',
      x: 0, y: MOBILE_H, width: MOBILE_W, height: 1,
      props: { fill: '#9CA3AF', dashes: [4, 4] }
    }
  });
  const label = txt(screen, 'batas layar 360 x 800', 'helper', T.muted);
  setP([label], { x: 12, y: MOBILE_H - 18 });
}

function screenShell({
  x, y, name, crumb, active, user = DEFAULT_USER, pengguna = true,
  konfirmasiKeluar = false, keluarDitekan = false, mobile = false, drawerTerbuka = false
}) {
  /* Di bawah 768px sidebar menjadi drawer (UI_UX 9), jadi layar ponsel tidak menampung
     sidebar tetap: bilah atas memakai tombol menu, dan sidebar digambar terpisah.

     Tinggi layar ponsel mengikuti isi (hug) dengan tinggi minimum MOBILE_H, bukan dipatok.
     Dengan tinggi patok, isi yang lebih panjang terpotong dan elemen paling penting justru
     hilang: tombol aksi di dasar form tidak pernah terlihat, sehingga developer tidak tahu
     bentuknya. `clip` juga dimatikan di mobile karena tidak ada lagi yang perlu dipotong. */
  const screen = frame(null, {
    x, y, w: mobile ? MOBILE_W : 1440, h: mobile ? 'hug' : 900,
    fill: T.bg, layout: mobile ? 'vertical' : 'horizontal',
    clip: !mobile, name
  });
  if (mobile) setP([screen], { sizingV: 'hug', minHeight: MOBILE_H });
  if (!mobile) sidebar(screen, active, { pengguna });
  const main = frame(screen, { w: 'fill', h: mobile ? 'hug' : 'fill', layout: 'vertical', name: 'Main' });
  if (mobile) setP([main], { sizingV: 'hug' });
  if (mobile) topbarMobile(main, crumb, user);
  else topbar(main, crumb, user, { ditekan: keluarDitekan });
  const content = frame(main, {
    w: 'fill', h: mobile ? 'hug' : 'fill', layout: 'vertical', gap: mobile ? 16 : 24,
    pad: mobile ? 16 : 24, name: 'Content'
  });
  /* Tinggi minimum, bukan hug tanpa batas: kartu bertinggi 'fill' di dalam induk 'hug'
     tidak mendapat ruang dan runtuh. Dengan minHeight, layar pendek tetap mengisi
     area layar, dan layar panjang tetap tumbuh mengikuti isi. */
  if (mobile) setP([content], { sizingV: 'hug', minHeight: MOBILE_H - 56 - 32 });

  /* Penanda area layar 360x800. Isi tetap ditampilkan utuh; garis ini hanya memberi tahu
     bagian mana yang terlihat tanpa menggulir. Boleh dihapus tanpa mengubah desain. */
  if (mobile) viewportMarker(screen);

  /* Lapisan melayang dibuat setelah content, supaya berada di atas seluruh halaman.
     Urutan pembuatan menentukan urutan tumpang di FigCraft: kalau drawer dibuat lebih
     dulu, kartu tabel akan menimpanya. */
  if (mobile && drawerTerbuka) {
    drawerMobile(screen, active, user, pengguna);
  }
  if (konfirmasiKeluar) {
    modalKeluar({ screen, user, mobile });
  }

  return { screen, content };
}

/* Modal konfirmasi keluarnya sendiri. Tombol aksi spesifik "Keluar", bukan "Ya", dan
   aksinya berupa keluar dari sesi, jadi memakai varian bahaya (UI_UX 4.1 dan 4.6).

   Di 360px modal 480px tidak muat: lebarnya selebar layar dikurangi 24px dan tombol
   ditumpuk selebar penuh, sama seperti modal mobile lain (frame 68). */
function modalKeluar({ screen, user, mobile = false }) {
  /* Halaman asli dibiarkan utuh di belakang: itulah yang terlihat pengguna saat menekan
     Keluar. Lapisan gelap dan modal cukup ditumpuk di atasnya. */
  const overlay = mobile
    ? frame(screen, { w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay' })
    : modalOverlay(screen);

  const modal = frame(overlay, mobile
    ? {
      w: MOBILE_W - 24, h: 'hug', x: 12, y: 160, absolute: true,
      layout: 'vertical', gap: 16, pad: 20, fill: T.surface, stroke: T.border, radius: 4,
      shadow: SHADOW_MODAL, name: 'Modal/Keluar'
    }
    : {
      w: 480, h: 'hug', x: 480, y: 260, absolute: true,
      layout: 'vertical', gap: 16, pad: 24, fill: T.surface, stroke: T.border, radius: 4,
      name: 'Modal/Keluar'
    });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Keluar dari Dashboard TAPEM', 'h2', T.text);
  paragraph(modal,
    `Anda akan keluar dari sesi ${user.name}. Perubahan yang belum disimpan akan hilang, dan Anda perlu masuk kembali untuk melanjutkan.`,
    'body', T.text, 'fill');

  infoCard(modal, 'Sesi', [
    ['Nama', user.name],
    ['Peran', user.role]
  ], { labelW: 96, gap: 8 });

  alertBox(modal, {
    tone: 'info',
    message: 'Aktivitas keluar dicatat pada audit log (PRD 11).'
  });

  /* Mobile: tombol ditumpuk selebar penuh. Desktop: sejajar rata kanan. */
  if (mobile) {
    button(modal, 'Keluar', { variant: 'danger', width: 'fill' });
    button(modal, 'Tetap Masuk', { variant: 'secondary', width: 'fill' });
  } else {
    const actions = frame(modal, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'ModalActions' });
    button(actions, 'Tetap Masuk', { variant: 'secondary' });
    button(actions, 'Keluar', { variant: 'danger' });
  }
  return modal;
}

/* Bilah atas ponsel (UI_UX 9): tombol menu untuk membuka drawer, lalu breadcrumb yang
   dipendekkan menjadi judul halaman. Nama pengguna dan peran dipindah ke dalam drawer,
   karena di 360px tidak ada ruang untuk keduanya dan tombol Keluar sekaligus. */
function topbarMobile(main, crumbText) {
  const tb = frame(main, {
    w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12],
    crossAlign: 'center', gap: 12, fill: T.surface, name: 'Topbar'
  });
  setP([tb], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  /* Tombol menu berukuran 40px, memenuhi area sentuh minimum (UI_UX 9). */
  const btn = frame(tb, {
    w: 40, h: 40, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    radius: 4, name: 'button/Menu'
  });
  icon(btn, 'menu', 20, T.text);

  txt(tb, crumbText.split(' / ').pop(), 'strong', T.text);
  return tb;
}

/* Drawer ponsel (UI_UX 9): sidebar 240px di atas lapisan gelap, halaman tetap terlihat
   di belakang. Lebar sisa 120px sengaja dibiarkan gelap agar pengguna tahu drawer
   dapat ditutup dengan menyentuh area itu. */
function drawerMobile(screen, active, user, pengguna) {
  const overlay = frame(screen, {
    w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });
  /* Drawer mendapat tinggi tetap, bukan 'fill': tinggi 'fill' pada elemen absolut tidak
     mengikuti induknya dan membuat isinya bertumpuk. */
  const holder = frame(overlay, {
    w: 240, h: MOBILE_H, x: 0, y: 0, absolute: true, layout: 'vertical', name: 'Drawer'
  });
  const sb = sidebar(holder, active, { pengguna, drawer: true, user });
  setP([sb], { width: 240, height: MOBILE_H, sizingH: 'fixed', sizingV: 'fixed' });
  return holder;
}

function pageHead(parent, title, asOf, { action } = {}) {
  const head = frame(parent, { w: 'fill', h: action ? 40 : 30, layout: 'horizontal', crossAlign: 'center', gap: 8, name: 'PageHeader' });
  txt(head, title, 'h1', T.text);
  frame(head, { w: 'fill', h: 1, name: 'spacer' });
  if (asOf) txt(head, asOf, 'helper', T.mutedOnBg);
  if (action) button(head, action.label, { variant: 'primary', iconName: action.icon });
  return head;
}

/* Breadcrumb bertingkat untuk halaman detail dan form (UI_UX 3.3). */
function crumbText(parts) {
  return parts.join(' / ');
}

/* ================================================== 01 · Dashboard Admin */
/* Isi dashboard mengikuti UI_UX 5.2 yang menggabungkan "Admin / Admin Utama" dalam satu baris
   tabel, jadi keduanya memakai susunan kartu dan panel yang sama. Bedanya hanya peran pada
   topbar dan menu sidebar, bukan isinya. */
export function dashboardAdmin({
  x = 0, y = 0, konfirmasiKeluar = false, keluarDitekan = false,
  name = '01 · Dashboard, Admin Utama', user = DEFAULT_USER
} = {}) {
  const { screen, content } = screenShell({
    x, y, name, crumb: 'Dashboard', active: 'dashboard',
    konfirmasiKeluar, keluarDitekan, user
  });

  pageHead(content, 'Dashboard', 'Data per 24 November 2026');

  statRow(content, [
    ['Surat Masuk', '128'],
    ['Surat Keluar', '96'],
    ['Disposisi', '42'],
    ['Pegawai', '37']
  ]);

  const panels = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'Panel' });

  /* ---- panel kiri: aktivitas */
  const left = frame(panels, { w: 520, h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border, radius: 4, name: 'Aktivitas terbaru', clip: true });
  const lh = frame(left, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([lh], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(lh, 'Aktivitas terbaru', 'h3', T.text);

  const feed = frame(left, { w: 'fill', h: 'fill', layout: 'vertical', name: 'feed' });

  const acts = [
    ['Surat keluar diterbitkan', '100/9/11/2026 · Pegawai Contoh 3', '15.10'],
    ['Disposisi dibuat', 'Pegawai Contoh 1 kepada Pegawai Contoh 4', '14.30'],
    ['Surat masuk dicatat', 'Nomor agenda 0148 · Pegawai Contoh 2', '13.05'],
    ['Status disposisi diperbarui', 'Menjadi Selesai · Pegawai Contoh 5', '11.20'],
    ['Data pegawai ditambahkan', 'Pegawai Contoh 6', '10.15'],
    ['Surat keluar diterbitkan', '100/8/11/2026 · Pegawai Contoh 3', '09.40'],
    ['Disposisi dibatalkan', 'Pegawai Contoh 1', '09.05'],
    ['Surat masuk dicatat', 'Nomor agenda 0147 · Pegawai Contoh 2', '08.30']
  ];
  acts.forEach(([title, detail, time], i) => {
    const row = frame(feed, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 12, pad: [10, 16, 10, 16], crossAlign: 'center', name: 'activity' });
    if (i < acts.length - 1) setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    const col = frame(row, { w: 'fill', h: 44, layout: 'vertical', gap: 2 });
    txt(col, title, 'body', T.text);
    txt(col, detail, 'helper', T.muted);
    txt(row, time, 'helper', T.muted, num());
  });

  /* ---- panel kanan: ringkasan disposisi */
  // status badge follows UI_UX 4.4; deadline colour follows 5.5
  // (danger when past deadline and unfinished, warning within 3 days).
  dataPanel(panels, {
    name: 'Ringkasan disposisi',
    width: 'fill',
    fillRows: true,
    cols: [
      { l: 'Perihal', w: 250 },
      { l: 'Penerima', w: 128 },
      { l: 'Tenggat', w: 118 },
      { l: 'Status', w: 88 }
    ],
    rows: [
      ['Undangan Rapat Koordinasi Program', 'Pegawai Contoh 3', late('23 November 2026'), tag('Menunggu', 'warn')],
      ['Permintaan Data Kepegawaian', 'Pegawai Contoh 2', near('26 November 2026'), tag('Diproses', 'info')],
      ['Penyampaian Laporan Triwulan III', 'Pegawai Contoh 4', due('28 November 2026'), tag('Diproses', 'info')],
      ['Undangan Sosialisasi Kebijakan', 'Pegawai Contoh 3', due('02 Desember 2026'), tag('Menunggu', 'warn')],
      ['Permohonan Narasumber Kegiatan', 'Pegawai Contoh 2', due('05 Desember 2026'), tag('Selesai', 'ok')],
      ['Pemberitahuan Perubahan Jadwal', 'Pegawai Contoh 5', due('08 Desember 2026'), tag('Menunggu', 'warn')],
      ['Permintaan Rekapitulasi Kehadiran', 'Pegawai Contoh 4', due('10 Desember 2026'), tag('Menunggu', 'warn')]
    ],
    foot: 'Menampilkan 1-7 dari 42 data'
  });

  return screen;
}

/* -------------------------------------------------------- panel ringkasan */
/* Satu sel tabel. Dipakai bersama oleh dataPanel (panel ringkas di dashboard) dan
   dataTable (daftar penuh), supaya tidak ada dua cara menggambar sel yang berbeda.
   Jenis isi: teks biasa, badge, deadline, dan aksi (ikon + teks, rata kanan). */
function tableCell(row, raw, col) {
  const spec = typeof raw === 'string' ? { v: raw } : raw;
  const w = col.w;

  if (spec.kind === 'badge') {
    const cell = frame(row, { w, h: 20, layout: 'horizontal' });
    badge(cell, spec.v, spec.tone);
    return;
  }
  if (spec.kind === 'deadline') {
    const cell = frame(row, { w, h: 34, layout: 'vertical', gap: 0 });
    txt(cell, spec.v, 'helper', spec.color || T.text, num());
    if (spec.sub) txt(cell, spec.sub, 'helperStrong', T.danFg);
    return;
  }
  if (spec.kind === 'action') {
    /* Lebar tetap dari kolom, isi rata kanan. Jangan memakai sizingH 'fill' di sini:
       itu membuat lebar tetap diabaikan dan kolom bergeser. */
    const cell = frame(row, { w, h: 24, layout: 'horizontal', gap: 6, crossAlign: 'center', mainAlign: 'max' });
    icon(cell, spec.icon || 'eye', 16, T.primary);
    txt(cell, spec.v, 'label', T.primary);
    return;
  }

  const cell = frame(row, { w, h: 22, layout: 'horizontal' });
  txt(cell, spec.v, spec.style || 'body', spec.color || T.text,
    { width: w - 12, maxLines: spec.maxLines || 1, textAutoResize: 'truncate' });
}

function dataPanel(parent, { name, width, cols, rows, foot, fillRows = false, rowH = 44 }) {
  const headH = 48, theadH = 34, footH = foot ? 44 : 0;
  const height = fillRows ? 'fill' : headH + theadH + rows.length * rowH + footH;
  const p = frame(parent, {
    w: width, h: height, layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name
  });

  const head = frame(p, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([head], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(head, name, 'h3', T.text);

  const thead = frame(p, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(p, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });
  const rH = fillRows ? 'fill' : rowH;
  rows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: rH, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => tableCell(row, raw, cols[i]));
  });

  if (foot) {
    const f = frame(p, { w: 'fill', h: 44, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', gap: 8, name: 'table-foot' });
    setP([f], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    txt(f, foot, 'helper', T.muted, num());
    frame(f, { w: 'fill', h: 1 });
    txt(f, 'Berikutnya', 'label', T.primary);
  }

  return p;
}

const late = (v) => ({ kind: 'deadline', v, color: T.danFg, sub: 'Terlambat' });
const near = (v) => ({ kind: 'deadline', v, color: T.warnFg });
const due = (v) => ({ kind: 'deadline', v });
const tag = (v, tone) => ({ kind: 'badge', v, tone });
const act = (v = 'Lihat', iconName = 'eye') => ({ kind: 'action', v, icon: iconName });

/* ------------------------------------------------------------- form fields */
/* Field form mengikuti UI_UX 4.2: tinggi 36px, label di atas, tanda wajib bintang
   merah, pesan galat di bawah field. Placeholder hanya contoh format, bukan label. */
function field(parent, { label, value = '', placeholder, required = false, error, wide = false, hint, readOnly = false, focus = false }) {
  const wrapH = error ? 96 : hint ? 84 : 72;
  const wrap = frame(parent, {
    w: wide ? 'fill' : 1, h: wrapH, layout: 'vertical', gap: 6, name: `field/${label}`
  });
  if (!wide) setP([wrap], { sizingH: 'fill' });

  const lab = frame(wrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center', name: 'label-row' });
  txt(lab, label, 'label', T.text);
  if (required) txt(lab, '*', 'label', T.danFg);

  /* Fokus: outline 2px primer dengan jarak 2px (UI_UX 4.1). Cincin digambar sebagai
     pembungkus berpadding 3px yang mengikuti auto layout, bukan elemen absolut: elemen
     absolut tidak bisa memakai lebar 'fill', sehingga cincinnya pernah runtuh jadi 1px.
     Karena terpisah dari kotak input, warna galat pada kotak tetap terlihat. */
  const ring = focus
    ? frame(wrap, {
      w: 'fill', h: 42, layout: 'horizontal', pad: 3,
      /* Radius tetap 4px seperti semua elemen lain (UI_UX 2.4 aturan 1). Nilai 6 pernah
         dipakai supaya cincin terlihat di luar sudut kotak; hasilnya menyimpang dari token
         dan tidak perlu: padding 3px sudah memberi jarak yang cukup. */
      stroke: T.primary, strokeWeight: 2, radius: 4, name: 'focus-ring'
    })
    : wrap;

  const box = frame(ring, {
    w: 'fill', h: 36, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: readOnly ? T.surfaceAlt : T.surface, stroke: error ? T.danBorder : T.border, radius: 4, name: 'input'
  });
  txt(box, value || placeholder || '', 'body', value ? (readOnly ? T.muted : T.text) : T.muted);

  if (error) txt(wrap, error, 'helper', T.danFg);
  else if (hint) txt(wrap, hint, 'helper', T.muted);
  return wrap;
}

/* Alert inline (UI_UX 4.7): kotak berwarna semantik dengan garis kiri 3px. Dipakai untuk
   pemberitahuan WhatsApp pada form disposisi. */
function alertBox(parent, { tone = 'info', message }) {
  const map = {
    info: [T.infoBg, T.infoFg, T.infoBorder],
    warn: [T.warnBg, T.warnFg, T.warnBorder],
    dan: [T.danBg, T.danFg, T.danBorder]
  }[tone];
  const box = frame(parent, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [12, 16, 12, 16],
    fill: map[0], radius: 4, name: `alert/${tone}`
  });
  setP([box], { sizingV: 'hug' });
  rect(box, { w: 3, h: 'fill', fill: map[2], x: 0, y: 0, absolute: true, name: 'alert-bar' });
  paragraph(box, message, 'body', map[1], 'fill');
  return box;
}

function textArea(parent, { label, value = '', placeholder, required = false, rows = 4 }) {
  const wrap = frame(parent, { w: 'fill', h: 'hug', layout: 'vertical', gap: 6, name: `field/${label}` });
  setP([wrap], { sizingV: 'hug' });

  const lab = frame(wrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(lab, label, 'label', T.text);
  if (required) txt(lab, '*', 'label', T.danFg);

  const box = frame(wrap, {
    w: 'fill', h: rows * 22 + 20, layout: 'vertical', pad: [8, 12, 8, 12],
    fill: T.surface, stroke: T.border, radius: 4, name: 'textarea'
  });
  paragraph(box, value || placeholder || '', 'body', value ? T.text : T.muted, 'fill');
  return wrap;
}

/* Pemilih ringkas tanpa label, untuk baris judul. Labelnya sudah diberikan judul
   halaman di sebelahnya, sehingga label di atas input hanya akan mengulang. */
function inlineSelect(parent, value, width = 132) {
  /* `width` boleh 'fill' untuk dipakai di dalam kartu berpadding, tempat lebar tetap
     akan melewati tepi kartu. */
  const box = frame(parent, {
    w: width, h: 36, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', gap: 8,
    fill: T.surface, stroke: T.border, radius: 4, name: 'select/status'
  });
  txt(box, value, 'body', T.text);
  frame(box, { w: 'fill', h: 1 });
  icon(box, 'chevron-down', SELECT_CHEVRON, T.muted, SELECT_CHEVRON_WEIGHT);
  return box;
}

function selectField(parent, { label, value, placeholder = 'Pilih', required = false, wide = true }) {
  const wrap = frame(parent, { w: wide ? 'fill' : 1, h: 72, layout: 'vertical', gap: 6, name: `field/${label}` });
  if (!wide) setP([wrap], { sizingH: 'fill' });

  const lab = frame(wrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(lab, label, 'label', T.text);
  if (required) txt(lab, '*', 'label', T.danFg);

  const box = frame(wrap, {
    w: 'fill', h: 36, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', gap: 8,
    fill: T.surface, stroke: T.border, radius: 4, name: 'select'
  });
  txt(box, value || placeholder, 'body', value ? T.text : T.muted);
  frame(box, { w: 'fill', h: 1 });
  /* Chevron dropdown dipakai lebih kecil dan lebih tipis daripada ikon lain: pada 16px
     dengan stroke 1,75 panahnya terbaca lebih berat daripada teks 14px di sebelahnya.
     Ukuran 12px dengan stroke 1,5 membuatnya seimbang dengan tinggi field 36px. */
  icon(box, 'chevron-down', SELECT_CHEVRON, T.muted, SELECT_CHEVRON_WEIGHT);
  return wrap;
}

/* Area unggah berkas (UI_UX 5.3): garis putus-putus sederhana, tombol Pilih File,
   lalu nama berkas + ukuran + tombol Hapus setelah berkas dipilih. */
function fileUpload(parent, { label, fileName, fileMeta, required = false }) {
  const wrap = frame(parent, { w: 'fill', h: 'hug', layout: 'vertical', gap: 6, name: `field/${label}` });
  setP([wrap], { sizingV: 'hug' });

  const lab = frame(wrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(lab, label, 'label', T.text);
  if (required) txt(lab, '*', 'label', T.danFg);

  if (!fileName) {
    const drop = frame(wrap, {
      w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: [16, 16, 16, 16],
      crossAlign: 'center', fill: T.surfaceAlt, stroke: T.borderStrong, radius: 4, name: 'upload-area'
    });
    setP([drop], { sizingV: 'hug' });
    setP([drop], { dashes: [4, 4] });
    icon(drop, 'file-text', 20, T.muted);
    txt(drop, 'Berkas PDF, maksimal 10 MB.', 'helper', T.muted);
    button(drop, 'Pilih File', { variant: 'secondary' });
    return wrap;
  }

  const fileRow = frame(wrap, {
    w: 'fill', h: 44, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'file-row'
  });
  icon(fileRow, 'file-text', 18, T.muted);
  const meta = frame(fileRow, { w: 'fill', h: 1, layout: 'vertical', gap: 0 });
  setP([meta], { sizingV: 'hug' });
  txt(meta, fileName, 'bodySm', T.text);
  txt(meta, fileMeta, 'helper', T.muted);
  txt(fileRow, 'Hapus', 'label', T.danFg);
  return wrap;
}

/* Paragraf dengan lebar tetap, supaya teks membungkus dan tidak melimpah keluar kotak.
   `txt()` tanpa lebar membuat teks satu baris selebar isinya. `width` boleh 'fill' bila
   lebar induk baru diketahui setelah auto layout, misalnya kartu dokumen di kolom sempit. */
function paragraph(parent, content, style, color, width) {
  if (width === 'fill') return txt(parent, content, style, color, { sizingH: 'fill', textAutoResize: 'height' });
  return txt(parent, content, style, color, { width, textAutoResize: 'height' });
}

/* Kartu label-nilai (UI_UX 5.7): label muted di kiri, nilai di kanan. Elemen ketiga
   pada tiap pasangan boleh berupa tone badge (status), atau { color } untuk nilai
   berwarna seperti tenggat yang mendekati batas (UI_UX 5.5). */
function infoCard(parent, title, pairs, { labelW = 180, valueW, gap = 12, action } = {}) {
  const card = frame(parent, {
    w: 'fill', h: 'hug', layout: 'vertical', gap, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: title
  });
  setP([card], { sizingV: 'hug' });

  /* Kepala kartu: judul, dan aksi opsional di kanan. Aksi ditaruh di sini, bukan
     sebagai tombol tambahan di bawah isi, supaya tinggi kartu dapat diprediksi. */
  const head = frame(card, { w: 'fill', h: action ? 36 : 22, layout: 'horizontal', gap: 8, crossAlign: 'center', name: 'card-head' });
  txt(head, title, 'h3', T.text);
  if (action) {
    frame(head, { w: 'fill', h: 1 });
    button(head, action.label, { variant: 'secondary', iconName: action.icon });
  }
  hline(card);
  pairs.forEach(([k, v, spec]) => {
    const row = frame(card, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 12, crossAlign: 'min' });
    setP([row], { sizingV: 'hug' });
    txt(row, k, 'label', T.muted, { width: labelW });
    if (typeof spec === 'string') {
      const cell = frame(row, { w: 1, h: 20, layout: 'horizontal' });
      setP([cell], { sizingH: 'hug' });
      badge(cell, v, spec);
    } else {
      /* Tanpa valueW, nilai memakai lebar 'fill' dan membungkus. Sebelumnya nilai tanpa
         lebar menjadi satu baris selebar isinya, sehingga terpotong di kartu sempit
         seperti layar ponsel. */
      txt(row, v, 'body', spec?.color || T.text,
        valueW ? { width: valueW } : { sizingH: 'fill', textAutoResize: 'height' });
    }
  });
  return card;
}

/* Kartu dokumen dengan pratinjau PDF (UI_UX bagian 7). Dipakai halaman detail surat
   masuk dan halaman pemberian disposisi, supaya pratinjaunya tampil sama. */
/* Keadaan kosong (UI_UX 7): "Belum ada dokumen diunggah." Dipakai surat berstatus
   Dialokasikan, yang nomornya sudah terbit tetapi PDF final belum diunggah. */
function documentCard(parent, {
  name = 'Dokumen Surat',
  fileName = 'surat-undangan-rapat.pdf',
  fileMeta = 'PDF · 248 KB',
  number = '100/9/11/2026',
  subject = 'Undangan Rapat Koordinasi Program',
  body = 'Sehubungan dengan pelaksanaan koordinasi program, kami mengundang Saudara untuk hadir pada rapat yang akan diselenggarakan pada hari Selasa, 24 November 2026, pukul 09.00 WIB, di ruang rapat utama.',
  empty = false
} = {}) {
  const doc = frame(parent, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name
  });

  const docHead = frame(doc, { w: 'fill', h: 48, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([docHead], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  /* Judul kartu mengikuti parameter `name`, jadi Nota Dinas tidak lagi berjudul
     "Dokumen Surat" seperti surat masuk/keluar. */
  txt(docHead, name, 'h3', T.text);
  frame(docHead, { w: 'fill', h: 1 });
  button(docHead, 'Unduh', { variant: 'secondary', iconName: 'download' });

  if (empty) {
    const blank = frame(doc, {
      w: 'fill', h: 'fill', layout: 'vertical', gap: 8, pad: 24, crossAlign: 'center',
      mainAlign: 'center', fill: T.bg, name: 'preview-empty'
    });
    icon(blank, 'file-text', 24, T.muted);
    txt(blank, 'Belum ada dokumen diunggah.', 'body', T.muted);
    paragraph(blank, 'Unggah PDF final melalui Lengkapi Pencatatan agar surat masuk ke arsip.', 'helper', T.muted, 320);
    return doc;
  }

  const bar = frame(doc, { w: 'fill', h: 44, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', fill: T.surfaceAlt, name: 'preview-bar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  icon(bar, 'file-text', 16, T.muted);
  txt(bar, fileName, 'bodySm', T.text);
  txt(bar, fileMeta, 'helper', T.muted);
  frame(bar, { w: 'fill', h: 1 });
  button(bar, 'Layar Penuh', { variant: 'secondary', iconName: 'maximize-2' });

  /* Lembar pratinjau: bingkai abu-abu dengan satu halaman dokumen. Bukan ilustrasi,
     hanya bidang halaman berisi teks contoh fiktif. */
  const stage = frame(doc, { w: 'fill', h: 'fill', layout: 'vertical', pad: 24, fill: T.bg, name: 'preview-stage' });
  const page = frame(stage, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, pad: 40,
    fill: T.surface, stroke: T.border, name: 'pdf-page'
  });

  txt(page, 'PEMERINTAH KABUPATEN PALI', 'label', T.text, { textAlign: 'center' });
  txt(page, 'Instansi Contoh 1', 'bodySm', T.muted, { textAlign: 'center' });
  hline(page, T.borderStrong);
  txt(page, `Nomor: ${number}`, 'bodySm', T.text, num());
  txt(page, `Perihal: ${subject}`, 'bodySm', T.text);
  hline(page, T.border);
  /* Lebar paragraf dikurangi padding halaman (40px tiap sisi) agar teks membungkus di dalam
     kotak. Tanpa lebar, teks jadi satu baris panjang dan menembus tepi kanan. */
  paragraph(page, body, 'bodySm', T.text, 'fill');
  paragraph(page,
    'Demikian undangan ini disampaikan. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.',
    'bodySm', T.text, 'fill');
  txt(page, 'Instansi Contoh 1', 'bodySm', T.text, { textAlign: 'right' });
  frame(page, { w: 'fill', h: 'fill' });
  txt(page, 'Halaman 1 dari 2', 'helper', T.muted, { textAlign: 'center' });

  return doc;
}

/* ------------------------------------------------------------- data table */
/* Tabel daftar penuh (UI_UX 4.3): toolbar di atas (pencarian kiri, filter kanan),
   tabel, lalu informasi jumlah + pagination di bawah. */
/* Lebar isi tabel daftar penuh: 1440 layar - 240 sidebar - 48 padding konten = 1152,
   lalu - 24 padding sel (12 kiri + 12 kanan) = 1128. Jumlah lebar kolom harus tepat
   sebesar 1128, bukan 1152; kelebihan 24px membuat kolom terakhir terpotong. */
const TABLE_INNER_W = 1128;
const sumWidths = (cols) => cols.reduce((n, c) => n + c.w, 0);

/* Lebar teks header tabel. Diukur dari render nyata pada 12px Semibold kapital dengan
   letter-spacing 0.48px: rata-rata 7.0px per karakter, tertinggi 7.4 ("Pangkat/Golongan").
   Dipakai 7.5 agar aman. Fungsi ini menolak build bila judul kolom lebih lebar dari
   kolomnya, karena teks header yang meluber menabrak kolom sebelah (pernah terjadi pada
   "STATUS KEPEGAWAIAN" di Daftar Pegawai). */
const headerTextW = (label) => Math.ceil(label.length * 7.5);

function assertHeaderFits(name, cols) {
  /* Kolom header memang berpadding 12px di dalam baris (baris punya pad [0,12,0,12]),
     dan sel header memakai lebar penuh kolom. Jadi teks muat bila lebarnya <= lebar kolom,
     bukan lebar kolom - 12. */
  const bad = cols
    .filter(c => headerTextW(c.l) > c.w)
    .map(c => `"${c.l}" butuh ~${headerTextW(c.l)}px, kolom hanya ${c.w}px`);
  if (bad.length) {
    throw new Error(`Tabel "${name}": judul kolom tidak muat:\n  ` + bad.join('\n  '));
  }
}

/* ------------------------------------------------------------ filter panel */
/* Popover filter untuk daftar (UI_UX 5.3, 5.5, 5.6, 5.7). Bukan modal penuh layar:
   filter dipakai sambil melihat tabel, jadi tabelnya harus tetap kelihatan. Modal penuh
   hanya untuk aksi merusak (UI_UX 4.6).
   Panel dipasang sebagai anak kartu dengan posisi absolut di bawah bilah alat, rata kanan
   dengan tombol Filter, jadi posisinya mengikuti ukuran kartu yang berbeda-beda.
   Isinya diturunkan dari `fields`, sehingga kelima daftar memakai komponen yang sama. */
const FILTER_PANEL_W = 360;

function filterPanel(parent, { fields = [], cardW = 1152, top = 64 }) {
  /* Rata kanan dengan tombol Filter: kartu punya padding 16px di kanan. */
  const panel = frame(parent, {
    w: FILTER_PANEL_W, h: 'hug', x: cardW - FILTER_PANEL_W - 16, y: top, absolute: true,
    layout: 'vertical', gap: 0, fill: T.surface, stroke: T.border, radius: 4,
    shadow: SHADOW_MODAL, name: 'Panel Filter'
  });
  setP([panel], { sizingV: 'hug' });

  /* kepala */
  const head = frame(panel, { w: 'fill', h: 48, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([head], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(head, 'Filter', 'h3', T.text);
  frame(head, { w: 'fill', h: 1 });
  icon(head, 'x', 16, T.muted);

  /* isi: satu kolom, jarak antar field 16px (UI_UX 2.3) */
  const body = frame(panel, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 16, name: 'isi-filter' });
  setP([body], { sizingV: 'hug' });

  fields.forEach(f => {
    if (f.kind === 'range') {
      /* Rentang tanggal: dua field sejajar, masing-masing berlabel jelas. */
      txt(body, f.label, 'label', T.text);
      const row = frame(body, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8 });
      setP([row], { sizingV: 'hug' });
      /* field() selalu memakai lebar 'fill' pada pembungkusnya; di sini dua field
         berdampingan, jadi lebarnya diberikan oleh baris, bukan oleh field. */
      f.items.forEach(([label, value]) => {
        const wrap = frame(row, { w: 'fill', h: 60, layout: 'vertical', gap: 4 });
        txt(wrap, label, 'helper', T.muted);
        const box = frame(wrap, {
          w: 'fill', h: 36, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
          fill: T.surface, stroke: T.border, radius: 4, name: 'input'
        });
        txt(box, value, 'body', value ? T.text : T.muted, num());
      });
    } else {
      selectField(body, { label: f.label, value: f.value, placeholder: 'Semua', wide: true });
    }
  });

  /* kaki: Atur Ulang di kiri, Terapkan di kanan (UI_UX 4.1: aksi utama di kanan). */
  const foot = frame(panel, { w: 'fill', h: 60, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  button(foot, 'Atur Ulang', { variant: 'secondary' });
  frame(foot, { w: 'fill', h: 1 });
  button(foot, 'Terapkan');

  return panel;
}

function dataTable(parent, { name, cols, rows, total, page = 1, perPage = 10, searchPlaceholder,
  state = 'isi', emptyText, emptyDetail, retryLabel = 'Coba Lagi', resetLabel = 'Atur Ulang Filter',
  skeletonRows = 6, filterFields, activeFilters, filterOpen = false }) {
  const leak = sumWidths(cols) - TABLE_INNER_W;
  if (leak !== 0) {
    throw new Error(
      `Tabel "${name}": lebar kolom berjumlah ${sumWidths(cols)}px, harus ${TABLE_INNER_W}px ` +
        `(selisih ${leak > 0 ? '+' : ''}${leak}). Sesuaikan agar tidak ada kolom terpotong atau sisa ruang.`
    );
  }

  assertHeaderFits(name, cols);

  const card = frame(parent, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name
  });

  /* toolbar. Saat data gagal dimuat, pencarian dan filter disembunyikan: keduanya
     tidak berguna sebelum data berhasil diambil (UI_UX 6). */
  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  if (state === 'gagal') {
    txt(bar, name, 'h3', T.text);
  } else {
    const search = frame(bar, { w: 320, h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
    icon(search, 'search', 16, T.muted);
    txt(search, searchPlaceholder || 'Cari', 'body', T.muted);

    frame(bar, { w: 'fill', h: 1 });

    /* Tombol Filter menampilkan jumlah filter aktif. Tanpa penanda ini pengguna tidak
       tahu mengapa daftar tampak kosong (UI_UX 6, keadaan kosong karena filter). */
    const active = activeFilters ?? 0;
    const filterBtn = frame(bar, {
      w: 1, h: 36, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center',
      fill: active ? T.primarySoft : T.surface, stroke: active ? T.primary : T.border,
      radius: 4, name: `button/Filter${active ? ` (${active})` : ''}`
    });
    setP([filterBtn], { sizingH: 'hug' });
    icon(filterBtn, 'filter', 16, active ? T.primary : T.text);
    txt(filterBtn, active ? `Filter · ${active}` : 'Filter', 'strong', active ? T.primary : T.text);

  }

  /* header */
  const thead = frame(card, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal', mainAlign: c.align === 'right' ? 'max' : 'min' });
    txt(cell, c.l, 'th', T.muted);
  });

  /* body */
  const body = frame(card, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });

  /* Keadaan memuat (UI_UX 6): baris kerangka abu-abu datar, tanpa animasi berkilau.
     Satu baris tetap dirender dengan isi kosong supaya tinggi baris sama dengan keadaan
     isi, jadi tabel tidak melompat saat data datang. */
  if (state === 'memuat') {
    for (let i = 0; i < skeletonRows; i++) {
      const row = frame(body, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row-kerangka' });
      setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
      cols.forEach(c => {
        const cell = frame(row, { w: c.w, h: 12, layout: 'horizontal' });
        /* Kerangka berbentuk batang. Diisi --color-border, bukan surfaceAlt: surfaceAlt
           hampir sama dengan putih kartu (1,03:1) sehingga batangnya nyaris tak terlihat.
           Ukurannya sebagian lebar kolom, bukan penuh, supaya terbaca sebagai teks. */
        rect(cell, { w: Math.min(c.w - 16, 96), h: 12, fill: T.border, radius: 4, name: 'kerangka' });
      });
    }
    txt(body, 'Memuat data…', 'helper', T.muted, { sizingH: 'fill', textAlign: 'center' });
    return card;
  }

  /* Keadaan kosong dan galat (UI_UX 6): pesan tengah di dalam tabel, tanpa ilustrasi.
     Galat memakai warna bahaya dan menyediakan tombol Coba Lagi. */
  if (state === 'kosong' || state === 'gagal') {
    const isError = state === 'gagal';
    const holder = frame(body, {
      w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
      mainAlign: 'center', pad: 24, name: `keadaan/${state}`
    });
    if (isError) {
      icon(holder, 'alert-triangle', 24, T.danFg);
      txt(holder, 'Data tidak dapat dimuat. Silakan coba lagi.', 'body', T.danFg, { textAlign: 'center' });
      button(holder, retryLabel, { variant: 'secondary', iconName: 'refresh-cw' });
    } else {
      txt(holder, emptyText || 'Belum ada data.', 'body', T.text, { textAlign: 'center' });
      if (emptyDetail) {
        paragraph(holder, emptyDetail, 'helper', T.muted, 420);
      }
      if (emptyDetail) button(holder, resetLabel, { variant: 'secondary' });
    }
    return card;
  }

  rows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => tableCell(row, raw, cols[i]));
  });

  /* footer: jumlah + pagination */
  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 12, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  const from = (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);
  txt(foot, total ? `Menampilkan ${from}-${to} dari ${total} data` : 'Tidak ada data', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });

  const pager = frame(foot, { w: 1, h: 32, layout: 'horizontal', gap: 4, crossAlign: 'center', name: 'pagination' });
  setP([pager], { sizingH: 'hug' });
  const pageBtn = (label, { active = false, disabled = false } = {}) => {
    const b = frame(pager, {
      w: 1, h: 32, layout: 'horizontal', pad: [0, 10, 0, 10], crossAlign: 'center', mainAlign: 'center',
      fill: active ? T.primary : T.surface, stroke: active ? undefined : T.border, radius: 4,
      name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', active ? T.inverse : disabled ? T.muted : T.text);
  };
  pageBtn('Sebelumnya', { disabled: page === 1 });
  for (let p = 1; p <= Math.min(5, Math.ceil(total / perPage)); p++) pageBtn(String(p), { active: p === page });
  pageBtn('Berikutnya');

  /* Panel filter dibuat TERAKHIR, setelah kepala, isi, dan kaki tabel. Kalau dibuat lebih
     awal, baris tabel menimpanya karena FigCraft menumpuk anak sesuai urutan pembuatan. */
  if (filterOpen && filterFields) {
    filterPanel(card, { fields: filterFields, cardW: TABLE_INNER_W + 24 });
  }

  return card;
}

/* ================================================== 04 · Surat Masuk: daftar */
export function suratMasukDaftar({ x = 0, y = 0, filterOpen = false, name = '04 · Surat Masuk, Daftar' } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk'
  });

  pageHead(content, 'Surat Masuk', null, { action: { label: 'Tambah Surat Masuk', icon: 'plus' } });

  /* Kolom mengikuti UI_UX 5.3, dengan kolom "Status" diganti "Status Disposisi" karena PRD
     tidak menetapkan nilai status surat (lihat SESSION.md 6b dan WORKFLOW.md 8.1).

     Lebar dipakai bersama dengan layar keadaan (24 sampai 27) lewat SURAT_MASUK_COLS,
     supaya keadaan kosong, memuat, dan gagal tidak punya kolom yang berbeda.
     Jumlahnya tepat 1128px (lihat TABLE_INNER_W). */
  const cols = SURAT_MASUK_COLS();

  const rows = [
    ['0148', '100/9/11/2026', '20 November 2026', '22 November 2026', 'Instansi Contoh 1', 'Undangan Rapat Koordinasi Program', tag('Menunggu', 'warn'), act()],
    ['0147', '087/7/11/2026', '19 November 2026', '21 November 2026', 'Instansi Contoh 2', 'Permintaan Data Kepegawaian', tag('Diproses', 'info'), act()],
    ['0146', '090/7/11/2026', '18 November 2026', '20 November 2026', 'Instansi Contoh 3', 'Penyampaian Laporan Triwulan III', tag('Diproses', 'info'), act()],
    ['0145', '210/11/2026', '18 November 2026', '19 November 2026', 'Instansi Contoh 1', 'Undangan Sosialisasi Kebijakan', tag('Menunggu', 'warn'), act()],
    ['0144', '045/11/2026', '17 November 2026', '18 November 2026', 'Instansi Contoh 4', 'Permohonan Narasumber Kegiatan', tag('Selesai', 'ok'), act()],
    ['0143', '332/10/2026', '15 November 2026', '17 November 2026', 'Instansi Contoh 5', 'Pemberitahuan Perubahan Jadwal', tag('Selesai', 'ok'), act()],
    ['0142', '118/10/2026', '14 November 2026', '16 November 2026', 'Instansi Contoh 2', 'Permintaan Rekapitulasi Kehadiran', tag('Dibatalkan', 'neutral'), act()],
    ['0141', '077/10/2026', '12 November 2026', '14 November 2026', 'Instansi Contoh 3', 'Undangan Rapat Evaluasi Anggaran', tag('Menunggu', 'warn'), act()],
    ['0140', '301/10/2026', '11 November 2026', '13 November 2026', 'Instansi Contoh 6', 'Permintaan Konfirmasi Data Aset', tag('Selesai', 'ok'), act()],
    ['0139', '064/10/2026', '10 November 2026', '12 November 2026', 'Instansi Contoh 1', 'Undangan Rapat Pimpinan Bulanan', tag('Menunggu', 'warn'), act()]
  ].map(r => r.map((v, i) => (typeof v === 'string' && (i === 0 || i === 1)
    ? { v, style: 'helper', color: i === 0 ? T.muted : T.text }
    : typeof v === 'string' && (i === 2 || i === 3)
      ? { v, style: 'helper' }
      : v)));

  dataTable(content, {
    name: 'Daftar Surat Masuk', cols, rows, total: 128,
    searchPlaceholder: 'Cari nomor, asal surat, atau perihal',
    filterFields: FILTER_FIELDS.masuk, activeFilters: filterOpen ? 2 : 0, filterOpen
  });

  return content;
}

/* ============================================ 05 · Surat Masuk: tambah */
export function suratMasukTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '05 · Surat Masuk, Tambah',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Tambah']), active: 'masuk'
  });

  pageHead(content, 'Tambah Surat Masuk');

  /* Dua kolom pada desktop, maksimal dua kolom (UI_UX 4.2). Kartu form di kiri,
     kartu unggah dokumen di kanan supaya alur mengisi terasa satu arah. */
  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'FormBody' });

  const left = frame(body, { w: 760, h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Data' });
  setP([left], { sizingV: 'hug' });

  const dataCard = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([dataCard], { sizingV: 'hug' });

  const cardHead = frame(dataCard, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center', name: 'card-head' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Nomor agenda: belum ada aturan pembentukan (PRD 14 no.1). Ditampilkan sebagai
     field yang dapat diisi, dengan keterangan eksplisit agar tidak dikira otomatis. */
  const row1 = frame(dataCard, { w: 'fill', h: 92, layout: 'horizontal', gap: 16 });
  field(row1, {
    label: 'Nomor Agenda', value: '0149', required: true,
    hint: 'Diisi manual. Aturan penomoran belum ditetapkan (PRD 14 no.1).'
  });
  field(row1, { label: 'Nomor Surat', placeholder: '100/9/11/2026', required: true });

  const row2 = frame(dataCard, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row2, { label: 'Tanggal Surat', value: '24 November 2026', required: true });
  field(row2, { label: 'Tanggal Diterima', value: '24 November 2026', required: true });

  const row3 = frame(dataCard, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row3, { label: 'Asal Surat', placeholder: 'Nama instansi pengirim', required: true });
  field(row3, { label: 'Perihal', placeholder: 'Ringkasan isi surat', required: true });

  textArea(dataCard, { label: 'Keterangan', placeholder: 'Informasi tambahan jika diperlukan' });

  const actions = frame(dataCard, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan');

  /* Kolom kanan: unggah dokumen. Contoh keadaan sudah ada berkas dipilih, karena
     keadaan kosong dan galat dicatat sebagai frame terpisah nanti. */
  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Dokumen' });
  setP([right], { sizingV: 'hug' });

  const docCard = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Surat', 'h3', T.text);
  fileUpload(docCard, {
    label: 'File Surat', required: true,
    fileName: 'surat-undangan-rapat.pdf', fileMeta: 'PDF · 248 KB'
  });
  /* Lebar 'fill', bukan angka tetap: kolom dokumen hanya 376px dan kartu punya padding
     24px, jadi ruang teksnya 328px. Angka 436px membuat teks melewati kotak kartunya. */
  paragraph(docCard, 'Hanya berkas PDF, maksimal 10 MB. Nama dan ukuran berkas ditampilkan setelah dipilih.',
    'helper', T.muted, 'fill');

  return content;
}

/* ============================================ 06 · Surat Masuk: detail */
export function suratMasukDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '06 · Surat Masuk, Detail',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Detail'])
  });

  pageHead(content, 'Undangan Rapat Koordinasi Program', null, {
    action: { label: 'Berikan Disposisi', icon: 'forward' }
  });

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailBody' });

  /* Kiri 40%: informasi surat + disposisi. Kanan 60%: pratinjau dokumen (UI_UX 5.3). */
  const left = frame(body, { w: 448, h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Informasi' });

  infoCard(left, 'Informasi Surat', [
    ['Nomor Agenda', '0148'],
    ['Nomor Surat', '100/9/11/2026'],
    ['Tanggal Surat', '20 November 2026'],
    ['Tanggal Diterima', '22 November 2026'],
    ['Asal Surat', 'Instansi Contoh 1'],
    ['Perihal', 'Undangan Rapat Koordinasi Program'],
    ['Keterangan', 'Ditujukan kepada Kepala TAPEM'],
    ['Dicatat oleh', 'Pegawai Contoh 2']
  ], { labelW: 128 });

  const disp = frame(left, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 0,
    fill: T.surface, stroke: T.border, radius: 4, clip: true, name: 'Disposisi Surat Ini'
  });
  const dh = frame(disp, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([dh], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(dh, 'Disposisi Surat Ini', 'h3', T.text);

  const dItems = [
    ['Pegawai Contoh 3', 'Menunggu', 'warn', 'Tenggat 23 November 2026'],
    ['Pegawai Contoh 4', 'Diproses', 'info', 'Tenggat 26 November 2026']
  ];
  const dBody = frame(disp, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });
  dItems.forEach(([penerima, status, tone, meta], i) => {
    /* Tinggi tetap 72px per baris, bukan 'fill': dengan 'fill' dua baris membagi seluruh
       sisa ruang kartu sehingga masing-masing melar jadi ratusan piksel. */
    const row = frame(dBody, { w: 'fill', h: 72, layout: 'vertical', gap: 4, pad: [12, 16, 12, 16], name: 'disposisi-row' });
    if (i < dItems.length - 1) setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    const top = frame(row, { w: 'fill', h: 20, layout: 'horizontal', gap: 8, crossAlign: 'center' });
    txt(top, penerima, 'body', T.text);
    frame(top, { w: 'fill', h: 1 });
    badge(top, status, tone);
    const m = frame(row, { w: 'fill', h: 16, layout: 'horizontal', gap: 8, crossAlign: 'center' });
    txt(m, meta, 'helper', T.muted, num());
  });
  /* Sisa ruang di bawah daftar, supaya kartu tetap memenuhi kolom. */
  frame(dBody, { w: 'fill', h: 'fill' });

  /* Kanan 60%: kartu dokumen dengan pratinjau PDF (UI_UX bagian 7). */
  documentCard(body);

  return content;
}

/* ================================================ 07 · Daftar Pegawai */
export function pegawaiDaftar({ x = 0, y = 0, filterOpen = false, name = '07 · Daftar Pegawai' } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: 'Daftar Pegawai', active: 'pegawai'
  });

  pageHead(content, 'Daftar Pegawai', null, { action: { label: 'Tambah Pegawai', icon: 'plus' } });

  /* Kolom persis PRD 5.2.A. Total 1128px (lihat TABLE_INNER_W).
     "Status Kepegawaian" butuh >=140px agar judulnya tidak menabrak kolom sebelah. */
  const cols = [
    { l: 'Nama Lengkap', w: 200 },
    { l: 'NIP', w: 148 },
    { l: 'Jabatan', w: 170 },
    { l: 'Pangkat/Golongan', w: 132 },
    { l: 'No. WhatsApp', w: 128 },
    { l: 'Status Kepegawaian', w: 140 },
    { l: 'Status Akun', w: 140 },
    { l: 'Aksi', w: 70, align: 'right' }
  ];
  /* 200+148+170+132+128+140+140+70 = 1128 */

  /* Status kepegawaian memakai nilai contoh yang netral. Daftar pilihannya nanti diatur
     di konfigurasi, bukan ditulis di kode (keputusan 25 November 2026). */
  const rows = [
    ['Pegawai Contoh 1', '198501 202001 1 001', 'Administrator Sistem', 'III/a', '0812-0000-0001', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 2', '198702 202012 1 002', 'Pengelola Persuratan', 'III/b', '0812-0000-0002', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 3', '199003 202101 1 003', 'Analis Kepegawaian', 'III/a', '0812-0000-0003', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 4', '199205 202203 1 004', 'Staf Administrasi', 'II/c', '0812-0000-0004', 'Kontrak', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 5', '198811 201901 2 005', 'Bendahara Pengeluaran', 'III/c', '0812-0000-0005', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 6', '199507 202301 1 006', 'Staf Teknis', 'II/b', '0812-0000-0006', 'Kontrak', tag('Belum Ada Akun', 'neutral'), act()],
    ['Pegawai Contoh 7', '199109 202002 1 007', 'Arsiparis', 'III/a', '0812-0000-0007', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 8', '198004 200501 1 008', 'Kepala Bidang', 'IV/a', '0812-0000-0008', 'Tetap', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 9', '199311 202103 1 009', 'Staf Persuratan', 'II/c', '0812-0000-0009', 'Kontrak', tag('Aktif', 'ok'), act()],
    ['Pegawai Contoh 10', '199612 202401 1 010', 'Staf Magang', '-', '0812-0000-0010', 'Kontrak', tag('Nonaktif', 'neutral'), act()]
  ].map(r => r.map((v, i) => (typeof v === 'string'
    ? { v, style: 'bodySm', color: i === 1 ? T.muted : T.text }
    : v)));

  dataTable(content, {
    name: 'Tabel Pegawai', cols, rows, total: 37,
    searchPlaceholder: 'Cari nama atau NIP',
    filterFields: FILTER_FIELDS.pegawai, activeFilters: filterOpen ? 1 : 0, filterOpen
  });

  return content;
}

/* ============================================ 08 · Detail Pegawai */
export function pegawaiDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '08 · Detail Pegawai', crumb: crumbText(['Daftar Pegawai', 'Detail']), active: 'pegawai'
  });

  pageHead(content, 'Pegawai Contoh 3', null, { action: { label: 'Ubah Data', icon: 'pencil' } });

  /* Empat kartu sesuai UI_UX 5.7, label kiri 180px muted. Dua kolom agar tidak memanjang. */
  const grid = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailGrid' });
  const colA = frame(grid, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Kiri' });
  const colB = frame(grid, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Kanan' });
  setP([colA], { sizingV: 'hug' });
  setP([colB], { sizingV: 'hug' });

  const detail = { valueW: 260 };
  infoCard(colA, 'Identitas Pegawai', [
    ['Nama Lengkap', 'Pegawai Contoh 3'],
    ['NIP', '199003 202101 1 003'],
    ['Tempat Lahir', 'Kota Contoh'],
    ['Tanggal Lahir', '12 Maret 1990'],
    ['Jenis Kelamin', 'Laki-laki']
  ], detail);

  infoCard(colA, 'Informasi Kontak', [
    ['Nomor Telepon', '0812-0000-0003'],
    ['Nomor WhatsApp', '0812-0000-0003'],
    ['Email', 'pegawai.contoh3@contoh.go.id']
  ], detail);

  infoCard(colB, 'Informasi Kepegawaian', [
    ['Jabatan', 'Analis Kepegawaian'],
    ['Pangkat', 'Penata Muda'],
    ['Golongan', 'III/a'],
    ['Unit Kerja', 'Sekretariat'],
    ['Status Kepegawaian', 'Tetap']
  ], detail);

  infoCard(colB, 'Informasi Akun', [
    ['Username', 'pegawai.contoh3'],
    ['Role', 'Staf'],
    ['Status Akun', 'Aktif', 'ok']
  ], detail);

  return content;
}

/* ============================================ 09 · Tambah Pegawai */
export function pegawaiTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '09 · Tambah Pegawai',
    crumb: crumbText(['Daftar Pegawai', 'Tambah']), active: 'pegawai'
  });

  pageHead(content, 'Tambah Pegawai');

  /* Kartu form memakai gap 12px, bukan 16px: dengan 6 baris field + kotak akun + tombol,
     gap 16px membuat tombol Simpan terpotong di bawah layar 900px. */
  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Form Pegawai'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Pegawai', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  const row1 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row1, { label: 'Nama Lengkap', placeholder: 'Nama lengkap pegawai', required: true });
  field(row1, { label: 'NIP', placeholder: '18 digit tanpa spasi', required: true });

  const row2 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row2, { label: 'Tempat Lahir', placeholder: 'Kota kelahiran' });
  field(row2, { label: 'Tanggal Lahir', placeholder: 'DD MMMM YYYY' });

  const row3 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  selectField(row3, { label: 'Jenis Kelamin', placeholder: 'Pilih', wide: false });
  field(row3, { label: 'Nomor WhatsApp', placeholder: '08xx-xxxx-xxxx', required: true });

  const row4 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row4, { label: 'Jabatan', placeholder: 'Nama jabatan', required: true });
  field(row4, { label: 'Pangkat', placeholder: 'Contoh: Penata Muda' });

  const row5 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row5, { label: 'Golongan', placeholder: 'Contoh: III/a' });
  field(row5, { label: 'Unit Kerja', placeholder: 'Nama unit kerja' });

  const row6 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  selectField(row6, { label: 'Status Kepegawaian', placeholder: 'Pilih', required: true });
  field(row6, { label: 'Email', placeholder: 'nama@instansi.go.id' });

  /* Hubungan akun (PRD 5.2.D): dua pilihan, hanya untuk yang berhak. */
  const account = frame(card, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'Hubungan Akun'
  });
  setP([account], { sizingV: 'hug' });
  txt(account, 'Akun Aplikasi', 'h3', T.text);
  paragraph(account,
    'Data pegawai tidak harus memiliki akun login. Pilih salah satu bila akun diperlukan.',
    'helper', T.muted, 808);

  const opts = frame(account, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 16 });
  setP([opts], { sizingV: 'hug' });
  [['Buat akun baru', true], ['Hubungkan dengan akun', false], ['Tanpa akun', false]].forEach(([label, chosen]) => {
    const opt = frame(opts, { w: 1, h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center', name: `opsi/${label}` });
    setP([opt], { sizingH: 'hug' });
    const box = frame(opt, { w: 16, h: 16, layout: 'horizontal', fill: chosen ? T.primary : T.surface, stroke: chosen ? undefined : T.borderStrong, radius: 4, name: 'radio' });
    txt(opt, label, 'body', T.text);
  });

  const actions = frame(card, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan');

  return content;
}

/* ================================================== 02 · Dashboard Atasan */
export function dashboardAtasan({ x = 0, y = 1180 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '02 · Dashboard, Atasan', crumb: 'Dashboard', active: 'dashboard',
    user: { name: 'Pegawai Contoh 8', role: 'Atasan' }, pengguna: false
  });

  pageHead(content, 'Dashboard', 'Data per 24 November 2026');

  statRow(content, [
    ['Surat Masuk', '128'],
    ['Disposisi belum selesai', '9'],
    ['Mendekati tenggat', '3'],
    ['Surat Keluar', '96']
  ]);

  const row1 = frame(content, { w: 'fill', h: 346, layout: 'horizontal', gap: 16, name: 'Baris 1' });

  dataPanel(row1, {
    name: 'Surat masuk terbaru',
    width: 520,
    cols: [
      { l: 'No. Agenda', w: 84 },
      { l: 'Asal Surat', w: 124 },
      { l: 'Perihal', w: 160 },
      { l: 'Tgl. Diterima', w: 128 }
    ],
    rows: [
      ['0148', 'Instansi Contoh 1', 'Undangan Rapat Koordinasi Program', '22 November 2026'],
      ['0147', 'Instansi Contoh 2', 'Permintaan Data Kepegawaian', '21 November 2026'],
      ['0146', 'Instansi Contoh 3', 'Penyampaian Laporan Triwulan III', '20 November 2026'],
      ['0145', 'Instansi Contoh 1', 'Undangan Sosialisasi Kebijakan', '19 November 2026'],
      ['0144', 'Instansi Contoh 4', 'Permohonan Narasumber Kegiatan', '18 November 2026']
    ].map(r => [
      { v: r[0], style: 'helper', color: T.muted },
      { v: r[1], style: 'helper' },
      { v: r[2], style: 'helper' },
      { v: r[3], style: 'helper' }
    ]),
    foot: 'Menampilkan 1-5 dari 128 data'
  });

  dataPanel(row1, {
    name: 'Disposisi belum ditindaklanjuti',
    width: 'fill',
    cols: [
      { l: 'Perihal', w: 204 },
      { l: 'Penerima', w: 148 },
      { l: 'Tenggat', w: 140 },
      { l: 'Status', w: 88 }
    ],
    rows: [
      ['Undangan Rapat Koordinasi Program', 'Pegawai Contoh 3', late('23 November 2026'), tag('Menunggu', 'warn')],
      ['Permintaan Data Kepegawaian', 'Pegawai Contoh 2', near('25 November 2026'), tag('Diproses', 'info')],
      ['Penyampaian Laporan Triwulan III', 'Pegawai Contoh 4', near('26 November 2026'), tag('Menunggu', 'warn')],
      ['Undangan Sosialisasi Kebijakan', 'Pegawai Contoh 3', near('27 November 2026'), tag('Menunggu', 'warn')],
      ['Permohonan Narasumber Kegiatan', 'Pegawai Contoh 2', due('05 Desember 2026'), tag('Diproses', 'info')]
    ],
    foot: 'Menampilkan 1-5 dari 9 data'
  });

  dataPanel(content, {
    name: 'Mendekati tenggat',
    width: 'fill',
    cols: [
      { l: 'Perihal', w: 420 },
      { l: 'Pemberi', w: 200 },
      { l: 'Penerima', w: 180 },
      { l: 'Tenggat', w: 220 },
      { l: 'Status', w: 100 }
    ],
    rows: [
      ['Permintaan Data Kepegawaian', 'Pegawai Contoh 8', 'Pegawai Contoh 2', near('25 November 2026'), tag('Diproses', 'info')],
      ['Penyampaian Laporan Triwulan III', 'Pegawai Contoh 8', 'Pegawai Contoh 4', near('26 November 2026'), tag('Menunggu', 'warn')],
      ['Undangan Sosialisasi Kebijakan', 'Pegawai Contoh 8', 'Pegawai Contoh 3', near('27 November 2026'), tag('Menunggu', 'warn')]
    ],
    foot: 'Menampilkan 1-3 dari 3 data'
  });

  return screen;
}

/* ==================================================== 03 · Dashboard Staf */
export function dashboardStaf({ x = 1520, y = 1180 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '03 · Dashboard, Staf', crumb: 'Dashboard', active: 'dashboard',
    user: { name: 'Pegawai Contoh 9', role: 'Staf' }, pengguna: false
  });

  pageHead(content, 'Dashboard', 'Data per 24 November 2026');

  statRow(content, [
    ['Disposisi diterima', '18'],
    ['Belum dikerjakan', '4'],
    ['Sedang diproses', '2'],
    ['Mendekati tenggat', '3']
  ]);

  dataPanel(content, {
    name: 'Disposisi saya',
    width: 'fill',
    cols: [
      { l: 'Surat Masuk', w: 120 },
      { l: 'Perihal', w: 400 },
      { l: 'Pemberi', w: 160 },
      { l: 'Tgl. Disposisi', w: 152 },
      { l: 'Tenggat', w: 176 },
      { l: 'Status', w: 112 }
    ],
    rows: [
      ['0148', 'Undangan Rapat Koordinasi Program', 'Pegawai Contoh 8', '22 November 2026', late('23 November 2026'), tag('Menunggu', 'warn')],
      ['0147', 'Permintaan Data Kepegawaian', 'Pegawai Contoh 8', '21 November 2026', near('25 November 2026'), tag('Diproses', 'info')],
      ['0146', 'Penyampaian Laporan Triwulan III', 'Pegawai Contoh 8', '21 November 2026', near('26 November 2026'), tag('Menunggu', 'warn')],
      ['0145', 'Undangan Sosialisasi Kebijakan', 'Pegawai Contoh 8', '22 November 2026', near('27 November 2026'), tag('Diproses', 'info')],
      ['0144', 'Permohonan Narasumber Kegiatan', 'Pegawai Contoh 8', '22 November 2026', due('05 Desember 2026'), tag('Menunggu', 'warn')],
      ['0143', 'Pemberitahuan Perubahan Jadwal', 'Pegawai Contoh 8', '23 November 2026', due('08 Desember 2026'), tag('Selesai', 'ok')],
      ['0142', 'Permintaan Rekapitulasi Kehadiran', 'Pegawai Contoh 8', '23 November 2026', due('12 Desember 2026'), tag('Menunggu', 'warn')],
      ['0141', 'Undangan Rapat Evaluasi Anggaran', 'Pegawai Contoh 8', '24 November 2026', due('15 Desember 2026'), tag('Dibatalkan', 'neutral')]
    ].map(r => [
      { v: r[0], style: 'helper', color: T.muted },
      { v: r[1] },
      { v: r[2] },
      { v: r[3], style: 'helper' },
      r[4],
      r[5]
    ]),
    foot: 'Menampilkan 1-8 dari 18 data'
  });

  return screen;
}

/* ========================================== 10 · Disposisi: berikan */
/* Halaman form, bukan modal (UI_UX 5.4, WORKFLOW A5): form di kiri, pratinjau surat di
   kanan, supaya atasan tetap melihat konteks surat saat mengisi disposisi. */
export function disposisiBerikan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '10 · Disposisi, Berikan',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Detail', 'Berikan Disposisi']), active: 'masuk'
  });

  pageHead(content, 'Berikan Disposisi');

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'FormBody' });

  const left = frame(body, { w: 640, h: 'hug', layout: 'vertical', name: 'Kolom Form' });
  setP([left], { sizingV: 'hug' });

  const card = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Disposisi'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Disposisi', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Surat hanya baca, ditampilkan sebagai nomor + perihal (UI_UX 5.4). Di desktop
     keduanya muat dalam satu baris; versi ponsel memecahnya menjadi dua field karena
     ruang inputnya hanya 270px. */
  field(card, {
    label: 'Surat', value: '100/9/11/2026 (Undangan Rapat Koordinasi Program)',
    readOnly: true, wide: true
  });

  /* Pegawai penerima dipilih dari modul Daftar Pegawai, bukan diketik manual
     (WORKFLOW C3). Satu penerima per disposisi (UI_UX 5.4). */
  selectField(card, {
    label: 'Pegawai Penerima', value: 'Pegawai Contoh 3 (Analis Kepegawaian)', required: true
  });
  paragraph(card, 'Dapat dicari berdasarkan nama atau NIP.', 'helper', T.muted, 'fill');

  textArea(card, {
    label: 'Isi Instruksi', required: true, rows: 4,
    value: 'Mohon ditindaklanjuti sesuai jadwal yang tercantum pada surat, dan laporkan hasilnya setelah rapat selesai.'
  });

  /* Tenggat opsional (PRD 4.2.B.4), daftar pilihan tanggal mengikuti UI_UX 4.2. */
  field(card, { label: 'Tenggat Waktu', value: '28 November 2026' });

  /* Pemberi otomatis dari akun yang sedang login (UI_UX 5.4, WORKFLOW 1.1). */
  field(card, { label: 'Pemberi Disposisi', value: 'Pegawai Contoh 8 (Atasan)', readOnly: true, wide: true });

  alertBox(card, {
    tone: 'info',
    message: 'Pegawai penerima akan menerima pemberitahuan melalui WhatsApp. Disposisi tetap tersimpan meskipun pengiriman pesan gagal.'
  });

  const actions = frame(card, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan Disposisi');

  documentCard(body);

  return content;
}

/* ============================================ 11 · Disposisi: daftar */
export function disposisiDaftar({ x = 0, y = 0, filterOpen = false, name = '11 · Disposisi, Daftar' } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: crumbText(['E-Surat', 'Disposisi']), active: 'disposisi'
  });

  pageHead(content, 'Disposisi', 'Data per 24 November 2026');

  /* Kolom persis PRD 4.4.A. Total 1128px (lihat TABLE_INNER_W).
     Tenggat 132px karena tanggal "23 November 2026" butuh 132px pada 12px. */
  const cols = [
    { l: 'Surat Masuk', w: 88 },
    { l: 'Perihal', w: 190 },
    { l: 'Tgl. Disposisi', w: 124 },
    { l: 'Pemberi', w: 132 },
    { l: 'Penerima', w: 132 },
    { l: 'Instruksi', w: 140 },
    { l: 'Tenggat', w: 132 },
    { l: 'Status', w: 100 },
    { l: 'Aksi', w: 90, align: 'right' }
  ];
  /* 88+190+124+132+132+140+132+100+90 = 1128 */

  const rows = [
    ['0148', 'Undangan Rapat Koordinasi Program', '22 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 3', 'Hadiri dan siapkan bahan paparan', late('23 November 2026'), tag('Menunggu', 'warn'), act()],
    ['0147', 'Permintaan Data Kepegawaian', '21 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 2', 'Kumpulkan data kepegawaian terbaru', near('25 November 2026'), tag('Diproses', 'info'), act()],
    ['0146', 'Penyampaian Laporan Triwulan III', '21 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 4', 'Periksa kelengkapan laporan', near('26 November 2026'), tag('Menunggu', 'warn'), act()],
    ['0145', 'Undangan Sosialisasi Kebijakan', '22 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 3', 'Koordinasikan kehadiran peserta', near('27 November 2026'), tag('Diproses', 'info'), act()],
    ['0144', 'Permohonan Narasumber Kegiatan', '22 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 2', 'Siapkan surat balasan permohonan', due('05 Desember 2026'), tag('Menunggu', 'warn'), act()],
    ['0143', 'Pemberitahuan Perubahan Jadwal', '23 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 5', 'Sesuaikan jadwal kegiatan internal', due('08 Desember 2026'), tag('Selesai', 'ok'), act()],
    ['0142', 'Permintaan Rekapitulasi Kehadiran', '23 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 4', 'Susun rekapitulasi kehadiran bulan ini', due('12 Desember 2026'), tag('Selesai', 'ok'), act()],
    ['0141', 'Undangan Rapat Evaluasi Anggaran', '24 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 6', 'Hadiri rapat evaluasi anggaran', due('15 Desember 2026'), tag('Dibatalkan', 'neutral'), act()],
    ['0140', 'Permintaan Konfirmasi Data Aset', '24 November 2026', 'Pegawai Contoh 8', 'Pegawai Contoh 7', 'Konfirmasi data aset ke bagian umum', due('18 Desember 2026'), tag('Menunggu', 'warn'), act()],
    ['0139', 'Undangan Rapat Pimpinan Bulanan', '24 November 2026', 'Pegawai Contoh 1', 'Pegawai Contoh 3', 'Hadiri rapat pimpinan bulanan', due('22 Desember 2026'), tag('Diproses', 'info'), act()]
  ].map(r => [
    { v: r[0], style: 'helper', color: T.muted },
    { v: r[1], maxLines: 2 },
    { v: r[2], style: 'helper' },
    { v: r[3] },
    { v: r[4] },
    { v: r[5], style: 'bodySm', maxLines: 2 },
    r[6],
    r[7],
    r[8]
  ]);

  dataTable(content, {
    name: 'Tabel Disposisi', cols, rows, total: 42,
    searchPlaceholder: 'Cari perihal, pemberi, atau penerima',
    filterFields: FILTER_FIELDS.disposisi, activeFilters: filterOpen ? 2 : 0, filterOpen
  });

  return content;
}

/* ============================================ 12 · Disposisi: detail */
export function disposisiDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '12 · Disposisi, Detail',
    crumb: crumbText(['E-Surat', 'Disposisi', 'Detail']), active: 'disposisi'
  });

  /* Kontrol pembaruan status: dropdown status + tombol Perbarui (UI_UX 5.5).
     Hanya bagi yang berhak; tombol yang tidak berhak tidak ditampilkan (UI_UX 10.5). */
  const head = frame(content, { w: 'fill', h: 40, layout: 'horizontal', crossAlign: 'center', gap: 8, name: 'PageHeader' });
  txt(head, 'Disposisi', 'h1', T.text);
  frame(head, { w: 'fill', h: 1 });
  inlineSelect(head, 'Menunggu');
  button(head, 'Perbarui');

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailBody' });

  /* Kiri: informasi, riwayat status, status pengiriman WhatsApp (UI_UX 5.5). */
  const left = frame(body, { w: 448, h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Informasi' });

  const info = infoCard(left, 'Informasi Disposisi', [
    ['Surat Masuk', '0148'],
    ['Perihal', 'Undangan Rapat Koordinasi Program'],
    ['Pemberi', 'Pegawai Contoh 8'],
    ['Penerima', 'Pegawai Contoh 3'],
    ['Tanggal Disposisi', '22 November 2026'],
    ['Tenggat Waktu', '23 November 2026', { color: T.danFg }],
    ['Status', 'Menunggu', 'warn']
  ], { labelW: 128, gap: 8 });

  /* Instruksi panjang ditaruh sebagai paragraf, bukan baris label-nilai. */
  const instrRow = frame(info, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
  setP([instrRow], { sizingV: 'hug' });
  txt(instrRow, 'Instruksi', 'label', T.muted);
  paragraph(instrRow, 'Hadiri rapat koordinasi program dan siapkan bahan paparan sesuai jadwal pada surat.',
    'body', T.text, 'fill');

  /* Riwayat status: garis waktu vertikal sederhana (status, siapa, kapan). Tinggi 'hug',
     bukan 'fill': dengan 'fill' kartu ini diperas di bawah tinggi isinya dan barisnya
     terpotong. Kartu terakhir di kolom yang mengisi sisa ruang. */
  const hist = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 0,
    fill: T.surface, stroke: T.border, radius: 4, clip: true, name: 'Riwayat Status'
  });
  setP([hist], { sizingV: 'hug' });
  const hh = frame(hist, { w: 'fill', h: 40, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([hh], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hh, 'Riwayat Status', 'h3', T.text);

  const histBody = frame(hist, { w: 'fill', h: 'hug', layout: 'vertical', pad: [8, 16, 8, 16], name: 'tbody' });
  setP([histBody], { sizingV: 'hug' });
  const entries = [
    ['Menunggu', 'Pegawai Contoh 8', '22 November 2026, 14.30 WIB', 'warn'],
    ['Diproses', 'Pegawai Contoh 3', '22 November 2026, 15.10 WIB', 'info'],
    ['Menunggu', 'Pegawai Contoh 8', '23 November 2026, 09.05 WIB', 'warn']
  ];
  entries.forEach(([status, who, when, tone], i) => {
    const row = frame(histBody, { w: 'fill', h: 44, layout: 'horizontal', gap: 12, crossAlign: 'min', name: 'riwayat-row' });
    /* Kolom penanda: titik status dan garis penghubung, bukan hiasan. */
    const mark = frame(row, { w: 16, h: 44, layout: 'vertical', crossAlign: 'center', name: 'penanda' });
    if (i < entries.length - 1) {
      rect(mark, { w: 1, h: 32, fill: T.border, x: 7.5, y: 20, absolute: true, name: 'garis' });
    }
    rect(mark, { w: 8, h: 8, fill: {
      warn: T.warnBorder, info: T.infoBorder, ok: T.okBorder, neutral: T.neutralBorder
    }[tone], radius: 4, x: 4, y: 8, absolute: true, name: 'titik' });
    const col = frame(row, { w: 'fill', h: 'hug', layout: 'vertical', gap: 2 });
    setP([col], { sizingV: 'hug' });
    const top = frame(col, { w: 'fill', h: 20, layout: 'horizontal', gap: 8, crossAlign: 'center' });
    badge(top, status, tone);
    frame(top, { w: 'fill', h: 1 });
    txt(top, who, 'helper', T.muted);
    txt(col, when, 'helper', T.muted, num());
  });

  /* Status pengiriman WhatsApp (UI_UX 4.4, 5.5). Kegagalan kirim tidak menghapus
     disposisi, jadi statusnya selalu terlihat dan ada mekanisme Kirim Ulang
     (WORKFLOW A6). */
  infoCard(left, 'Status Pengiriman WhatsApp', [
    ['Status', 'Gagal', 'dan'],
    ['Waktu Kirim', '22 November 2026, 14.31 WIB'],
    ['Nomor Tujuan', '0812-0000-0003']
  ], { labelW: 148, gap: 8, action: { label: 'Kirim Ulang', icon: 'send' } });

  /* Kanan: surat masuk terkait dan pratinjau dokumen (UI_UX 5.5). */
  const right = frame(body, { w: 'fill', h: 'fill', layout: 'vertical', gap: 16, name: 'Kolom Dokumen' });

  infoCard(right, 'Surat Masuk Terkait', [
    ['Nomor Agenda', '0148'],
    ['Nomor Surat', '100/9/11/2026'],
    ['Asal Surat', 'Instansi Contoh 1'],
    ['Tanggal Diterima', '22 November 2026']
  ], { labelW: 148 });

  documentCard(right);

  return content;
}


/* ========================================= 13 · Surat Keluar: daftar */
/* Alur baru (keputusan 29 November 2026): nomor dialokasikan lebih dulu, dokumen dibuat
   dan ditandatangani di luar aplikasi, lalu pencatatan dilengkapi. Karena itu daftar
   memuat surat berstatus Dialokasikan yang belum punya dokumen. */
export function suratKeluarDaftar({ x = 0, y = 0, filterOpen = false, name = '13 · Surat Keluar, Daftar' } = {}) {
  const { content } = screenShell({
    x, y, name,
    crumb: crumbText(['E-Surat', 'Surat Keluar']), active: 'keluar'
  });

  /* Aksi utama memakai istilah alur: nomor diambil lebih dulu, bukan surat langsung
     dicatat. Semua role boleh memakai selama punya permission (keputusan 29 November 2026). */
  pageHead(content, 'Surat Keluar', null, { action: { label: 'Buat Nomor Surat', icon: 'plus' } });

  /* Kolom persis PRD 4.3.D.1. Total 1128px (lihat TABLE_INNER_W). */
  const cols = [
    { l: 'Nomor Surat', w: 132 },
    { l: 'Tgl. Surat', w: 128 },
    { l: 'Perihal', w: 212 },
    { l: 'Tujuan', w: 146 },
    { l: 'Jenis', w: 108 },
    { l: 'Dicatat Oleh', w: 128 },
    { l: 'Status', w: 108 },
    { l: 'Dokumen', w: 86 },
    { l: 'Aksi', w: 80, align: 'right' }
  ];
  /* 132+128+212+146+108+128+108+86+80 = 1128 */

  /* Kolom Dokumen berisi keadaan berkas, bukan tautan: tautan sudah ada di kolom Aksi.
     "Belum ada" memakai warna muted karena memang belum ada yang bisa dibuka. */
  const docCell = (label) => (label === 'PDF'
    ? { v: 'PDF', style: 'label', color: T.primary }
    : { v: 'Belum ada', style: 'helper', color: T.muted });

  /* Tiga status dari spesifikasi modul: Dialokasikan, Tercatat, Dibatalkan.
     Status ini menggambarkan kondisi administrasi, bukan persetujuan. */
  const rows = [
    ['100/5/11/2026', '24 November 2026', 'Permohonan Data Kepegawaian', 'Instansi Contoh 1', 'Permohonan', 'Pegawai Contoh 1', tag('Dialokasikan', 'warn'), { dok: 'Belum ada' }, act()],
    ['100/4/11/2026', '24 November 2026', 'Undangan Rapat Koordinasi', 'Instansi Contoh 2', 'Undangan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/3/11/2026', '22 November 2026', 'Penyampaian Laporan Triwulan III', 'Instansi Contoh 3', 'Laporan', 'Pegawai Contoh 2', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/2/11/2026', '20 November 2026', 'Undangan Sosialisasi Kebijakan', 'Instansi Contoh 4', 'Undangan', 'Pegawai Contoh 3', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/1/11/2026', '18 November 2026', 'Pemberitahuan Perubahan Jadwal', 'Instansi Contoh 1', 'Pemberitahuan', 'Pegawai Contoh 1', tag('Dibatalkan', 'neutral'), { dok: 'Belum ada' }, act()],
    ['100/6/10/2026', '28 Oktober 2026', 'Permintaan Konfirmasi Data Aset', 'Instansi Contoh 5', 'Permohonan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/5/10/2026', '27 Oktober 2026', 'Permohonan Narasumber Kegiatan', 'Instansi Contoh 2', 'Permohonan', 'Pegawai Contoh 2', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/4/10/2026', '24 Oktober 2026', 'Undangan Rapat Evaluasi Anggaran', 'Instansi Contoh 3', 'Undangan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/3/10/2026', '20 Oktober 2026', 'Permintaan Rekapitulasi Kehadiran', 'Instansi Contoh 6', 'Permohonan', 'Pegawai Contoh 3', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/2/10/2026', '14 Oktober 2026', 'Undangan Rapat Pimpinan Bulanan', 'Instansi Contoh 1', 'Undangan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()]
  ].map(r => r.map((v, i) => {
    if (v && typeof v === 'object' && 'dok' in v) return docCell(v.dok);
    if (typeof v !== 'string') return v;
    if (i === 0) return { v, style: 'bodySm' };
    if (i === 1) return { v, style: 'helper' };
    return { v, style: 'bodySm' };
  }));

  dataTable(content, {
    name: 'Tabel Surat Keluar', cols, rows, total: 96,
    searchPlaceholder: 'Cari nomor surat atau perihal',
    filterFields: FILTER_FIELDS.keluar, activeFilters: filterOpen ? 1 : 0, filterOpen
  });

  return content;
}

/* ======================================= 14 · Surat Keluar: buat nomor */
/* Langkah 1 sampai 4 alur: tanggal surat dan perihal diisi lebih dulu, periode penomoran
   mengikuti TANGGAL SURAT, bukan tanggal pengambilan nomor (spesifikasi bagian 4).
   Layar ini menggambarkan keadaan SEBELUM nomor diambil: belum ada nomor yang ditampilkan,
   supaya tidak terbaca seolah nomor sudah terbit. */
export function suratKeluarBuatNomor({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '14 · Surat Keluar, Buat Nomor',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Buat Nomor']), active: 'keluar'
  });

  pageHead(content, 'Buat Nomor Surat');

  const body = frame(content, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 16, name: 'FormBody' });
  setP([body], { sizingV: 'hug' });

  const left = frame(body, { w: 640, h: 'hug', layout: 'vertical', name: 'Kolom Form' });
  setP([left], { sizingV: 'hug' });

  const card = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Buat Nomor'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Awal', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Tanggal surat menentukan periode. Ditulis sebagai dua field sejajar supaya
     konsekuensinya terbaca sebelum menekan Ambil Nomor. */
  const row1 = frame(card, { w: 'fill', h: 84, layout: 'horizontal', gap: 16 });
  field(row1, {
    label: 'Tanggal Surat', value: '24 November 2026', required: true,
    hint: 'Tanggal yang akan tercantum pada surat.'
  });
  field(row1, {
    label: 'Periode Nomor', value: 'November 2026', readOnly: true,
    hint: 'Diambil dari tanggal surat, bukan tanggal hari ini.'
  });

  field(card, {
    label: 'Perihal Surat', value: 'Undangan Rapat Koordinasi', required: true, wide: true
  });

  alertBox(card, {
    tone: 'info',
    message: 'Nomor diberikan sebelum dokumen surat dibuat. Pembuatan dan penandatanganan surat tetap dilakukan di luar aplikasi.'
  });

  const actions = frame(card, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Ambil Nomor');

  /* Kolom kanan menjelaskan apa yang akan terjadi, bukan menampilkan nomor. */
  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Penjelasan' });
  setP([right], { sizingV: 'hug' });

  const info = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Cara Kerja Penomoran'
  });
  setP([info], { sizingV: 'hug' });
  txt(info, 'Cara Kerja Penomoran', 'h3', T.text);
  hline(info);

  infoCard(info, 'Periode', [
    ['Kode TAPEM', '100'],
    ['Bulan dan tahun', 'Dari tanggal surat'],
    ['Nomor urut', 'Mulai dari 1, direset tiap bulan'],
    ['Format', '100/1/11/2026']
  ], { labelW: 148, gap: 8 });

  const steps = frame(info, { w: 'fill', h: 'hug', layout: 'vertical', gap: 8, name: 'Langkah' });
  setP([steps], { sizingV: 'hug' });
  txt(steps, 'Urutan kerja', 'label', T.text);
  [
    'Isi tanggal surat dan perihal, lalu ambil nomor.',
    'Nomor langsung dialokasikan dan tidak dapat digunakan kembali.',
    'Buat dan tandatangani surat di luar aplikasi.',
    'Kembali ke Dashboard TAPEM untuk melengkapi data dan mengunggah PDF final.'
  ].forEach((line, i) => {
    const row = frame(steps, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8, crossAlign: 'min' });
    setP([row], { sizingV: 'hug' });
    txt(row, `${i + 1}.`, 'bodySm', T.muted, num());
    paragraph(row, line, 'bodySm', T.text, 'fill');
  });

  return content;
}

/* ============================= 15 · Surat Keluar: nomor dialokasikan */
/* Keadaan SESUDAH nomor diambil (langkah 5 sampai 6): nomor tampil dan dapat disalin,
   tanggal dan nomor terkunci. Bila tanggal surat salah, nomor dibatalkan lalu diambil
   nomor baru (spesifikasi bagian 4, Pembatalan Nomor). */
export function suratKeluarNomorDialokasikan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '15 · Surat Keluar, Nomor Dialokasikan',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Buat Nomor']), active: 'keluar'
  });

  pageHead(content, 'Nomor Surat Dialokasikan');

  const body = frame(content, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 16, name: 'FormBody' });
  setP([body], { sizingV: 'hug' });

  const left = frame(body, { w: 640, h: 'hug', layout: 'vertical', name: 'Kolom Nomor' });
  setP([left], { sizingV: 'hug' });

  const numberCard = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Nomor Surat'
  });
  setP([numberCard], { sizingV: 'hug' });

  txt(numberCard, 'Nomor Surat', 'h3', T.text);
  hline(numberCard);

  /* Nomor adalah hasil utama layar ini, jadi ditampilkan paling besar (UI_UX 2.2:
     satu-satunya tempat numLg dipakai di luar kartu ringkasan). */
  const box = frame(numberCard, {
    w: 'fill', h: 64, layout: 'horizontal', gap: 12, pad: [0, 16, 0, 16], crossAlign: 'center',
    fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'kotak-nomor'
  });
  txt(box, '100/5/11/2026', 'numLg', T.text, num());
  frame(box, { w: 'fill', h: 1 });
  button(box, 'Salin Nomor', { variant: 'secondary' });

  alertBox(numberCard, {
    tone: 'warn',
    message: 'Nomor sudah dialokasikan dan tidak dapat digunakan kembali, termasuk bila surat batal dibuat.'
  });

  /* Tanggal dan perihal terkunci setelah nomor terbit, karena periode ikut terkunci. */
  const locked = infoCard(numberCard, 'Data Terkunci', [
    ['Tanggal Surat', '24 November 2026'],
    ['Periode', 'November 2026'],
    ['Perihal', 'Undangan Rapat Koordinasi'],
    ['Status', 'Dialokasikan', 'warn']
  ], { labelW: 132, gap: 8 });

  paragraph(numberCard,
    'Bila tanggal surat ternyata salah, batalkan nomor ini lalu ambil nomor baru dengan tanggal yang benar.',
    'helper', T.muted, 'fill');

  const actions = frame(numberCard, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Lihat Daftar', { variant: 'secondary' });
  button(actions, 'Lengkapi Pencatatan');

  /* Kolom kanan: langkah berikutnya di luar aplikasi, tetap terlihat sebagai pengingat. */
  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Penjelasan' });
  setP([right], { sizingV: 'hug' });

  const info = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Langkah Berikutnya'
  });
  setP([info], { sizingV: 'hug' });
  txt(info, 'Langkah Berikutnya', 'h3', T.text);
  hline(info);

  [
    'Buat dokumen surat di aplikasi lain, misalnya Microsoft Word.',
    'Periksa dan tandatangani surat sesuai prosedur administrasi.',
    'Buka Detail Surat Keluar, lengkapi data, dan unggah PDF final.',
    'Setelah tersimpan, status berubah menjadi Tercatat.'
  ].forEach((line, i) => {
    const row = frame(info, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8, crossAlign: 'min' });
    setP([row], { sizingV: 'hug' });
    txt(row, `${i + 1}.`, 'bodySm', T.muted, num());
    paragraph(row, line, 'bodySm', T.text, 'fill');
  });

  return content;
}

/* =================================== 16 · Surat Keluar: lengkapi pencatatan */
/* Langkah 9 alur: setelah dokumen bertanda tangan, metadata dilengkapi dan PDF final
   diunggah. Status berubah dari Dialokasikan menjadi Tercatat. */
export function suratKeluarLengkapi({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '16 · Surat Keluar, Lengkapi',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Detail', 'Lengkapi Pencatatan']), active: 'keluar'
  });

  pageHead(content, 'Lengkapi Pencatatan Surat');

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'FormBody' });

  const left = frame(body, { w: 760, h: 'hug', layout: 'vertical', name: 'Kolom Data' });
  setP([left], { sizingV: 'hug' });

  const card = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Nomor dan tanggal terkunci: mengubah tanggal berarti membatalkan nomor lalu
     mengambil nomor baru (spesifikasi bagian 4, Pembatalan Nomor). */
  const row1 = frame(card, { w: 'fill', h: 84, layout: 'horizontal', gap: 16 });
  field(row1, {
    label: 'Nomor Surat', value: '100/4/11/2026', readOnly: true,
    hint: 'Sudah dialokasikan. Nomor tidak dapat diubah.'
  });
  field(row1, {
    label: 'Tanggal Surat', value: '24 November 2026', readOnly: true,
    hint: 'Bila tanggal salah, batalkan nomor lalu ambil nomor baru.'
  });

  const row2 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row2, { label: 'Perihal', value: 'Undangan Rapat Koordinasi', required: true });
  field(row2, { label: 'Tujuan', placeholder: 'Instansi atau pihak penerima', required: true });

  const row3 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  selectField(row3, { label: 'Jenis Surat', value: 'Undangan', required: true, wide: false });
  field(row3, { label: 'Dicatat Oleh', value: 'Pegawai Contoh 1', readOnly: true });

  textArea(card, { label: 'Keterangan', placeholder: 'Informasi tambahan jika diperlukan' });

  const actions = frame(card, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan Pencatatan');

  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Dokumen' });
  setP([right], { sizingV: 'hug' });

  const docCard = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Final', 'h3', T.text);
  fileUpload(docCard, {
    label: 'File Surat', required: true,
    fileName: 'surat-undangan-rapat.pdf', fileMeta: 'PDF · 312 KB'
  });
  paragraph(docCard, 'Unggah PDF yang sudah ditandatangani. Setelah disimpan, status surat berubah menjadi Tercatat.',
    'helper', T.muted, 'fill');

  alertBox(docCard, {
    tone: 'info',
    message: 'Tidak diperlukan persetujuan atasan di dalam aplikasi. Pencatatan langsung dianggap selesai setelah dokumen tersimpan.'
  });

  return content;
}

/* ========================================= 17 · Surat Keluar: detail */
export function suratKeluarDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '17 · Surat Keluar, Detail',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Detail']), active: 'keluar'
  });

  /* Satu aksi utama: melengkapi pencatatan saat status masih Dialokasikan (UI_UX 4.1).
     Pembatalan adalah aksi merusak, jadi varian bahaya dan wajib konfirmasi (UI_UX 4.6). */
  pageHead(content, '100/4/11/2026', null, { action: { label: 'Lengkapi Pencatatan', icon: 'check' } });

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailBody' });

  const left = frame(body, { w: 448, h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Informasi' });

  infoCard(left, 'Informasi Surat Keluar', [
    ['Nomor Surat', '100/4/11/2026'],
    ['Tanggal Surat', '24 November 2026'],
    ['Perihal', 'Undangan Rapat Koordinasi'],
    ['Tujuan', 'Instansi Contoh 2'],
    ['Jenis Surat', 'Undangan'],
    ['Status', 'Dialokasikan', 'warn'],
    ['Dicatat Oleh', 'Pegawai Contoh 1'],
    ['Waktu Pencatatan', '24 November 2026, 10.15 WIB']
  ], { labelW: 132, gap: 8 });

  const ket = frame(left, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
  setP([ket], { sizingV: 'hug' });
  txt(ket, 'Keterangan', 'label', T.muted);
  paragraph(ket, 'Nomor dialokasikan untuk undangan rapat koordinasi. Dokumen final belum diunggah.',
    'body', T.text, 'fill');

  /* Pembatalan nomor: alasan wajib, nomor tidak dihapus dan tidak dapat dipakai ulang
     (spesifikasi bagian 4, Pembatalan Nomor). Tombol bahaya selalu disertai konfirmasi. */
  const cancel = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Pembatalan Nomor'
  });
  setP([cancel], { sizingV: 'hug' });
  txt(cancel, 'Pembatalan Nomor', 'h3', T.text);
  hline(cancel);
  paragraph(cancel,
    'Nomor yang dibatalkan tetap tercatat pada riwayat dan tidak dapat dialokasikan ulang. Alasan pembatalan wajib diisi.',
    'bodySm', T.text, 'fill');
  const cancelActions = frame(cancel, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'min' });
  button(cancelActions, 'Batalkan Nomor', { variant: 'danger', iconName: 'x' });

  const right = frame(body, { w: 'fill', h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Dokumen' });

  alertBox(right, {
    tone: 'warn',
    message: 'Dokumen final belum diunggah. Surat berstatus Dialokasikan sampai pencatatan dilengkapi.'
  });

  /* Status Dialokasikan berarti PDF final belum ada, jadi kartu dokumen menampilkan
     keadaan kosong. Menampilkan pratinjau di sini akan bertentangan dengan peringatan
     di atasnya. */
  documentCard(right, {
    name: 'Dokumen Surat', empty: true,
    number: '100/4/11/2026', subject: 'Undangan Rapat Koordinasi'
  });

  return content;
}

/* =============================== 18 · Surat Keluar: batalkan nomor (modal) */
/* Keadaan modal konfirmasi (UI_UX 4.6): teks tombol spesifik, bukan "Ya", dan alasan
   pembatalan wajib diisi. Digambar sebagai frame tersendiri supaya isi modal terbaca. */
export function suratKeluarBatalkan({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '18 · Surat Keluar, Batalkan Nomor',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Detail']), active: 'keluar'
  });

  pageHead(content, '100/4/11/2026', null, { action: { label: 'Lengkapi Pencatatan', icon: 'check' } });

  /* Latar halaman tetap digambar supaya modal terlihat sebagai lapisan di atasnya,
     bukan halaman kosong. Isinya diringkas, bukan diulang penuh. */
  const ghost = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'Halaman' });
  const ghostInfo = frame(ghost, {
    w: 448, h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4
  });
  setP([ghostInfo], { sizingV: 'hug' });
  txt(ghostInfo, 'Informasi Surat Keluar', 'h3', T.text);
  hline(ghostInfo);
  frame(ghost, { w: 'fill', h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });

  /* overlay tanpa blur (UI_UX 4.6). */
  const overlay = frame(screen, {
    w: 1440, h: 900, x: 0, y: 0, absolute: true,
    fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: 480, h: 'hug', x: 480, y: 240, absolute: true,
    layout: 'vertical', gap: 16, pad: 24, fill: T.surface, stroke: T.border, radius: 4,
    name: 'Modal/Batalkan Nomor'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Batalkan Nomor Surat', 'h2', T.text);
  paragraph(modal,
    'Nomor 100/4/11/2026 akan ditandai Dibatalkan. Nomor tetap tercatat pada riwayat dan tidak dapat dialokasikan ulang.',
    'body', T.text, 'fill');

  textArea(modal, { label: 'Alasan Pembatalan', required: true, rows: 3, placeholder: 'Contoh: tanggal surat salah, surat tidak jadi diterbitkan' });

  alertBox(modal, {
    tone: 'dan',
    message: 'Waktu dan pengguna yang membatalkan akan tercatat pada audit log.'
  });

  const actions = frame(modal, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'ModalActions' });
  button(actions, 'Tidak Jadi', { variant: 'secondary' });
  button(actions, 'Batalkan Nomor', { variant: 'danger' });

  return content;
}


/* ======================================= 36 · Nota Dinas: daftar */
/* Spesifikasi 30 November 2026: Nota Dinas memakai pola Surat Keluar, tetapi nomornya
   memakai bulan Romawi dan nomor urut BERLANJUT SATU TAHUN (tidak di-reset per bulan).
   Counter terpisah dari Surat Keluar. Data contoh 100/4/XI/2026 dan seterusnya berasal
   dari simulasi nextNotaNumber(), termasuk reset ke 100/1/I/2027. */
export function notaDinasDaftar({ x = 0, y = 0, filterOpen = false, name = '36 · Nota Dinas, Daftar' } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: crumbText(['E-Surat', 'Nota Dinas']), active: 'nota'
  });

  /* Hak akses mengikuti Surat Keluar (spesifikasi bagian hak akses): tombol tampil bagi
     yang berpermission, tidak ada role baru. */
  pageHead(content, 'Nota Dinas', null, { action: { label: 'Tambah Nota Dinas', icon: 'plus' } });

  /* Kolom sesuai permintaan: nomor, tanggal, perihal, tujuan, pembuat, dokumen, aksi.
     Tidak ada kolom Jenis karena Nota Dinas tidak memiliki klasifikasi jenis surat.
     Total 1128px (TABLE_INNER_W). */
  const cols = [
    { l: 'Nomor Nota Dinas', w: 168 },
    { l: 'Tanggal', w: 136 },
    { l: 'Perihal', w: 268 },
    { l: 'Tujuan', w: 158 },
    { l: 'Dicatat Oleh', w: 148 },
    { l: 'Status', w: 108 },
    { l: 'Dokumen', w: 74 },
    { l: 'Aksi', w: 68, align: 'right' }
  ];
  /* 168+136+268+158+148+108+74+68 = 1128 */

  const docCell = (label) => (label === 'PDF'
    ? { v: 'PDF', style: 'label', color: T.primary }
    : { v: 'Belum ada', style: 'helper', color: T.muted });

  /* Nomor diambil dari simulasi, bukan dikarang: 2026 memakai urut 1 sampai 4 dengan
     bulan Romawi I, II, III, XI; 2027 kembali ke urut 1. */
  const rows = [
    ['100/4/XI/2026', '24 November 2026', 'Permohonan Data Dukung Evaluasi Program', 'Bagian Perencanaan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/3/III/2026', '20 Maret 2026', 'Undangan Rapat Koordinasi Internal', 'Seluruh Bidang', 'Pegawai Contoh 2', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/2/II/2026', '15 Februari 2026', 'Penyampaian Jadwal Kegiatan Triwulan', 'Sekretariat', 'Pegawai Contoh 1', tag('Dibatalkan', 'neutral'), { dok: 'Belum ada' }, act()],
    ['100/1/I/2026', '10 Januari 2026', 'Permintaan Konfirmasi Data Pegawai', 'Bagian Kepegawaian', 'Pegawai Contoh 3', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()],
    ['100/5/XI/2026', '25 November 2026', 'Pemberitahuan Perubahan Jadwal Rapat', 'Bagian Umum', 'Pegawai Contoh 2', tag('Dialokasikan', 'warn'), { dok: 'Belum ada' }, act()],
    ['100/1/I/2027', '15 Januari 2027', 'Permohonan Narasumber Kegiatan', 'Bagian Program', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { dok: 'PDF' }, act()]
  ].map(r => r.map((v, i) => {
    if (v && typeof v === 'object' && 'dok' in v) return docCell(v.dok);
    if (typeof v !== 'string') return v;
    if (i === 0) return { v, style: 'bodySm' };
    if (i === 1) return { v, style: 'helper' };
    return { v, style: 'bodySm' };
  }));

  dataTable(content, {
    name: 'Tabel Nota Dinas', cols, rows, total: rows.length,
    searchPlaceholder: 'Cari nomor nota dinas atau perihal',
    filterFields: FILTER_FIELDS.nota, activeFilters: filterOpen ? 1 : 0, filterOpen
  });

  return content;
}

/* ==================================== 37 · Nota Dinas: tambah */
/* Form pencatatan. Nomor hanya baca dan berasal dari simulasi counter tahunan, jadi
   pengguna tidak mengetik nomor (sama seperti Surat Keluar). */
export function notaDinasTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '37 · Nota Dinas, Tambah',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Tambah']), active: 'nota'
  });

  pageHead(content, 'Tambah Nota Dinas');

  const body = frame(content, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 16, name: 'FormBody' });
  setP([body], { sizingV: 'hug' });

  const left = frame(body, { w: 760, h: 'hug', layout: 'vertical', name: 'Kolom Data' });
  setP([left], { sizingV: 'hug' });

  const card = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Nota Dinas'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Nota Dinas', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Nomor dan periode hanya baca: nomor dibuat sistem, periode mengikuti tanggal. */
  const row1 = frame(card, { w: 'fill', h: 84, layout: 'horizontal', gap: 16 });
  field(row1, {
    label: 'Nomor Nota Dinas', value: '100/5/XI/2026', readOnly: true,
    hint: 'Dibuat otomatis oleh sistem. Nomor urut berlanjut satu tahun.'
  });
  field(row1, {
    label: 'Tanggal Nota Dinas', value: '25 November 2026', required: true,
    hint: 'Bulan Romawi pada nomor mengikuti tanggal ini.'
  });

  const row2 = frame(card, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row2, { label: 'Perihal', placeholder: 'Ringkasan isi nota dinas', required: true });
  field(row2, { label: 'Tujuan', placeholder: 'Bagian atau pihak penerima', required: true });

  textArea(card, { label: 'Keterangan (opsional)', placeholder: 'Informasi tambahan jika diperlukan' });

  alertBox(card, {
    tone: 'info',
    message: 'Nomor urut Nota Dinas berlanjut selama satu tahun dan di-reset pada tahun baru. Counter-nya terpisah dari Surat Keluar.'
  });

  const actions = frame(card, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan Nota Dinas');

  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'Kolom Dokumen' });
  setP([right], { sizingV: 'hug' });

  const docCard = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Nota Dinas', 'h3', T.text);
  fileUpload(docCard, { label: 'File Nota Dinas', required: true });
  paragraph(docCard, 'Hanya berkas PDF, maksimal 10 MB. Dokumen yang diunggah adalah berkas final.',
    'helper', T.muted, 'fill');

  /* Contoh pesan galat validasi di satu field, memakai pola keadaan validasi yang sudah
     ada (frame 30): pesan di bawah field, tepi bahaya. */
  const rightNote = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16,
    fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'Ketentuan Nomor'
  });
  setP([rightNote], { sizingV: 'hug' });
  txt(rightNote, 'Ketentuan Penomoran', 'h3', T.text);
  ['Format: KODE TAPEM / NOMOR URUT / BULAN ROMAWI / TAHUN',
   'Contoh: 100/4/XI/2026',
   'Nomor yang dibatalkan tetap tercatat dan tidak dapat dipakai ulang.'].forEach((l, i) => {
    const row = frame(rightNote, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8, crossAlign: 'min' });
    setP([row], { sizingV: 'hug' });
    txt(row, `${i + 1}.`, 'bodySm', T.muted, num());
    paragraph(row, l, 'bodySm', T.text, 'fill');
  });

  return content;
}

/* ==================================== 38 · Nota Dinas: detail */
export function notaDinasDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '38 · Nota Dinas, Detail',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Detail']), active: 'nota'
  });

  /* Dua aksi: ubah metadata adalah aksi biasa (sekunder), pembatalan adalah aksi merusak
     dan memakai varian bahaya dengan modal konfirmasi (UI_UX 4.6). Tidak ada tombol hapus
     permanen: nomor yang terbit tidak boleh dihapus (aturan bisnis spesifikasi). */
  const head = frame(content, { w: 'fill', h: 40, layout: 'horizontal', crossAlign: 'center', gap: 8, name: 'PageHeader' });
  txt(head, '100/4/XI/2026', 'h1', T.text);
  frame(head, { w: 'fill', h: 1 });
  button(head, 'Ubah Metadata', { variant: 'secondary', iconName: 'pencil' });

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailBody' });

  const left = frame(body, { w: 448, h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Informasi' });

  infoCard(left, 'Informasi Nota Dinas', [
    ['Nomor Nota Dinas', '100/4/XI/2026'],
    ['Tanggal', '24 November 2026'],
    ['Perihal', 'Permohonan Data Dukung Evaluasi Program'],
    ['Tujuan', 'Bagian Perencanaan'],
    ['Status', 'Tercatat', 'ok'],
    ['Dicatat Oleh', 'Pegawai Contoh 1'],
    ['Waktu Pencatatan', '24 November 2026, 10.15 WIB']
  ], { labelW: 148, gap: 8 });

  const ket = frame(left, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
  setP([ket], { sizingV: 'hug' });
  txt(ket, 'Keterangan', 'label', T.muted);
  paragraph(ket, 'Data dukung diminta untuk kelengkapan evaluasi program triwulan IV.',
    'body', T.text, 'fill');

  const masa = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Pembatalan Pencatatan'
  });
  setP([masa], { sizingV: 'hug' });
  txt(masa, 'Pembatalan Pencatatan', 'h3', T.text);
  hline(masa);
  paragraph(masa,
    'Nomor yang dibatalkan tetap tercatat pada riwayat dan tidak dapat dipakai ulang. Tidak ada penghapusan permanen.',
    'bodySm', T.text, 'fill');
  const masaActions = frame(masa, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'min' });
  button(masaActions, 'Batalkan Nota Dinas', { variant: 'danger', iconName: 'x' });

  /* Kanan: pratinjau dokumen, memakai kartu dokumen yang sama dengan Surat Masuk/Keluar. */
  const right = frame(body, { w: 'fill', h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Dokumen' });
  documentCard(right, {
    name: 'Dokumen Nota Dinas',
    fileName: 'nota-dinas-evaluasi.pdf', fileMeta: 'PDF · 186 KB',
    number: '100/4/XI/2026',
    subject: 'Permohonan Data Dukung Evaluasi Program',
    body: 'Sehubungan dengan pelaksanaan evaluasi program triwulan IV, diminta data dukung kegiatan untuk kelengkapan bahan evaluasi. Data disampaikan paling lambat 28 November 2026.'
  });

  return content;
}

/* ===================== 39 · Nota Dinas: batalkan pencatatan (modal) */
/* Alasan wajib, teks tombol spesifik, dan peringatan bahwa nomor tidak dapat dipakai ulang
   (aturan bisnis spesifikasi). Pola sama dengan frame 18 milik Surat Keluar. */
export function notaDinasBatalkan({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '39 · Nota Dinas, Batalkan',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Detail']), active: 'nota'
  });

  pageHead(content, '100/4/XI/2026');

  const ghost = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'Halaman' });
  frame(ghost, { w: 448, h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });
  frame(ghost, { w: 'fill', h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });

  const overlay = frame(screen, {
    w: 1440, h: 900, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: 480, h: 'hug', x: 480, y: 240, absolute: true,
    layout: 'vertical', gap: 16, pad: 24, fill: T.surface, stroke: T.border, radius: 4,
    name: 'Modal/Batalkan Nota Dinas'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Batalkan Nota Dinas', 'h2', T.text);
  paragraph(modal,
    'Nomor 100/4/XI/2026 akan ditandai Dibatalkan. Nomor tetap tercatat pada riwayat dan tidak dapat dipakai ulang.',
    'body', T.text, 'fill');

  textArea(modal, {
    label: 'Alasan Pembatalan', required: true, rows: 3,
    placeholder: 'Contoh: nomor salah ambil, nota dinas tidak jadi diterbitkan'
  });

  alertBox(modal, {
    tone: 'dan',
    message: 'Tidak ada penghapusan permanen. Waktu dan pengguna yang membatalkan tercatat pada audit log.'
  });

  const actions = frame(modal, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'ModalActions' });
  button(actions, 'Tidak Jadi', { variant: 'secondary' });
  button(actions, 'Batalkan Nota Dinas', { variant: 'danger' });

  return content;
}

/* ============================ 40 · Filter, Nota Dinas (panel terbuka) */
export function filterNotaDinas({ x = 0, y = 0 } = {}) {
  return notaDinasDaftar({ x, y, filterOpen: true, name: '40 · Filter, Nota Dinas' });
}

/* ================================================= 19 · Login */
/* UI_UX 5.1: satu kartu terpusat 400px, tanpa ilustrasi, tanpa "Daftar", tanpa
   "Lupa kata sandi". Tidak memakai sidebar: halaman ini sebelum aplikasi terbuka.
   Dua keadaan digambar sebagai frame terpisah: bersih dan galat. */
function loginCard(screen, { error = false } = {}) {
  const card = frame(screen, {
    w: 400, h: 'hug', layout: 'vertical', gap: 16, pad: 32,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Login'
  });
  setP([card], { sizingV: 'hug' });

  /* Identitas aplikasi memakai lambang resmi, sama seperti sidebar (UI_UX 3.1). */
  const brand = frame(card, { w: 'fill', h: 40, layout: 'horizontal', gap: 12, crossAlign: 'center', name: 'Brand' });
  logo(brand, 32);
  const brandText = frame(brand, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0 });
  setP([brandText], { sizingV: 'hug' });
  txt(brandText, 'Dashboard TAPEM', { fontSize: 18, fontStyle: 'Semibold', lineHeight: 24 }, T.text);
  txt(brandText, 'Pemerintah Kabupaten PALI', 'helper', T.muted);

  hline(card);

  txt(card, 'Masuk', 'h1', T.text);
  paragraph(card, 'Gunakan akun yang diberikan oleh admin.', 'helper', T.muted, 'fill');

  field(card, {
    label: 'Username atau Email',
    value: error ? 'pegawai.contoh1' : '',
    placeholder: 'Masukkan username atau email',
    required: true, wide: true
  });

  /* Kata sandi dengan tombol tampilkan/sembunyikan (UI_UX 5.1). */
  const passWrap = frame(card, { w: 'fill', h: error ? 92 : 72, layout: 'vertical', gap: 6, name: 'field/Kata Sandi' });
  const passLab = frame(passWrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(passLab, 'Kata Sandi', 'label', T.text);
  txt(passLab, '*', 'label', T.danFg);
  const passBox = frame(passWrap, {
    w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surface, stroke: error ? T.danBorder : T.border, radius: 4, name: 'input-sandi'
  });
  txt(passBox, error ? '••••••••' : '••••••••••', 'body', error ? T.text : T.muted);
  frame(passBox, { w: 'fill', h: 1 });
  icon(passBox, 'eye', 16, T.muted);

  /* Galat umum (UI_UX 5.1): satu pesan, tidak menyebut field mana yang salah. */
  if (error) alertBox(card, { tone: 'dan', message: 'Username atau kata sandi salah.' });

  const masuk = frame(card, { w: 'fill', h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center', name: 'Tombol Masuk' });
  button(masuk, 'Masuk', { width: 'fill' });

  return card;
}

export function login({ x = 0, y = 0 } = {}) {
  const screen = frame(null, {
    x, y, w: 1440, h: 900, fill: T.bg, layout: 'vertical', mainAlign: 'center',
    crossAlign: 'center', name: '19 · Login'
  });
  loginCard(screen);
  return screen;
}

/* Keadaan galat sebagai frame sendiri, supaya pesan umumnya terbaca tanpa
   mengorbankan keadaan bersih. */
export function loginGalat({ x = 0, y = 0 } = {}) {
  const screen = frame(null, {
    x, y, w: 1440, h: 900, fill: T.bg, layout: 'vertical', mainAlign: 'center',
    crossAlign: 'center', name: '22 · Login, Galat'
  });
  loginCard(screen, { error: true });
  return screen;
}

/* ================================== 20 · Pengguna & Hak Akses: daftar */
/* WORKFLOW D1 (UI_UX 5.8): nama, username, role, status. Hanya Admin Utama dan
   yang berpermission. Status akun memakai label yang sudah dipakai modul Pegawai. */
export function penggunaDaftar({ x = 0, y = 0, filterOpen = false, name = '20 · Pengguna & Hak Akses, Daftar' } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: crumbText(['Pengguna & Hak Akses']), active: 'pengguna'
  });

  pageHead(content, 'Pengguna & Hak Akses', 'Data per 24 November 2026');

  /* Kolom persis UI_UX 5.8. Total 1128px (lihat TABLE_INNER_W).
     "Status Akun" butuh >=140px agar judulnya tidak menabrak Aksi. */
  const cols = [
    { l: 'Nama', w: 400 },
    { l: 'Username', w: 240 },
    { l: 'Role', w: 180 },
    { l: 'Status Akun', w: 160 },
    { l: 'Aksi', w: 148, align: 'right' }
  ];
  /* 400+240+180+160+148 = 1128 */

  const rows = [
    ['Pegawai Contoh 1', 'pegawai.contoh1', 'Admin Utama', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 2', 'pegawai.contoh2', 'Admin', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 8', 'pegawai.contoh8', 'Atasan', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 3', 'pegawai.contoh3', 'Staf', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 9', 'pegawai.contoh9', 'Staf', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 4', 'pegawai.contoh4', 'Staf', tag('Aktif', 'ok'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 5', 'pegawai.contoh5', 'Staf', tag('Nonaktif', 'neutral'), act('Atur role', 'shield-check')],
    ['Pegawai Contoh 7', 'pegawai.contoh7', 'Staf', tag('Aktif', 'ok'), act('Atur role', 'shield-check')]
  ].map(r => [
    r[0], { v: r[1], style: 'bodySm', color: T.muted }, r[2], r[3], r[4]
  ]);

  dataTable(content, {
    name: 'Tabel Pengguna', cols, rows, total: 8,
    searchPlaceholder: 'Cari nama atau username',
    filterFields: FILTER_FIELDS.pengguna, activeFilters: filterOpen ? 1 : 0, filterOpen
  });

  return content;
}

/* ================================== 21 · Pengguna: atur role */
/* WORKFLOW D2 (PRD 3.6): permission sebagai kotak centang yang dikelompokkan per
   modul, bukan hanya per nama role. Perubahan role memakai modal konfirmasi. */
export function penggunaAturRole({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '21 · Pengguna, Atur Role',
    crumb: crumbText(['Pengguna & Hak Akses', 'Atur Role']), active: 'pengguna'
  });

  pageHead(content, 'Atur Role: Pegawai Contoh 2', null, {
    action: { label: 'Simpan Perubahan', icon: 'check' }
  });

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'AturRoleBody' });

  const left = frame(body, { w: 448, h: 'hug', layout: 'vertical', gap: 12, name: 'Kolom Akun' });
  setP([left], { sizingV: 'hug' });

  infoCard(left, 'Informasi Akun', [
    ['Nama', 'Pegawai Contoh 2'],
    ['Username', 'pegawai.contoh2'],
    ['Email', 'pegawai.contoh2@contoh.go.id'],
    ['Pegawai', 'Pengelola Persuratan'],
    ['Status Akun', 'Aktif', 'ok']
  ], { labelW: 132, gap: 8 });

  /* Role dipilih dari empat nilai yang ada di PRD. Tidak ada role karangan. */
  const roleCard = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Role Pengguna'
  });
  setP([roleCard], { sizingV: 'hug' });
  txt(roleCard, 'Role', 'h3', T.text);
  hline(roleCard);
  paragraph(roleCard, 'Role menentukan izin awal. Izin rinci tetap diatur pada daftar di sebelah kanan.',
    'helper', T.muted, 'fill');

  [['Admin Utama', false], ['Admin', true], ['Atasan', false], ['Staf', false]].forEach(([label, chosen]) => {
    const opt = frame(roleCard, { w: 'fill', h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center', name: `role/${label}` });
    frame(opt, {
      w: 16, h: 16, fill: chosen ? T.primary : T.surface,
      stroke: chosen ? undefined : T.borderStrong, radius: 4, name: 'radio'
    });
    txt(opt, label, 'body', T.text);
  });

  alertBox(roleCard, {
    tone: 'info',
    message: 'Perubahan role dan permission dicatat pada audit log beserta pengguna yang mengubahnya.'
  });

  /* Kanan: permission per modul (E-Surat, Pegawai, Pengguna), bukan per nama role. */
  const right = frame(body, { w: 'fill', h: 'fill', layout: 'vertical', gap: 12, name: 'Kolom Permission' });

  const groups = [
    ['E-Surat', [
      ['Melihat surat masuk', true], ['Menambahkan surat masuk', true],
      ['Mengubah surat masuk', true], ['Menghapus surat masuk', false],
      ['Memberikan disposisi', false], ['Memperbarui tindak lanjut', true],
      ['Membuat surat keluar', true], ['Membatalkan nomor surat keluar', false]
    ]],
    ['Pegawai', [
      ['Melihat data pegawai', true], ['Menambah data pegawai', true], ['Mengubah data pegawai', false]
    ]],
    ['Pengguna', [
      ['Melihat daftar pengguna', true], ['Mengelola pengguna', false],
      ['Mengatur role dan permission', false]
    ]]
  ];

  groups.forEach(([modul, items]) => {
    const g = frame(right, {
      w: 'fill', h: 'hug', layout: 'vertical', gap: 10, pad: 16,
      fill: T.surface, stroke: T.border, radius: 4, name: `permission/${modul}`
    });
    setP([g], { sizingV: 'hug' });

    const gh = frame(g, { w: 'fill', h: 22, layout: 'horizontal', crossAlign: 'center', gap: 8 });
    txt(gh, modul, 'h3', T.text);
    frame(gh, { w: 'fill', h: 1 });
    const granted = items.filter(([, on]) => on).length;
    txt(gh, `${granted} dari ${items.length} izin`, 'helper', T.muted, num());

    /* Dua kolom kotak centang supaya daftar tidak memanjang ke bawah. */
    const grid = frame(g, {
      w: 'fill', h: 'hug', layout: 'grid', gridColumns: 2, gridRows: Math.ceil(items.length / 2),
      columnTracks: ['1fr', '1fr'], gap: 8, crossGap: 8, name: 'izin'
    });
    setP([grid], { sizingV: 'hug' });

    items.forEach(([label, on]) => {
      const row = frame(grid, { w: 'fill', h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center' });
      const box = frame(row, {
        w: 16, h: 16, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
        fill: on ? T.primary : T.surface, stroke: on ? undefined : T.borderStrong,
        radius: 4, name: on ? 'centang/aktif' : 'centang/kosong'
      });
      if (on) {
        /* Tanda centang digambar sebagai ikon di dalam kotak, bukan karakter. */
        icon(box, 'check', 10, T.inverse, 1.75);
      }
      txt(row, label, 'bodySm', T.text);
    });
  });

  return content;
}

/* ====================== 22 · Pengguna: konfirmasi ubah role (modal) */
/* UI_UX 5.8 dan WORKFLOW D2 mewajibkan modal konfirmasi untuk perubahan role.
   Teks tombol spesifik, bukan "Ya" (UI_UX 4.6). Latar halaman digambar ringkas
   supaya modal terbaca sebagai lapisan, bukan halaman kosong. */
export function penggunaUbahRole({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '23 · Pengguna, Konfirmasi Role',
    crumb: crumbText(['Pengguna & Hak Akses', 'Atur Role']), active: 'pengguna'
  });

  pageHead(content, 'Atur Role: Pegawai Contoh 2');

  const ghost = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'Halaman' });
  frame(ghost, { w: 448, h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });
  frame(ghost, { w: 'fill', h: 'fill', fill: T.surface, stroke: T.border, radius: 4 });

  const overlay = frame(screen, {
    w: 1440, h: 900, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: 480, h: 'hug', x: 480, y: 240, absolute: true,
    layout: 'vertical', gap: 16, pad: 24, fill: T.surface, stroke: T.border, radius: 4,
    name: 'Modal/Ubah Role'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Ubah Role Pengguna', 'h2', T.text);
  paragraph(modal,
    'Role Pegawai Contoh 2 akan diubah dari Staf menjadi Admin. Izin yang berlaku mengikuti role baru, dan perubahan ini dicatat pada audit log.',
    'body', T.text, 'fill');

  infoCard(modal, 'Perubahan', [
    ['Role lama', 'Staf'],
    ['Role baru', 'Admin'],
    ['Diubah oleh', 'Pegawai Contoh 1']
  ], { labelW: 132, gap: 8 });

  const actions = frame(modal, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'ModalActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Ubah Role');

  return content;
}


/* ============================== 24 · Keadaan UI: kosong, memuat, gagal */
/* UI_UX bagian 6. Ketiga keadaan memakai tabel dan halaman yang sama dengan layar
   04 (Surat Masuk, Daftar), supaya terlihat bahwa hanya isinya yang berubah. */

/* Kolom dipakai bersama oleh 04 dan ketiga keadaan di bawah, jadi lebarnya tidak
   ditulis ulang dan tidak bisa melenceng. */
/* Field filter per daftar, mengikuti UI_UX: 5.3 (surat masuk), 5.5 (disposisi),
   5.6 (surat keluar), 5.7 (pegawai). Layar Pengguna & Hak Akses belum punya
   ketentuan filter di UI_UX 5.8; dipakai role dan status akun karena keduanya kolom
   pada tabelnya, dan penetapan ini dicatat di UI_UX 5.8. */
const FILTER_FIELDS = {
  masuk: [
    { label: 'Rentang Tanggal', kind: 'range', items: [['Dari', '01 November 2026'], ['Sampai', '30 November 2026']] },
    { label: 'Asal Surat', value: 'Semua instansi' },
    { label: 'Status Disposisi', value: 'Semua status' }
  ],
  keluar: [
    { label: 'Bulan', value: 'November' },
    { label: 'Tahun', value: '2026' },
    { label: 'Rentang Tanggal', kind: 'range', items: [['Dari', '01 November 2026'], ['Sampai', '30 November 2026']] }
  ],
  disposisi: [
    { label: 'Status', value: 'Semua status' },
    { label: 'Penerima', value: 'Semua penerima' },
    { label: 'Rentang Tanggal', kind: 'range', items: [['Dari', '01 November 2026'], ['Sampai', '30 November 2026']] }
  ],
  nota: [
    { label: 'Bulan', value: 'November' },
    { label: 'Tahun', value: '2026' }
  ],
  pegawai: [
    { label: 'Jabatan', value: 'Semua jabatan' },
    { label: 'Status Pegawai', value: 'Semua status' }
  ],
  pengguna: [
    { label: 'Role', value: 'Semua role' },
    { label: 'Status Akun', value: 'Semua status' }
  ]
};

const SURAT_MASUK_COLS = () => [
  { l: 'No. Agenda', w: 96 },
  { l: 'No. Surat', w: 116 },
  { l: 'Tgl. Surat', w: 136 },
  { l: 'Tgl. Diterima', w: 136 },
  { l: 'Asal Surat', w: 140 },
  { l: 'Perihal', w: 306 },
  { l: 'Status Disposisi', w: 128 },
  { l: 'Aksi', w: 70, align: 'right' }
];

export function keadaanKosong({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '24 · Keadaan Kosong',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk'
  });

  pageHead(content, 'Surat Masuk', null, { action: { label: 'Tambah Surat Masuk', icon: 'plus' } });

  /* Belum ada data sama sekali: tanpa tombol Atur Ulang Filter, karena tidak ada
     filter yang aktif. Teks memakai istilah PRD. */
  dataTable(content, {
    name: 'Daftar Surat Masuk', cols: SURAT_MASUK_COLS(), rows: [], total: 0,
    searchPlaceholder: 'Cari nomor, asal surat, atau perihal',
    state: 'kosong', emptyText: 'Belum ada data surat masuk.'
  });

  return content;
}

export function keadaanKosongFilter({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '25 · Keadaan Kosong, Filter Aktif',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk'
  });

  pageHead(content, 'Surat Masuk', null, { action: { label: 'Tambah Surat Masuk', icon: 'plus' } });

  /* Filter aktif tetapi tidak ada hasil: pesan berbeda, dan disediakan tombol
     Atur Ulang Filter (UI_UX 6). */
  dataTable(content, {
    name: 'Daftar Surat Masuk', cols: SURAT_MASUK_COLS(), rows: [], total: 0,
    searchPlaceholder: 'Cari nomor, asal surat, atau perihal',
    state: 'kosong',
    emptyText: 'Tidak ada data yang sesuai dengan pencarian.',
    emptyDetail: 'Filter yang dipakai: Asal Surat Instansi Contoh 9, status Menunggu.'
  });

  return content;
}

export function keadaanMemuat({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '26 · Keadaan Memuat',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk'
  });

  pageHead(content, 'Surat Masuk', null, { action: { label: 'Tambah Surat Masuk', icon: 'plus' } });

  /* Kerangka abu-abu datar sejumlah baris per halaman, tinggi baris sama dengan
     keadaan isi supaya tabel tidak melompat saat data datang (UI_UX 6). */
  dataTable(content, {
    name: 'Daftar Surat Masuk', cols: SURAT_MASUK_COLS(), rows: [], total: 0,
    searchPlaceholder: 'Cari nomor, asal surat, atau perihal',
    state: 'memuat', skeletonRows: 8
  });

  return content;
}

export function keadaanGagal({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '27 · Keadaan Gagal',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk'
  });

  pageHead(content, 'Surat Masuk', null, { action: { label: 'Tambah Surat Masuk', icon: 'plus' } });

  dataTable(content, {
    name: 'Daftar Surat Masuk', cols: SURAT_MASUK_COLS(), rows: [], total: 0,
    searchPlaceholder: 'Cari nomor, asal surat, atau perihal',
    state: 'gagal'
  });

  return content;
}

/* ================================ 28 · Keadaan UI: tidak berwenang */
/* UI_UX 6 dan 10.4: halaman sederhana, bukan halaman kosong atau galat teknis.
   Sidebar tetap tampil supaya pengguna dapat berpindah, tanpa menu yang tidak berhak. */
export function keadaanTidakBerwenang({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '28 · Keadaan Tidak Berwenang',
    crumb: 'Pengguna & Hak Akses', active: null,
    user: { name: 'Pegawai Contoh 9', role: 'Staf' }, pengguna: false
  });

  const holder = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
    mainAlign: 'center', name: 'tidak-berwenang'
  });

  icon(holder, 'lock', 24, T.muted);
  txt(holder, 'Anda tidak memiliki akses ke halaman ini.', 'h2', T.text, { textAlign: 'center' });
  paragraph(holder, 'Hubungi Admin Utama bila akses ini memang diperlukan.', 'body', T.muted, 420);
  /* Tombol sekunder: kembali bukan aksi utama halaman ini. */
  button(holder, 'Kembali ke Dashboard', { variant: 'secondary', iconName: 'arrow-left' });

  return content;
}

/* ================================= 29 · Keadaan UI: tidak ditemukan */
export function keadaanTidakDitemukan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '29 · Keadaan Tidak Ditemukan',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Detail'])
  });

  const holder = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
    mainAlign: 'center', name: 'tidak-ditemukan'
  });

  txt(holder, 'Data tidak ditemukan.', 'h2', T.text, { textAlign: 'center' });
  paragraph(holder, 'Data yang Anda buka mungkin sudah dihapus atau alamatnya salah.',
    'body', T.muted, 420);
  button(holder, 'Kembali ke Daftar Surat Masuk', { variant: 'secondary', iconName: 'arrow-left' });

  return content;
}

/* ============================= 30 · Keadaan UI: validasi gagal (form) */
/* UI_UX 6 dan 4.2: ringkasan galat di atas form bila banyak galat, pesan di bawah
   field, dan fokus berpindah ke field pertama yang salah (cincin fokus 2px primer). */
export function keadaanValidasi({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '30 · Keadaan Validasi Gagal',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Tambah']), active: 'masuk'
  });

  pageHead(content, 'Tambah Surat Masuk');

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'FormBody' });

  const left = frame(body, { w: 760, h: 'hug', layout: 'vertical', gap: 12, name: 'Kolom Data' });
  setP([left], { sizingV: 'hug' });

  /* Ringkasan galat: daftar singkat, bukan satu kalimat panjang. */
  const summary = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [12, 16, 12, 16],
    fill: T.danBg, radius: 4, name: 'Ringkasan Galat'
  });
  setP([summary], { sizingV: 'hug' });
  rect(summary, { w: 3, h: 'fill', fill: T.danBorder, x: 0, y: 0, absolute: true, name: 'alert-bar' });
  txt(summary, '3 isian perlu diperbaiki sebelum disimpan.', 'body', T.danFg);
  ['Nomor Surat wajib diisi.', 'Asal Surat wajib diisi.', 'File Surat wajib diunggah.'].forEach(l => {
    txt(summary, `- ${l}`, 'helper', T.danFg);
  });

  const dataCard = frame(left, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([dataCard], { sizingV: 'hug' });

  const cardHead = frame(dataCard, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib diisi', 'helper', T.muted);

  /* Field pertama yang salah menerima fokus, ditandai cincin 2px. */
  const row1 = frame(dataCard, { w: 'fill', h: 92, layout: 'horizontal', gap: 16 });
  field(row1, { label: 'Nomor Agenda', value: '0150', required: true });
  field(row1, { label: 'Nomor Surat', required: true, error: 'Nomor Surat wajib diisi.', focus: true });

  const row2 = frame(dataCard, { w: 'fill', h: 72, layout: 'horizontal', gap: 16 });
  field(row2, { label: 'Tanggal Surat', value: '24 November 2026', required: true });
  field(row2, { label: 'Tanggal Diterima', value: '24 November 2026', required: true });

  const row3 = frame(dataCard, { w: 'fill', h: 92, layout: 'horizontal', gap: 16 });
  field(row3, { label: 'Asal Surat', required: true, error: 'Asal Surat wajib diisi.' });
  field(row3, { label: 'Perihal', placeholder: 'Ringkasan isi surat', required: true });

  const actions = frame(dataCard, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, mainAlign: 'max', name: 'FormActions' });
  button(actions, 'Batal', { variant: 'secondary' });
  button(actions, 'Simpan');

  const right = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'Kolom Dokumen' });
  setP([right], { sizingV: 'hug' });

  const docCard = frame(right, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Surat', 'h3', T.text);

  /* Area unggah dengan garis tepi bahaya dan pesan galat di bawahnya. */
  const uploadWrap = frame(docCard, { w: 'fill', h: 'hug', layout: 'vertical', gap: 6, name: 'field/File Surat' });
  setP([uploadWrap], { sizingV: 'hug' });
  const upLab = frame(uploadWrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(upLab, 'File Surat', 'label', T.text);
  txt(upLab, '*', 'label', T.danFg);
  const drop = frame(uploadWrap, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16, crossAlign: 'center',
    fill: T.surfaceAlt, stroke: T.danBorder, radius: 4, name: 'upload-area-galat'
  });
  setP([drop], { sizingV: 'hug' });
  setP([drop], { dashes: [4, 4] });
  icon(drop, 'file-text', 20, T.muted);
  txt(drop, 'Berkas PDF, maksimal 10 MB.', 'helper', T.muted);
  button(drop, 'Pilih File', { variant: 'secondary' });
  txt(uploadWrap, 'File Surat wajib diunggah.', 'helper', T.danFg);

  return content;
}

/* ==================================== 31-35 · Panel Filter Terbuka */
/* Catatan tumpang: panel dibuat terakhir di dalam kartu (lihat dataTable) supaya tidak
   tertimpa baris tabel. Konsekuensinya panel berada DI ATAS kolom Aksi. Itu disengaja:
   panel melayang dan harus terbaca utuh; kolom Aksi tetap dapat diakses setelah panel
   ditutup lewat tombol X atau tombol Atur Ulang. Alternatifnya menaruh panel di dalam
   sel tabel, dan itu akan memotong panel karena kartu memakai clip. */

/* Satu frame per daftar, menampilkan panel filter dalam keadaan terbuka supaya tombol
   Filter tidak lagi menjadi kontrol tanpa wujud. Isi dan posisinya datang dari layar
   daftar yang sama lewat parameter, bukan salinan terpisah. */
export function filterSuratMasuk({ x = 0, y = 0 } = {}) {
  return suratMasukDaftar({ x, y, filterOpen: true, name: '31 · Filter, Surat Masuk' });
}
export function filterSuratKeluar({ x = 0, y = 0 } = {}) {
  return suratKeluarDaftar({ x, y, filterOpen: true, name: '32 · Filter, Surat Keluar' });
}
export function filterDisposisi({ x = 0, y = 0 } = {}) {
  return disposisiDaftar({ x, y, filterOpen: true, name: '33 · Filter, Disposisi' });
}
export function filterPegawai({ x = 0, y = 0 } = {}) {
  return pegawaiDaftar({ x, y, filterOpen: true, name: '34 · Filter, Pegawai' });
}
export function filterPengguna({ x = 0, y = 0 } = {}) {
  return penggunaDaftar({ x, y, filterOpen: true, name: '35 · Filter, Pengguna' });
}

/* ================================== 41 · Konfirmasi Keluar (logout) */
/* FR-001 mewajibkan login dan logout; tombol Keluar di topbar sebelumnya tidak punya
   konfirmasi. Modal ini dipakai untuk semua peran, jadi digambar sekali dengan akun
   Admin Utama (layar paling lengkap menunya). */
export function konfirmasiKeluar({ x = 0, y = 0 } = {}) {
  return dashboardAdmin({ x, y, konfirmasiKeluar: true, keluarDitekan: true, name: '41 · Konfirmasi Keluar' });
}

/* ========================================== 42 · Dashboard, Admin */
/* Peran Admin (PRD 3.2 dan matriks 3.6). Isinya sama dengan Admin Utama karena UI_UX 5.2
   tidak membedakannya, tetapi dua hal berbeda:
   1. Peran pada topbar adalah Admin, bukan Admin Utama.
   2. Menu Pengguna & Hak Akses TETAP tampil, karena Admin berhak "mengelola pengguna
      sesuai permission". Yang tidak boleh adalah mengatur role dan permission, dan itu
      urusan layar atur role, bukan urusan tampil atau tidaknya menu. */
export function dashboardAdminRole({ x = 0, y = 0 } = {}) {
  return dashboardAdmin({
    x, y,
    name: '42 · Dashboard, Admin',
    user: { name: 'Pegawai Contoh 10', role: 'Admin' }
  });
}

/* ============================== 43 · Mobile: Surat Masuk, Daftar */
/* Layar ponsel 360px (UI_UX 9). Yang berubah dibanding versi desktop:
   1. Sidebar menjadi drawer, jadi layar hanya berisi bilah atas dan isi.
   2. Tabel tidak dipersempit. Tabelnya TETAP 1128px di dalam wadah yang bergulir
      mendatar, karena memaksa 8 kolom ke 328px akan memotong isi. Halaman sendiri
      tidak boleh bergulir ke samping (UI_UX 4.3 dan 9).
   3. Aksi utama menjadi selebar penuh di bawah judul.
   4. Pagination diringkas: hanya Sebelumnya dan Berikutnya, tanpa nomor halaman. */
export function mobileSuratMasukDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '43 · Mobile, Surat Masuk Daftar',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk', mobile: true
  });

  /* Judul dan aksi ditumpuk: di 360px tombol tidak muat sebaris dengan H1. */
  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Surat Masuk', 'h1', T.text);
  button(head, 'Tambah Surat Masuk', { iconName: 'plus', width: 'fill' });

  /* Kartu tabel: tinggi mengisi sisa layar, isi tabel bergulir di dalamnya. */
  const card = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Daftar Surat Masuk'
  });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari surat', 'body', T.muted);

  /* Filter menjadi tombol ikon 36px dengan label tersembunyi, supaya pencarian
     tetap mendapat lebar paling besar. */
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  /* Wadah bergulir: lebar 328px (360 dikurangi padding konten 16 kiri-kanan).
     Isinya tabel 1128px, jadi yang terlihat hanya bagian kiri dan sisanya
     dapat digulir mendatar. `clip` menahan isi agar tidak melebarkan halaman. */
  const scroller = frame(card, {
    w: 'fill', h: 'fill', layout: 'vertical', clip: true, name: 'tabel-gulir'
  });

  const table = frame(scroller, {
    w: 1128, h: 'fill', layout: 'vertical', name: 'Tabel'
  });

  const mcols = SURAT_MASUK_COLS();
  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  mcols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });
  const mrows = [
    ['0148', '100/9/11/2026', '20 November 2026', '22 November 2026', 'Instansi Contoh 1', 'Undangan Rapat Koordinasi Program', tag('Menunggu', 'warn'), act()],
    ['0147', '087/7/11/2026', '19 November 2026', '21 November 2026', 'Instansi Contoh 2', 'Permintaan Data Kepegawaian', tag('Diproses', 'info'), act()],
    ['0146', '090/7/11/2026', '18 November 2026', '20 November 2026', 'Instansi Contoh 3', 'Penyampaian Laporan Triwulan III', tag('Diproses', 'info'), act()],
    ['0145', '210/11/2026', '18 November 2026', '19 November 2026', 'Instansi Contoh 1', 'Undangan Sosialisasi Kebijakan', tag('Menunggu', 'warn'), act()],
    ['0144', '045/11/2026', '17 November 2026', '18 November 2026', 'Instansi Contoh 4', 'Permohonan Narasumber Kegiatan', tag('Selesai', 'ok'), act()]
  ]; 
  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => tableCell(row, raw, mcols[i]));
  });

  /* Petunjuk gulir, karena tanpa penanda pengguna tidak tahu tabelnya masih memanjang. */
  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  /* Pagination ringkas: dua tombol, tanpa nomor halaman (UI_UX 4.8 disederhanakan
     untuk 360px). Keduanya 40px agar memenuhi area sentuh. */
  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-10 dari 128', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  ['Sebelumnya', 'Berikutnya'].forEach((label, i) => {
    const b = frame(foot, {
      w: 1, h: 40, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', i === 0 ? T.muted : T.text);
  });

  return content;
}

/* ============================ 44 · Mobile: drawer terbuka */
/* Keadaan drawer, digambar sebagai frame sendiri karena di FigCraft keluaran ini statis:
   drawer tertutup tidak dapat diperiksa. Isinya sama dengan sidebar desktop, ditambah
   pengguna dan tombol Keluar di dasar, serta tombol tutup 40px. */
export function mobileDrawer({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '44 · Mobile, Drawer',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk', mobile: true, drawerTerbuka: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Surat Masuk', 'h1', T.text);
  button(head, 'Tambah Surat Masuk', { iconName: 'plus', width: 'fill' });

  /* Kartu tabel diringkas: yang dibahas di frame ini drawer-nya, bukan isi tabel. */
  const card = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Daftar Surat Masuk'
  });
  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari surat', 'body', T.muted);
  frame(card, { w: 'fill', h: 'fill' });

  return content;
}

/* ========================= 45 · Mobile: Surat Masuk, Tambah */
/* Form satu kolom (UI_UX 9): kartu data di atas, unggah dokumen di bawah, tombol utama
   selebar penuh di dasar. Field tetap 36px tinggi agar label dan isi terbaca. */
export function mobileSuratMasukTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '45 · Mobile, Surat Masuk Tambah',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Tambah']), active: 'masuk', mobile: true
  });

  txt(content, 'Tambah Surat Masuk', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  /* Satu kolom: setiap field memakai lebar penuh, tidak ada pasangan sejajar. */
  field(card, { label: 'Nomor Agenda', value: '0149', required: true, wide: true });
  field(card, { label: 'Nomor Surat', placeholder: '100/9/11/2026', required: true, wide: true });
  field(card, { label: 'Tanggal Surat', value: '24 November 2026', required: true, wide: true });
  field(card, { label: 'Tanggal Diterima', value: '24 November 2026', required: true, wide: true });
  field(card, { label: 'Asal Surat', placeholder: 'Nama instansi pengirim', required: true, wide: true });
  field(card, { label: 'Perihal', placeholder: 'Ringkasan isi surat', required: true, wide: true });

  const docCard = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Surat', 'h3', T.text);
  fileUpload(docCard, { label: 'File Surat', required: true });
  paragraph(docCard, 'Hanya berkas PDF, maksimal 10 MB.', 'helper', T.muted, 'fill');

  /* Tombol utama selebar penuh di dasar form (UI_UX 9). Urutan tetap Batal lalu Simpan. */
  button(content, 'Simpan', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ========================= 46 · Mobile: Surat Masuk, Detail */
/* Satu kolom (UI_UX 5.3): informasi dulu, dokumen kemudian. Pratinjau PDF di 360px
   tidak ditanam penuh; UI_UX 7 meminta tombol "Buka Dokumen" bila pratinjau tertanam
   terasa tidak nyaman, dan di sini tombol itu yang dipakai. */
export function mobileSuratMasukDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '46 · Mobile, Surat Masuk Detail',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Detail']), active: 'masuk', mobile: true
  });

  /* Judul panjang akan membungkus; perihal dipakai sebagai judul halaman. */
  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  paragraph(head, 'Undangan Rapat Koordinasi Program', 'h1', T.text, 'fill');
  button(head, 'Berikan Disposisi', { iconName: 'forward', width: 'fill' });

  infoCard(content, 'Informasi Surat', [
    ['Nomor Agenda', '0148'],
    ['Nomor Surat', '100/9/11/2026'],
    ['Tanggal Surat', '20 November 2026'],
    ['Tanggal Diterima', '22 November 2026'],
    ['Asal Surat', 'Instansi Contoh 1'],
    ['Perihal', 'Undangan Rapat Koordinasi Program'],
    ['Dicatat oleh', 'Pegawai Contoh 2']
  ], { labelW: 108, gap: 8 });

  infoCard(content, 'Disposisi Surat Ini', [
    ['Pegawai Contoh 3', 'Menunggu', 'warn'],
    ['Pegawai Contoh 4', 'Diproses', 'info']
  ], { labelW: 108, gap: 8 });

  /* Kartu dokumen dengan tombol Buka, bukan pratinjau tertanam. */
  const doc = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Dokumen Surat'
  });
  setP([doc], { sizingV: 'hug' });
  txt(doc, 'Dokumen Surat', 'h3', T.text);
  hline(doc);

  const fileRow = frame(doc, { w: 'fill', h: 44, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'file-row' });
  icon(fileRow, 'file-text', 18, T.muted);
  const meta = frame(fileRow, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0 });
  setP([meta], { sizingV: 'hug' });
  txt(meta, 'surat-undangan-rapat.pdf', 'bodySm', T.text);
  txt(meta, 'PDF · 248 KB', 'helper', T.muted);

  button(doc, 'Buka Dokumen', { variant: 'secondary', iconName: 'maximize-2', width: 'fill' });
  paragraph(doc, 'Dokumen dibuka pada tab baru melalui tautan terotorisasi.', 'helper', T.muted, 'fill');

  return content;
}

/* ========================= 47 · Mobile: panel filter */
/* Isi lembar filter mobile: satu kolom. Rentang tanggal ditumpuk (dua field sejajar
   berdesakan di 328px); field lain memakai selectField yang sama dengan desktop. */
function filterSheetBody(body, fields) {
  fields.forEach(f => {
    if (f.kind === 'range') {
      txt(body, f.label, 'label', T.text);
      f.items.forEach(([label, value]) => {
        const wrap = frame(body, { w: 'fill', h: 60, layout: 'vertical', gap: 4 });
        txt(wrap, label, 'helper', T.muted);
        const box = frame(wrap, {
          w: 'fill', h: 36, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
          fill: T.surface, stroke: T.border, radius: 4, name: 'input'
        });
        txt(box, value, 'body', T.text, num());
      });
    } else {
      selectField(body, { label: f.label, value: f.value });
    }
  });
}

/* Lembar filter (bottom sheet) untuk daftar ponsel mana pun. Di 360px popover tidak bisa
   "menempel di kanan" tombol Filter; seluruh lebar layar sudah dipakai, jadi bentuknya
   lembar dari bawah selebar layar dengan overlay 40% di belakang. Aksi tetap
   [Atur Ulang] [Terapkan]. Dipakai frame 47 dan filter per modul (79-83). */
export function mobileFilterSheet(screen, { fields, top = 400 }) {
  const overlay = frame(screen, {
    w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const sheet = frame(overlay, {
    w: MOBILE_W, h: 'hug', x: 0, y: top, absolute: true,
    layout: 'vertical', gap: 0, fill: T.surface, radius: 4,
    shadow: SHADOW_MODAL, name: 'Panel Filter'
  });
  setP([sheet], { sizingV: 'hug' });

  const sheetHead = frame(sheet, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([sheetHead], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(sheetHead, 'Filter', 'h2', T.text);
  frame(sheetHead, { w: 'fill', h: 1 });
  const close = frame(sheetHead, {
    w: 40, h: 40, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center', radius: 4, name: 'button/Tutup'
  });
  icon(close, 'x', 20, T.muted);

  const body = frame(sheet, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 16, name: 'isi-filter' });
  setP([body], { sizingV: 'hug' });
  filterSheetBody(body, fields);

  const foot = frame(sheet, { w: 'fill', h: 72, layout: 'horizontal', gap: 8, pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  button(foot, 'Atur Ulang', { variant: 'secondary', width: 'fill' });
  button(foot, 'Terapkan', { width: 'fill' });

  return sheet;
}

/* Latar daftar yang dikosongkan di belakang lembar filter: judul, aksi utama, kartu
   daftar tanpa isi. Sama dengan pola frame 47 supaya filter tidak terlihat sebagai
   halaman kosong. */
function mobileFilterBackdrop(content, title, actionLabel) {
  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, title, 'h1', T.text);
  button(head, actionLabel, { iconName: 'plus', width: 'fill' });

  const card = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: `Daftar ${title}`
  });
  frame(card, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  frame(card, { w: 'fill', h: 'fill' });
}

export function mobileFilter({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '47 · Mobile, Panel Filter',
    crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk', mobile: true
  });

  mobileFilterBackdrop(content, 'Surat Masuk', 'Tambah Surat Masuk');
  mobileFilterSheet(screen, { fields: FILTER_FIELDS.masuk });

  return content;
}

/* Filter per modul di 360px: alur yang sama dengan desktop (frame 32-35, 40), hanya
   daftar di belakangnya yang berganti modul. Isi field diambil dari FILTER_FIELDS,
   sumber yang sama dengan panel filter desktop, jadi tidak ada dua daftar field. */
function mobileFilterFor({ x = 0, y = 0, name, crumb, active, title, actionLabel, fields }) {
  const { screen, content } = screenShell({ x, y, name, crumb: crumbText(crumb), active, mobile: true });
  mobileFilterBackdrop(content, title, actionLabel);
  mobileFilterSheet(screen, { fields });
  return content;
}

export function mobileFilterSuratKeluar({ x = 0, y = 0 } = {}) {
  return mobileFilterFor({
    x, y, name: '79 · Mobile, Filter Surat Keluar',
    crumb: ['E-Surat', 'Surat Keluar'], active: 'keluar',
    title: 'Surat Keluar', actionLabel: 'Buat Nomor Surat', fields: FILTER_FIELDS.keluar
  });
}

export function mobileFilterDisposisi({ x = 0, y = 0 } = {}) {
  return mobileFilterFor({
    x, y, name: '80 · Mobile, Filter Disposisi',
    crumb: ['E-Surat', 'Disposisi'], active: 'disposisi',
    title: 'Disposisi', actionLabel: 'Tambah Disposisi', fields: FILTER_FIELDS.disposisi
  });
}

export function mobileFilterNotaDinas({ x = 0, y = 0 } = {}) {
  return mobileFilterFor({
    x, y, name: '81 · Mobile, Filter Nota Dinas',
    crumb: ['E-Surat', 'Nota Dinas'], active: 'nota',
    title: 'Nota Dinas', actionLabel: 'Tambah Nota Dinas', fields: FILTER_FIELDS.nota
  });
}

export function mobileFilterPegawai({ x = 0, y = 0 } = {}) {
  return mobileFilterFor({
    x, y, name: '82 · Mobile, Filter Pegawai',
    crumb: ['Daftar Pegawai'], active: 'pegawai',
    title: 'Daftar Pegawai', actionLabel: 'Tambah Pegawai', fields: FILTER_FIELDS.pegawai
  });
}

export function mobileFilterPengguna({ x = 0, y = 0 } = {}) {
  return mobileFilterFor({
    x, y, name: '83 · Mobile, Filter Pengguna',
    crumb: ['Pengguna & Hak Akses'], active: 'pengguna',
    title: 'Pengguna & Hak Akses', actionLabel: 'Tambah Pengguna', fields: FILTER_FIELDS.pengguna
  });
}

/* ========================= 48 · Mobile: Dashboard (Admin Utama) */
/* Dashboard ponsel (UI_UX 5.2 dan 9): kartu ringkasan menjadi 2 per baris, dan dua panel
   yang berdampingan di desktop ditumpuk menjadi satu kolom. Isi dan istilahnya sama,
   tidak ada kartu atau panel tambahan. */
export function mobileDashboard({ x = 0, y = 0, name = '48 · Mobile, Dashboard', konfirmasiKeluar = false, keluarDitekan = false } = {}) {
  const { content } = screenShell({
    x, y, name, crumb: 'Dashboard', active: 'dashboard', mobile: true,
    konfirmasiKeluar, keluarDitekan
  });

  txt(content, 'Dashboard', 'h1', T.text);
  txt(content, 'Data per 24 November 2026', 'helper', T.mutedOnBg);

  /* Dua kolom: grid dengan track 1fr agar kedua kartu sama lebar di 328px. */
  const stats = frame(content, {
    w: 'fill', h: 'hug', layout: 'grid', gridColumns: 2, gridRows: 2,
    columnTracks: ['1fr', '1fr'], gap: 12, crossGap: 12, name: 'Ringkasan'
  });
  setP([stats], { sizingV: 'hug' });
  [['Surat Masuk', '128'], ['Surat Keluar', '96'], ['Disposisi', '42'], ['Pegawai', '37']]
    .forEach(([label, value]) => statCard(stats, label, value));

  /* Panel ditumpuk: di 360px dua panel berdampingan akan menyisakan 158px per panel,
     tidak cukup untuk tabel ringkas.

     Jumlah baris dibatasi supaya seluruh halaman pas dalam satu viewport 800px. Dengan
     dua panel penuh, panel kedua akan terpotong di tengah baris dan terlihat seperti
     cacat, padahal hanya perlu digulir. Di aplikasi sebenarnya halaman ini bergulir;
     frame ini menampilkan susunan yang muat supaya tata letaknya terbaca utuh.
     Hitungannya: 180 (kartu) + 12 + 258 (panel 3 baris) + 12 + 214 (panel 2 baris)
     = 676 dari 712px ruang isi. */
  dataPanel(content, {
    name: 'Aktivitas terbaru',
    width: 'fill',
    cols: [
      { l: 'Aktivitas', w: 200 },
      { l: 'Waktu', w: 88 }
    ],
    rows: [
      [{ v: 'Surat keluar diterbitkan', style: 'bodySm' }, { v: '15.10', style: 'helper' }],
      [{ v: 'Disposisi dibuat', style: 'bodySm' }, { v: '14.30', style: 'helper' }],
      [{ v: 'Status disposisi diperbarui', style: 'bodySm' }, { v: '11.20', style: 'helper' }]
    ],
    foot: 'Menampilkan 1-3 dari 8 data'
  });

  dataPanel(content, {
    name: 'Ringkasan disposisi',
    width: 'fill',
    cols: [
      { l: 'Perihal', w: 168 },
      { l: 'Status', w: 80 }
    ],
    rows: [
      [{ v: 'Undangan Rapat Koordinasi', style: 'bodySm' }, tag('Menunggu', 'warn')],
      [{ v: 'Permintaan Data Kepegawaian', style: 'bodySm' }, tag('Diproses', 'info')]
    ],
    foot: 'Menampilkan 1-2 dari 42 data'
  });

  return content;
}

/* ============================ 49 · Mobile: Login */
/* Login di 360px: kartu 400px tidak muat, jadi kartu memakai lebar penuh dengan
   padding luar 16px. Isi dan aturannya tidak berubah dari UI_UX 5.1. */
export function mobileLogin({ x = 0, y = 0, galat = false } = {}) {
  const screen = frame(null, {
    x, y, w: MOBILE_W, h: MOBILE_H, fill: T.bg, layout: 'vertical',
    mainAlign: 'center', crossAlign: 'center', pad: 16, name: galat ? '49 · Mobile, Login Galat' : '49 · Mobile, Login'
  });

  const card = frame(screen, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 16, pad: 24,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Login'
  });
  setP([card], { sizingV: 'hug' });

  const brand = frame(card, { w: 'fill', h: 40, layout: 'horizontal', gap: 12, crossAlign: 'center', name: 'Brand' });
  logo(brand, 32);
  const brandText = frame(brand, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0 });
  setP([brandText], { sizingV: 'hug' });
  txt(brandText, 'Dashboard TAPEM', { fontSize: 18, fontStyle: 'Semibold', lineHeight: 24 }, T.text);
  txt(brandText, 'Pemerintah Kabupaten PALI', 'helper', T.muted);

  hline(card);

  txt(card, 'Masuk', 'h1', T.text);
  paragraph(card, 'Gunakan akun yang diberikan oleh admin.', 'helper', T.muted, 'fill');

  field(card, {
    label: 'Username atau Email',
    value: galat ? 'pegawai.contoh1' : '',
    placeholder: 'Masukkan username atau email', required: true, wide: true
  });

  const passWrap = frame(card, { w: 'fill', h: galat ? 92 : 72, layout: 'vertical', gap: 6, name: 'field/Kata Sandi' });
  const passLab = frame(passWrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(passLab, 'Kata Sandi', 'label', T.text);
  txt(passLab, '*', 'label', T.danFg);
  const passBox = frame(passWrap, {
    w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surface, stroke: galat ? T.danBorder : T.border, radius: 4, name: 'input-sandi'
  });
  txt(passBox, galat ? '••••••••' : '••••••••••', 'body', galat ? T.text : T.muted);
  frame(passBox, { w: 'fill', h: 1 });
  icon(passBox, 'eye', 16, T.muted);

  if (galat) alertBox(card, { tone: 'dan', message: 'Username atau kata sandi salah.' });

  /* Tombol Masuk selebar penuh: satu-satunya aksi di layar ini (UI_UX 9). */
  button(card, 'Masuk', { width: 'fill' });

  return screen;
}

/* ==================== 50 · Mobile: Dashboard, Atasan */
/* Isi mengikuti UI_UX 5.2 untuk Atasan, ditumpuk satu kolom. Kartu ringkasan 2 per baris.
   Tiga panel di desktop menjadi tiga panel berurutan, dengan jumlah baris dibatasi agar
   susunannya terbaca utuh dalam satu viewport (halaman sebenarnya bergulir). */
export function mobileDashboardAtasan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '50 · Mobile, Dashboard Atasan', crumb: 'Dashboard', active: 'dashboard',
    user: { name: 'Pegawai Contoh 8', role: 'Atasan' }, pengguna: false, mobile: true
  });

  txt(content, 'Dashboard', 'h1', T.text);
  txt(content, 'Data per 24 November 2026', 'helper', T.mutedOnBg);

  const stats = frame(content, {
    w: 'fill', h: 'hug', layout: 'grid', gridColumns: 2, gridRows: 2,
    columnTracks: ['1fr', '1fr'], gap: 12, crossGap: 12, name: 'Ringkasan'
  });
  setP([stats], { sizingV: 'hug' });
  [['Surat Masuk', '128'], ['Disposisi belum selesai', '9'], ['Mendekati tenggat', '3'], ['Surat Keluar', '96']]
    .forEach(([label, value]) => statCard(stats, label, value));

  dataPanel(content, {
    name: 'Surat masuk terbaru',
    width: 'fill',
    cols: [
      { l: 'Asal Surat', w: 148 },
      { l: 'Tgl. Diterima', w: 132 }
    ],
    rows: [
      [{ v: 'Instansi Contoh 1', style: 'bodySm' }, { v: '22 November 2026', style: 'helper' }],
      [{ v: 'Instansi Contoh 2', style: 'bodySm' }, { v: '21 November 2026', style: 'helper' }],
      [{ v: 'Instansi Contoh 3', style: 'bodySm' }, { v: '20 November 2026', style: 'helper' }]
    ],
    foot: 'Menampilkan 1-3 dari 128 data'
  });

  dataPanel(content, {
    name: 'Disposisi belum ditindaklanjuti',
    width: 'fill',
    cols: [
      { l: 'Perihal', w: 168 },
      { l: 'Tenggat', w: 112 }
    ],
    rows: [
      [{ v: 'Undangan Rapat Koordinasi', style: 'bodySm' }, late('23 November 2026')],
      [{ v: 'Permintaan Data Kepegawaian', style: 'bodySm' }, near('25 November 2026')]
    ],
    foot: 'Menampilkan 1-2 dari 9 data'
  });

  return content;
}

/* ==================== 51 · Mobile: Dashboard, Staf */
/* Satu panel "Disposisi saya" (UI_UX 5.2), ditumpuk. Kolom dipersempit agar muat di
   328px, tetapi tabelnya tetap bergulir bila isinya panjang. */
export function mobileDashboardStaf({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '51 · Mobile, Dashboard Staf', crumb: 'Dashboard', active: 'dashboard',
    user: { name: 'Pegawai Contoh 9', role: 'Staf' }, pengguna: false, mobile: true
  });

  txt(content, 'Dashboard', 'h1', T.text);
  txt(content, 'Data per 24 November 2026', 'helper', T.mutedOnBg);

  const stats = frame(content, {
    w: 'fill', h: 'hug', layout: 'grid', gridColumns: 2, gridRows: 2,
    columnTracks: ['1fr', '1fr'], gap: 12, crossGap: 12, name: 'Ringkasan'
  });
  setP([stats], { sizingV: 'hug' });
  [['Disposisi diterima', '18'], ['Belum dikerjakan', '4'], ['Sedang diproses', '2'], ['Mendekati tenggat', '3']]
    .forEach(([label, value]) => statCard(stats, label, value));

  /* Panel memakai wadah bergulir seperti tabel daftar di mobile: kolom tidak
     dipersempit sampai memotong isi. */
  /* Kartu memakai tinggi 'hug', bukan 'fill': dengan 'fill' tabel melar mengisi sisa
     layar dan menyisakan ruang kosong besar di bawah tiga baris. */
  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Disposisi saya'
  });
  setP([card], { sizingV: 'hug' });

  const head = frame(card, { w: 'fill', h: 48, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([head], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(head, 'Disposisi saya', 'h3', T.text);

  const scroller = frame(card, { w: 'fill', h: 'hug', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  setP([scroller], { sizingV: 'hug' });
  const table = frame(scroller, { w: 640, h: 'hug', layout: 'vertical', name: 'Tabel' });
  setP([table], { sizingV: 'hug' });

  const cols = [
    { l: 'Perihal', w: 220 },
    { l: 'Pemberi', w: 140 },
    { l: 'Tenggat', w: 132 },
    { l: 'Status', w: 100 }
  ];
  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'hug', layout: 'vertical', name: 'tbody' });
  setP([body], { sizingV: 'hug' });
  [
    ['Undangan Rapat Koordinasi Program', 'Pegawai Contoh 8', late('23 November 2026'), tag('Menunggu', 'warn')],
    ['Permintaan Data Kepegawaian', 'Pegawai Contoh 8', near('25 November 2026'), tag('Diproses', 'info')],
    ['Penyampaian Laporan Triwulan III', 'Pegawai Contoh 8', near('26 November 2026'), tag('Menunggu', 'warn')]
  ].forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => tableCell(row, raw, cols[i]));
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, 'Menampilkan 1-3 dari 18 data', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  txt(foot, 'Berikutnya', 'label', T.primary);

  return content;
}

/* ======================= 52 · Mobile: Surat Keluar, Daftar */
/* Alur Surat Keluar punya status Dialokasikan, jadi daftar mobile memuat kolom Status
   dan Dokumen seperti versi desktop. Tabel tetap 1128px di dalam wadah bergulir. */
export function mobileSuratKeluarDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '52 · Mobile, Surat Keluar Daftar',
    crumb: crumbText(['E-Surat', 'Surat Keluar']), active: 'keluar', mobile: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Surat Keluar', 'h1', T.text);
  button(head, 'Buat Nomor Surat', { iconName: 'plus', width: 'fill' });

  const card = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Tabel Surat Keluar'
  });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari surat', 'body', T.muted);
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  const scroller = frame(card, { w: 'fill', h: 'fill', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  const table = frame(scroller, { w: 1128, h: 'fill', layout: 'vertical', name: 'Tabel' });

  /* Kolom sama dengan frame 13 versi desktop, supaya kedua lebar membaca data yang sama. */
  const cols = [
    { l: 'Nomor Surat', w: 132 },
    { l: 'Tgl. Surat', w: 128 },
    { l: 'Perihal', w: 212 },
    { l: 'Tujuan', w: 146 },
    { l: 'Jenis', w: 108 },
    { l: 'Dicatat Oleh', w: 128 },
    { l: 'Status', w: 108 },
    { l: 'Dokumen', w: 86 },
    { l: 'Aksi', w: 80, align: 'right' }
  ];

  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });

  /* Empat baris mewakili tiga status: Dialokasikan, Tercatat, Dibatalkan. Kolom Aksi
     ditambahkan terpisah karena rata kanan dan lebarnya kolom terakhir. */
  const mrows = [
    ['100/5/11/2026', '24 November 2026', 'Permohonan Data Kepegawaian', 'Instansi Contoh 1', 'Permohonan', 'Pegawai Contoh 1', tag('Dialokasikan', 'warn'), { v: 'Belum ada', style: 'helper', color: T.muted }],
    ['100/4/11/2026', '24 November 2026', 'Undangan Rapat Koordinasi', 'Instansi Contoh 2', 'Undangan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), { v: 'PDF', style: 'label', color: T.primary }],
    ['100/3/11/2026', '22 November 2026', 'Penyampaian Laporan Triwulan III', 'Instansi Contoh 3', 'Laporan', 'Pegawai Contoh 2', tag('Tercatat', 'ok'), { v: 'PDF', style: 'label', color: T.primary }],
    ['100/1/11/2026', '18 November 2026', 'Pemberitahuan Perubahan Jadwal', 'Instansi Contoh 1', 'Pemberitahuan', 'Pegawai Contoh 1', tag('Dibatalkan', 'neutral'), { v: 'Belum ada', style: 'helper', color: T.muted }]
  ];

  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells
      .map((v, i) => (typeof v !== 'string' ? v : i === 1 ? { v, style: 'helper' } : { v, style: 'bodySm' }))
      .forEach((raw, i) => tableCell(row, raw, cols[i]));
    tableCell(row, act(), cols[8]);
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-10 dari 96', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  ['Sebelumnya', 'Berikutnya'].forEach((label, i) => {
    const b = frame(foot, {
      w: 1, h: 40, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', i === 0 ? T.muted : T.text);
  });

  return content;
}

/* ==================== 53 · Mobile: Surat Keluar, Buat Nomor */
/* Tanggal dan periode ditumpuk, bukan sejajar seperti desktop: pada 328px dua field
   dengan teks bantu tidak akan terbaca. */
export function mobileSuratKeluarBuatNomor({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '53 · Mobile, Surat Keluar Buat Nomor',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Buat Nomor']), active: 'keluar', mobile: true
  });

  txt(content, 'Buat Nomor Surat', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Buat Nomor'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Awal', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  field(card, {
    label: 'Tanggal Surat', value: '24 November 2026', required: true, wide: true,
    hint: 'Tanggal yang akan tercantum pada surat.'
  });
  field(card, {
    label: 'Periode Nomor', value: 'November 2026', readOnly: true, wide: true,
    hint: 'Diambil dari tanggal surat, bukan tanggal hari ini.'
  });
  field(card, { label: 'Perihal Surat', value: 'Undangan Rapat Koordinasi', required: true, wide: true });

  alertBox(card, {
    tone: 'info',
    message: 'Nomor diberikan sebelum dokumen surat dibuat. Penandatanganan tetap dilakukan di luar aplikasi.'
  });

  const info = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Cara Kerja Penomoran'
  });
  setP([info], { sizingV: 'hug' });
  txt(info, 'Cara Kerja Penomoran', 'h3', T.text);
  hline(info);
  infoCard(info, 'Periode', [
    ['Kode TAPEM', '100'],
    ['Bulan dan tahun', 'Dari tanggal surat'],
    ['Nomor urut', 'Mulai dari 1, direset tiap bulan'],
    ['Format', '100/1/11/2026']
  ], { labelW: 108, gap: 8 });

  button(content, 'Ambil Nomor', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ================== 54 · Mobile: Surat Keluar, Nomor Dialokasikan */
export function mobileSuratKeluarNomor({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '54 · Mobile, Surat Keluar Nomor Dialokasikan',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Buat Nomor']), active: 'keluar', mobile: true
  });

  txt(content, 'Nomor Surat Dialokasikan', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Nomor Surat'
  });
  setP([card], { sizingV: 'hug' });
  txt(card, 'Nomor Surat', 'h3', T.text);
  hline(card);

  /* Nomor dan tombol Salin ditumpuk: nomor 24px butuh sekitar 170px, tombol Salin
     sekitar 120px, tidak muat sebaris dalam 328px dikurangi padding. */
  const box = frame(card, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16,
    fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'kotak-nomor'
  });
  setP([box], { sizingV: 'hug' });
  txt(box, '100/5/11/2026', 'numLg', T.text, num());
  button(box, 'Salin Nomor', { variant: 'secondary', width: 'fill' });

  alertBox(card, {
    tone: 'warn',
    message: 'Nomor sudah dialokasikan dan tidak dapat digunakan kembali, termasuk bila surat batal dibuat.'
  });

  infoCard(card, 'Data Terkunci', [
    ['Tanggal Surat', '24 November 2026'],
    ['Periode', 'November 2026'],
    ['Perihal', 'Undangan Rapat Koordinasi'],
    ['Status', 'Dialokasikan', 'warn']
  ], { labelW: 108, gap: 8 });

  paragraph(card,
    'Bila tanggal surat ternyata salah, batalkan nomor ini lalu ambil nomor baru dengan tanggal yang benar.',
    'helper', T.muted, 'fill');

  /* Langkah berikutnya tetap tampil: di ponsel pengguna sering meninggalkan aplikasi
     untuk membuat dokumen, jadi pengingat ini lebih penting daripada di desktop. */
  const steps = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Langkah Berikutnya'
  });
  setP([steps], { sizingV: 'hug' });
  txt(steps, 'Langkah Berikutnya', 'h3', T.text);
  [
    'Buat dan tandatangani surat di luar aplikasi.',
    'Buka Detail Surat Keluar, lengkapi data, unggah PDF final.',
    'Status berubah menjadi Tercatat setelah tersimpan.'
  ].forEach((line, i) => {
    const row = frame(steps, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8, crossAlign: 'min' });
    setP([row], { sizingV: 'hug' });
    txt(row, `${i + 1}.`, 'bodySm', T.muted, num());
    paragraph(row, line, 'bodySm', T.text, 'fill');
  });

  button(content, 'Lengkapi Pencatatan', { width: 'fill' });
  button(content, 'Lihat Daftar', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ==================== 55 · Mobile: Surat Keluar, Lengkapi */
export function mobileSuratKeluarLengkapi({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '55 · Mobile, Surat Keluar Lengkapi',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Lengkapi']), active: 'keluar', mobile: true
  });

  txt(content, 'Lengkapi Pencatatan', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  field(card, {
    label: 'Nomor Surat', value: '100/4/11/2026', readOnly: true, wide: true,
    hint: 'Sudah dialokasikan. Nomor tidak dapat diubah.'
  });
  field(card, {
    label: 'Tanggal Surat', value: '24 November 2026', readOnly: true, wide: true,
    hint: 'Bila tanggal salah, batalkan nomor lalu ambil nomor baru.'
  });
  field(card, { label: 'Perihal', value: 'Undangan Rapat Koordinasi', required: true, wide: true });
  field(card, { label: 'Tujuan', placeholder: 'Instansi atau pihak penerima', required: true, wide: true });
  selectField(card, { label: 'Jenis Surat', value: 'Undangan', required: true });
  field(card, { label: 'Dicatat Oleh', value: 'Pegawai Contoh 1', readOnly: true, wide: true });

  const docCard = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Final', 'h3', T.text);
  fileUpload(docCard, {
    label: 'File Surat', required: true,
    fileName: 'surat-undangan-rapat.pdf', fileMeta: 'PDF · 312 KB'
  });
  paragraph(docCard, 'Unggah PDF yang sudah ditandatangani.', 'helper', T.muted, 'fill');

  button(content, 'Simpan Pencatatan', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ======================== 56 · Mobile: Surat Keluar, Detail */
export function mobileSuratKeluarDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '56 · Mobile, Surat Keluar Detail',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Detail']), active: 'keluar', mobile: true
  });

  txt(content, '100/5/11/2026', 'h1', T.text);

  /* Status Dialokasikan: aksi utama adalah melengkapi pencatatan (UI_UX 4.1). */
  button(content, 'Lengkapi Pencatatan', { iconName: 'check', width: 'fill' });

  infoCard(content, 'Informasi Surat Keluar', [
    ['Nomor Surat', '100/5/11/2026'],
    ['Tanggal Surat', '24 November 2026'],
    ['Perihal', 'Permohonan Data Kepegawaian'],
    ['Tujuan', 'Instansi Contoh 1'],
    ['Jenis Surat', 'Permohonan'],
    ['Status', 'Dialokasikan', 'warn'],
    ['Dicatat Oleh', 'Pegawai Contoh 1']
  ], { labelW: 108, gap: 8 });

  const ket = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
  setP([ket], { sizingV: 'hug' });
  txt(ket, 'Keterangan', 'label', T.muted);
  paragraph(ket, 'Nomor dialokasikan untuk permohonan data. Dokumen final belum diunggah.',
    'body', T.text, 'fill');

  /* Pembatalan ditaruh paling bawah: aksi merusak tidak boleh berdekatan dengan aksi
     utama yang sering ditekan. */
  const cancel = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Pembatalan Nomor'
  });
  setP([cancel], { sizingV: 'hug' });
  txt(cancel, 'Pembatalan Nomor', 'h3', T.text);
  hline(cancel);
  paragraph(cancel,
    'Nomor yang dibatalkan tetap tercatat dan tidak dapat dialokasikan ulang. Alasan wajib diisi.',
    'bodySm', T.text, 'fill');
  button(cancel, 'Batalkan Nomor', { variant: 'danger', iconName: 'x', width: 'fill' });

  return content;
}


/* ========================= 57 · Mobile: Nota Dinas, Daftar */
/* Nomor memakai bulan Romawi dan urut tahunan (spesifikasi 30 November 2026). Kolom sama
   dengan frame 36; tabel tetap 1128px di dalam wadah bergulir 328px. */
export function mobileNotaDinasDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '57 · Mobile, Nota Dinas Daftar',
    crumb: crumbText(['E-Surat', 'Nota Dinas']), active: 'nota', mobile: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Nota Dinas', 'h1', T.text);
  button(head, 'Tambah Nota Dinas', { iconName: 'plus', width: 'fill' });

  const card = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Tabel Nota Dinas'
  });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari nota dinas', 'body', T.muted);
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  const scroller = frame(card, { w: 'fill', h: 'fill', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  const table = frame(scroller, { w: 1128, h: 'fill', layout: 'vertical', name: 'Tabel' });

  /* Kolom sama dengan frame 36 (total 1128px). */
  const cols = [
    { l: 'Nomor Nota Dinas', w: 168 },
    { l: 'Tanggal', w: 136 },
    { l: 'Perihal', w: 268 },
    { l: 'Tujuan', w: 158 },
    { l: 'Dicatat Oleh', w: 148 },
    { l: 'Status', w: 108 },
    { l: 'Dokumen', w: 74 },
    { l: 'Aksi', w: 68, align: 'right' }
  ];

  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });

  /* Nomor dari simulasi counter tahunan: 100/1/I/2026 sampai 100/4/XI/2026, lalu
     100/1/I/2027 setelah reset tahun. Beberapa baris ditampilkan agar gulir mendatar
     terbukti. */
  const docCell = (label) => (label === 'PDF'
    ? { v: 'PDF', style: 'label', color: T.primary }
    : { v: 'Belum ada', style: 'helper', color: T.muted });

  const mrows = [
    ['100/4/XI/2026', '24 November 2026', 'Permohonan Data Dukung Evaluasi Program', 'Bagian Perencanaan', 'Pegawai Contoh 1', tag('Tercatat', 'ok'), 'PDF'],
    ['100/3/III/2026', '20 Maret 2026', 'Undangan Rapat Koordinasi Internal', 'Seluruh Bidang', 'Pegawai Contoh 2', tag('Tercatat', 'ok'), 'PDF'],
    ['100/2/II/2026', '15 Februari 2026', 'Penyampaian Jadwal Kegiatan Triwulan', 'Sekretariat', 'Pegawai Contoh 1', tag('Dibatalkan', 'neutral'), 'Belum ada'],
    ['100/1/I/2026', '10 Januari 2026', 'Permintaan Konfirmasi Data Pegawai', 'Bagian Kepegawaian', 'Pegawai Contoh 3', tag('Tercatat', 'ok'), 'PDF'],
    ['100/5/XI/2026', '25 November 2026', 'Pemberitahuan Perubahan Jadwal Rapat', 'Bagian Umum', 'Pegawai Contoh 2', tag('Dialokasikan', 'warn'), 'Belum ada']
  ];

  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => {
      if (i === 6) return tableCell(row, docCell(raw), cols[6]);
      const cell = typeof raw === 'string'
        ? { v: raw, style: i === 1 ? 'helper' : 'bodySm' }
        : raw;
      return tableCell(row, cell, cols[i]);
    });
    tableCell(row, act(), cols[7]);
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-5 dari 5', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  ['Sebelumnya', 'Berikutnya'].forEach((label, i) => {
    const b = frame(foot, {
      w: 1, h: 40, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', i === 0 ? T.muted : T.text);
  });

  return content;
}

/* ========================= 58 · Mobile: Nota Dinas, Tambah */
export function mobileNotaDinasTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '58 · Mobile, Nota Dinas Tambah',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Tambah']), active: 'nota', mobile: true
  });

  txt(content, 'Tambah Nota Dinas', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Nota Dinas'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Nota Dinas', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  /* Nomor dan tanggal ditumpuk; keduanya sebelumnya sejajar di desktop. */
  field(card, {
    label: 'Nomor Nota Dinas', value: '100/5/XI/2026', readOnly: true, wide: true,
    hint: 'Dibuat otomatis. Nomor urut berlanjut satu tahun.'
  });
  field(card, {
    label: 'Tanggal Nota Dinas', value: '25 November 2026', required: true, wide: true,
    hint: 'Bulan Romawi pada nomor mengikuti tanggal ini.'
  });
  field(card, { label: 'Perihal', placeholder: 'Ringkasan isi nota dinas', required: true, wide: true });
  field(card, { label: 'Tujuan', placeholder: 'Bagian atau pihak penerima', required: true, wide: true });

  alertBox(card, {
    tone: 'info',
    message: 'Nomor urut berlanjut satu tahun dan di-reset pada tahun baru. Counter terpisah dari Surat Keluar.'
  });

  const docCard = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Nota Dinas', 'h3', T.text);
  fileUpload(docCard, { label: 'File Nota Dinas', required: true });
  paragraph(docCard, 'Hanya berkas PDF, maksimal 10 MB.', 'helper', T.muted, 'fill');

  button(content, 'Simpan Nota Dinas', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ========================= 59 · Mobile: Nota Dinas, Detail */
/* Pratinjau PDF tidak ditanam di 360px; memakai tombol Buka Dokumen seperti frame 46. */
export function mobileNotaDinasDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '59 · Mobile, Nota Dinas Detail',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Detail']), active: 'nota', mobile: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, '100/4/XI/2026', 'h1', T.text);
  button(head, 'Ubah Metadata', { variant: 'secondary', iconName: 'pencil', width: 'fill' });

  infoCard(content, 'Informasi Nota Dinas', [
    ['Nomor Nota Dinas', '100/4/XI/2026'],
    ['Tanggal', '24 November 2026'],
    ['Perihal', 'Permohonan Data Dukung Evaluasi Program'],
    ['Tujuan', 'Bagian Perencanaan'],
    ['Status', 'Tercatat', 'ok'],
    ['Dicatat Oleh', 'Pegawai Contoh 1']
  ], { labelW: 108, gap: 8 });

  const ket = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
  setP([ket], { sizingV: 'hug' });
  txt(ket, 'Keterangan', 'label', T.muted);
  paragraph(ket, 'Data dukung diminta untuk kelengkapan evaluasi program triwulan IV.',
    'body', T.text, 'fill');

  /* Dokumen lewat tombol Buka, bukan pratinjau tertanam (UI_UX 7 untuk layar sempit). */
  const doc = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Dokumen Nota Dinas'
  });
  setP([doc], { sizingV: 'hug' });
  txt(doc, 'Dokumen Nota Dinas', 'h3', T.text);
  hline(doc);
  const fileRow = frame(doc, { w: 'fill', h: 44, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'file-row' });
  icon(fileRow, 'file-text', 18, T.muted);
  const meta = frame(fileRow, { w: 'fill', h: 'hug', layout: 'vertical', gap: 0 });
  setP([meta], { sizingV: 'hug' });
  txt(meta, 'nota-dinas-evaluasi.pdf', 'bodySm', T.text);
  txt(meta, 'PDF · 186 KB', 'helper', T.muted);
  button(doc, 'Buka Dokumen', { variant: 'secondary', iconName: 'maximize-2', width: 'fill' });

  const masa = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Pembatalan Pencatatan'
  });
  setP([masa], { sizingV: 'hug' });
  txt(masa, 'Pembatalan Pencatatan', 'h3', T.text);
  hline(masa);
  paragraph(masa,
    'Nomor yang dibatalkan tetap tercatat dan tidak dapat dipakai ulang. Tidak ada penghapusan permanen.',
    'bodySm', T.text, 'fill');
  button(masa, 'Batalkan Nota Dinas', { variant: 'danger', iconName: 'x', width: 'fill' });

  return content;
}


/* ========================= 60 · Mobile: Daftar Pegawai */
/* Kolom persis PRD 5.2.A, sama dengan frame 07. Tabel tetap 1128px di dalam wadah
   bergulir 328px; memaksa 8 kolom ke 328px akan memotong nama dan NIP. */
export function mobilePegawaiDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '60 · Mobile, Daftar Pegawai',
    crumb: 'Daftar Pegawai', active: 'pegawai', mobile: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Daftar Pegawai', 'h1', T.text);
  button(head, 'Tambah Pegawai', { iconName: 'plus', width: 'fill' });

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Tabel Pegawai'
  });
  setP([card], { sizingV: 'hug' });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari nama atau NIP', 'body', T.muted);
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  const scroller = frame(card, { w: 'fill', h: 'hug', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  setP([scroller], { sizingV: 'hug' });
  const table = frame(scroller, { w: 1128, h: 'hug', layout: 'vertical', name: 'Tabel' });
  setP([table], { sizingV: 'hug' });

  const cols = [
    { l: 'Nama Lengkap', w: 200 },
    { l: 'NIP', w: 148 },
    { l: 'Jabatan', w: 170 },
    { l: 'Pangkat/Golongan', w: 132 },
    { l: 'No. WhatsApp', w: 128 },
    { l: 'Status Kepegawaian', w: 140 },
    { l: 'Status Akun', w: 140 },
    { l: 'Aksi', w: 70, align: 'right' }
  ];

  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'hug', layout: 'vertical', name: 'tbody' });
  setP([body], { sizingV: 'hug' });

  /* Lima baris cukup untuk menunjukkan gulir mendatar dan ketiga status akun. */
  const mrows = [
    ['Pegawai Contoh 1', '198501 202001 1 001', 'Administrator Sistem', 'III/a', '0812-0000-0001', 'Tetap', tag('Aktif', 'ok')],
    ['Pegawai Contoh 2', '198702 202012 1 002', 'Pengelola Persuratan', 'III/b', '0812-0000-0002', 'Tetap', tag('Aktif', 'ok')],
    ['Pegawai Contoh 6', '199507 202301 1 006', 'Staf Teknis', 'II/b', '0812-0000-0006', 'Kontrak', tag('Belum Ada Akun', 'neutral')],
    ['Pegawai Contoh 9', '199311 202103 1 009', 'Staf Persuratan', 'II/c', '0812-0000-0009', 'Kontrak', tag('Aktif', 'ok')],
    ['Pegawai Contoh 10', '199612 202401 1 010', 'Staf Magang', '-', '0812-0000-0010', 'Kontrak', tag('Nonaktif', 'neutral')]
  ];

  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells
      .map((v, i) => (typeof v !== 'string' ? v : { v, style: 'bodySm', color: i === 1 ? T.muted : T.text }))
      .forEach((raw, i) => tableCell(row, raw, cols[i]));
    tableCell(row, act(), cols[7]);
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-10 dari 37', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  ['Sebelumnya', 'Berikutnya'].forEach((label, i) => {
    const b = frame(foot, {
      w: 1, h: 40, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', i === 0 ? T.muted : T.text);
  });

  return content;
}

/* ========================== 61 · Mobile: Detail Pegawai */
/* Empat kartu (UI_UX 5.7) ditumpuk satu kolom. Label dipersempit dari 180px menjadi
   108px karena kartu hanya 328px; nilai tetap membungkus. */
export function mobilePegawaiDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '61 · Mobile, Detail Pegawai',
    crumb: crumbText(['Daftar Pegawai', 'Detail']), active: 'pegawai', mobile: true
  });

  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Pegawai Contoh 3', 'h1', T.text);
  button(head, 'Ubah Data', { variant: 'secondary', iconName: 'pencil', width: 'fill' });

  const detail = { labelW: 108, gap: 8 };
  infoCard(content, 'Identitas Pegawai', [
    ['Nama Lengkap', 'Pegawai Contoh 3'],
    ['NIP', '199003 202101 1 003'],
    ['Tempat Lahir', 'Kota Contoh'],
    ['Tanggal Lahir', '12 Maret 1990'],
    ['Jenis Kelamin', 'Laki-laki']
  ], detail);

  infoCard(content, 'Informasi Kepegawaian', [
    ['Jabatan', 'Analis Kepegawaian'],
    ['Pangkat', 'Penata Muda'],
    ['Golongan', 'III/a'],
    ['Unit Kerja', 'Sekretariat'],
    ['Status Kepegawaian', 'Tetap']
  ], detail);

  infoCard(content, 'Informasi Kontak', [
    ['Nomor Telepon', '0812-0000-0003'],
    ['Nomor WhatsApp', '0812-0000-0003'],
    ['Email', 'pegawai.contoh3@contoh.go.id']
  ], detail);

  infoCard(content, 'Informasi Akun', [
    ['Username', 'pegawai.contoh3'],
    ['Role', 'Staf'],
    ['Status Akun', 'Aktif', 'ok']
  ], detail);

  return content;
}

/* ============================ 84 · Profil Saya (UI_UX 5.7) */
/* Tampilan seperti detail pegawai, tetapi untuk akun yang sedang masuk dan hanya baca.
   Tidak ada tombol "Ubah Data": pengubahan data sendiri, bila diizinkan, lewat
   permission; kartu-kartunya sama persis agar tidak ada komponen baru. */
export function profilSaya({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '84 · Profil Saya',
    crumb: 'Profil Saya', active: null,
    user: { name: 'Pegawai Contoh 3', role: 'Staf' }
  });

  pageHead(content, 'Profil Saya');

  infoCard(content, 'Identitas Pegawai', [
    ['Nama Lengkap', 'Pegawai Contoh 3'],
    ['NIP', '199003 202101 1 003'],
    ['Tempat Lahir', 'Kota Contoh'],
    ['Tanggal Lahir', '12 Maret 1990'],
    ['Jenis Kelamin', 'Laki-laki']
  ], { valueW: 320 });

  const body = frame(content, { w: 'fill', h: 'fill', layout: 'horizontal', gap: 16, name: 'DetailGrid' });
  const colA = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Kiri' });
  const colB = frame(body, { w: 'fill', h: 'hug', layout: 'vertical', gap: 16, name: 'Kolom Kanan' });
  setP([colA], { sizingV: 'hug' });
  setP([colB], { sizingV: 'hug' });

  infoCard(colA, 'Informasi Kontak', [
    ['Nomor Telepon', '0812-0000-0003'],
    ['Nomor WhatsApp', '0812-0000-0003'],
    ['Email', 'pegawai.contoh3@contoh.go.id']
  ], { valueW: 260 });

  infoCard(colB, 'Informasi Kepegawaian', [
    ['Jabatan', 'Analis Kepegawaian'],
    ['Pangkat', 'Penata Muda'],
    ['Golongan', 'III/a'],
    ['Unit Kerja', 'Sekretariat'],
    ['Status Kepegawaian', 'Tetap']
  ], { valueW: 260 });

  infoCard(content, 'Informasi Akun', [
    ['Username', 'pegawai.contoh3'],
    ['Role', 'Staf'],
    ['Status Akun', 'Aktif', 'ok']
  ], { valueW: 320 });

  const note = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [12, 16, 12, 16],
    fill: T.infoBg, radius: 4, name: 'alert/info'
  });
  setP([note], { sizingV: 'hug' });
  rect(note, { w: 3, h: 'fill', fill: T.infoBorder, x: 0, y: 0, absolute: true, name: 'alert-bar' });
  paragraph(note, 'Profil ini hanya baca. Perubahan data pegawai dilakukan oleh yang berhak pada layar Daftar Pegawai.',
    'body', T.infoFg, 'fill');

  return content;
}

/* ---- 85 · Mobile: Profil Saya */
export function mobileProfilSaya({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '85 · Mobile, Profil Saya',
    crumb: 'Profil Saya', active: null, mobile: true,
    user: { name: 'Pegawai Contoh 3', role: 'Staf' }
  });

  txt(content, 'Profil Saya', 'h1', T.text);

  const detail = { labelW: 108, gap: 8 };
  infoCard(content, 'Identitas Pegawai', [
    ['Nama Lengkap', 'Pegawai Contoh 3'],
    ['NIP', '199003 202101 1 003'],
    ['Tempat Lahir', 'Kota Contoh'],
    ['Tanggal Lahir', '12 Maret 1990'],
    ['Jenis Kelamin', 'Laki-laki']
  ], detail);

  infoCard(content, 'Informasi Kepegawaian', [
    ['Jabatan', 'Analis Kepegawaian'],
    ['Pangkat', 'Penata Muda'],
    ['Golongan', 'III/a'],
    ['Unit Kerja', 'Sekretariat'],
    ['Status Kepegawaian', 'Tetap']
  ], detail);

  infoCard(content, 'Informasi Kontak', [
    ['Nomor Telepon', '0812-0000-0003'],
    ['Nomor WhatsApp', '0812-0000-0003'],
    ['Email', 'pegawai.contoh3@contoh.go.id']
  ], detail);

  infoCard(content, 'Informasi Akun', [
    ['Username', 'pegawai.contoh3'],
    ['Role', 'Staf'],
    ['Status Akun', 'Aktif', 'ok']
  ], detail);

  const note = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [12, 16, 12, 16],
    fill: T.infoBg, radius: 4, name: 'alert/info'
  });
  setP([note], { sizingV: 'hug' });
  rect(note, { w: 3, h: 'fill', fill: T.infoBorder, x: 0, y: 0, absolute: true, name: 'alert-bar' });
  paragraph(note, 'Profil ini hanya baca. Perubahan data pegawai dilakukan oleh yang berhak pada layar Daftar Pegawai.',
    'body', T.infoFg, 'fill');

  return content;
}

/* ========================== 62 · Mobile: Tambah Pegawai */
/* Form satu kolom. Kotak Hubungan Akun (PRD 5.2.D) tetap ada dengan tiga pilihan,
   ditumpuk vertikal karena tiga pilihan sejajar tidak muat di 328px. */
export function mobilePegawaiTambah({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '62 · Mobile, Tambah Pegawai',
    crumb: crumbText(['Daftar Pegawai', 'Tambah']), active: 'pegawai', mobile: true
  });

  txt(content, 'Tambah Pegawai', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Form Pegawai'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Pegawai', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  field(card, { label: 'Nama Lengkap', placeholder: 'Nama lengkap pegawai', required: true, wide: true });
  field(card, { label: 'NIP', placeholder: '18 digit tanpa spasi', required: true, wide: true });
  field(card, { label: 'Tempat Lahir', placeholder: 'Kota kelahiran', wide: true });
  field(card, { label: 'Tanggal Lahir', placeholder: 'DD MMMM YYYY', wide: true });
  selectField(card, { label: 'Jenis Kelamin', placeholder: 'Pilih' });
  field(card, { label: 'Nomor WhatsApp', placeholder: '08xx-xxxx-xxxx', required: true, wide: true });
  field(card, { label: 'Jabatan', placeholder: 'Nama jabatan', required: true, wide: true });
  field(card, { label: 'Pangkat', placeholder: 'Contoh: Penata Muda', wide: true });
  field(card, { label: 'Golongan', placeholder: 'Contoh: III/a', wide: true });
  field(card, { label: 'Unit Kerja', placeholder: 'Nama unit kerja', wide: true });
  selectField(card, { label: 'Status Kepegawaian', placeholder: 'Pilih' });
  field(card, { label: 'Email', placeholder: 'nama@instansi.go.id', wide: true });

  /* Hubungan akun: tiga pilihan ditumpuk, bukan sejajar seperti desktop. */
  const account = frame(card, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surfaceAlt, stroke: T.border, radius: 4, name: 'Hubungan Akun'
  });
  setP([account], { sizingV: 'hug' });
  txt(account, 'Akun Aplikasi', 'h3', T.text);
  paragraph(account,
    'Data pegawai tidak harus memiliki akun login. Pilih salah satu bila akun diperlukan.',
    'helper', T.muted, 'fill');

  [['Buat akun baru', true], ['Hubungkan dengan akun', false], ['Tanpa akun', false]].forEach(([label, chosen]) => {
    const opt = frame(account, { w: 'fill', h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center', name: `opsi/${label}` });
    frame(opt, {
      w: 16, h: 16, layout: 'horizontal', fill: chosen ? T.primary : T.surface,
      stroke: chosen ? undefined : T.borderStrong, radius: 4, name: 'radio'
    });
    txt(opt, label, 'body', T.text);
  });

  button(content, 'Simpan', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}


/* ========================= 63 · Mobile: Disposisi, Daftar */
/* Kolom persis PRD 4.4.A, sama dengan frame 11. Tabel tetap 1128px di dalam wadah
   bergulir; instruksi dan tenggat tidak bisa dipadatkan tanpa memotong isi. */
export function mobileDisposisiDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '63 · Mobile, Disposisi Daftar',
    crumb: crumbText(['E-Surat', 'Disposisi']), active: 'disposisi', mobile: true
  });

  txt(content, 'Disposisi', 'h1', T.text);
  txt(content, 'Data per 24 November 2026', 'helper', T.mutedOnBg);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Tabel Disposisi'
  });
  setP([card], { sizingV: 'hug' });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari disposisi', 'body', T.muted);
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  const scroller = frame(card, { w: 'fill', h: 'hug', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  setP([scroller], { sizingV: 'hug' });
  const table = frame(scroller, { w: 1128, h: 'hug', layout: 'vertical', name: 'Tabel' });
  setP([table], { sizingV: 'hug' });

  const cols = [
    { l: 'Surat Masuk', w: 88 },
    { l: 'Perihal', w: 190 },
    { l: 'Tgl. Disposisi', w: 124 },
    { l: 'Pemberi', w: 132 },
    { l: 'Penerima', w: 132 },
    { l: 'Instruksi', w: 140 },
    { l: 'Tenggat', w: 132 },
    { l: 'Status', w: 100 },
    { l: 'Aksi', w: 90, align: 'right' }
  ];

  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'hug', layout: 'vertical', name: 'tbody' });
  setP([body], { sizingV: 'hug' });

  /* Empat baris mewakili empat status PRD, termasuk tenggat terlambat dan mendekati. */
  const mrows = [
    [['0148', 'helper', T.muted], ['Undangan Rapat Koordinasi Program', null, null, 2], ['22 November 2026', 'helper'], ['Pegawai Contoh 8', null], ['Pegawai Contoh 3', null], ['Hadiri dan siapkan bahan paparan', 'bodySm', null, 2], late('23 November 2026'), tag('Menunggu', 'warn')],
    [['0147', 'helper', T.muted], ['Permintaan Data Kepegawaian', null, null, 2], ['21 November 2026', 'helper'], ['Pegawai Contoh 8', null], ['Pegawai Contoh 2', null], ['Kumpulkan data kepegawaian terbaru', 'bodySm', null, 2], near('25 November 2026'), tag('Diproses', 'info')],
    [['0143', 'helper', T.muted], ['Pemberitahuan Perubahan Jadwal', null, null, 2], ['23 November 2026', 'helper'], ['Pegawai Contoh 8', null], ['Pegawai Contoh 5', null], ['Sesuaikan jadwal kegiatan internal', 'bodySm', null, 2], due('08 Desember 2026'), tag('Selesai', 'ok')],
    [['0141', 'helper', T.muted], ['Undangan Rapat Evaluasi Anggaran', null, null, 2], ['24 November 2026', 'helper'], ['Pegawai Contoh 8', null], ['Pegawai Contoh 6', null], ['Hadiri rapat evaluasi anggaran', 'bodySm', null, 2], due('15 Desember 2026'), tag('Dibatalkan', 'neutral')]
  ];

  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    cells.forEach((raw, i) => {
      if (Array.isArray(raw)) {
        const [v, style, color, maxLines] = raw;
        return tableCell(row, { v, style: style || 'bodySm', color: color || T.text, maxLines: maxLines || 1 }, cols[i]);
      }
      return tableCell(row, raw, cols[i]);
    });
    tableCell(row, act(), cols[8]);
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-10 dari 42', 'helper', T.muted, num());
  frame(foot, { w: 'fill', h: 1 });
  ['Sebelumnya', 'Berikutnya'].forEach((label, i) => {
    const b = frame(foot, {
      w: 1, h: 40, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: `page/${label}`
    });
    setP([b], { sizingH: 'hug' });
    txt(b, label, 'label', i === 0 ? T.muted : T.text);
  });

  return content;
}

/* ========================= 64 · Mobile: Disposisi, Berikan */
/* Form satu kolom. Pratinjau surat di kanan (desktop) tidak ikut, karena di 360px ia
   hanya menyisakan kolom sempit; konteks surat tetap terbaca pada field "Surat" hanya baca. */
export function mobileDisposisiBerikan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '64 · Mobile, Disposisi Berikan',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Berikan Disposisi']), active: 'masuk', mobile: true
  });

  txt(content, 'Berikan Disposisi', 'h1', T.text);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Disposisi'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Disposisi', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  /* Nilai hanya baca ini 313px pada 14px, sedangkan ruang input di ponsel 270px.
     Baris dilebur menjadi dua baris terpisah supaya tidak melimpah. */
  field(card, { label: 'Surat', value: '100/9/11/2026', readOnly: true, wide: true });
  field(card, { label: 'Perihal Surat', value: 'Undangan Rapat Koordinasi Program', readOnly: true, wide: true });

  /* Satu penerima per disposisi; daftar berasal dari modul Pegawai (WORKFLOW C3). */
  selectField(card, { label: 'Pegawai Penerima', value: 'Pegawai Contoh 3 (Analis Kepegawaian)', required: true });
  paragraph(card, 'Dapat dicari berdasarkan nama atau NIP.', 'helper', T.muted, 'fill');

  textArea(card, {
    label: 'Isi Instruksi', required: true, rows: 4,
    value: 'Mohon ditindaklanjuti sesuai jadwal yang tercantum pada surat, dan laporkan hasilnya setelah rapat selesai.'
  });

  field(card, { label: 'Tenggat Waktu', value: '28 November 2026', wide: true, hint: 'Opsional.' });
  field(card, { label: 'Pemberi Disposisi', value: 'Pegawai Contoh 8 (Atasan)', readOnly: true, wide: true });

  alertBox(card, {
    tone: 'info',
    message: 'Pegawai penerima akan menerima pemberitahuan melalui WhatsApp. Disposisi tetap tersimpan meskipun pengiriman gagal.'
  });

  button(content, 'Simpan Disposisi', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ========================= 65 · Mobile: Disposisi, Detail */
/* Isi mengikuti UI_UX 5.5 ditumpuk satu kolom: informasi, riwayat status, status
   WhatsApp. Kontrol perbarui status memakai select + tombol selebar penuh. */
export function mobileDisposisiDetail({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '65 · Mobile, Disposisi Detail',
    crumb: crumbText(['E-Surat', 'Disposisi', 'Detail']), active: 'disposisi', mobile: true
  });

  txt(content, 'Disposisi', 'h1', T.text);

  /* Kontrol status: select dan tombol ditumpuk, bukan sebaris seperti desktop. */
  const update = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Perbarui Status'
  });
  setP([update], { sizingV: 'hug' });
  txt(update, 'Perbarui Status', 'h3', T.text);
  /* Lebar 'fill', bukan 328px: kartu berpadding 16px, jadi ruang sebenarnya 296px. */
  inlineSelect(update, 'Menunggu', 'fill');
  button(update, 'Perbarui Status', { width: 'fill' });

  infoCard(content, 'Informasi Disposisi', [
    ['Surat Masuk', '0148'],
    ['Perihal', 'Undangan Rapat Koordinasi Program'],
    ['Pemberi', 'Pegawai Contoh 8'],
    ['Penerima', 'Pegawai Contoh 3'],
    ['Tanggal Disposisi', '22 November 2026'],
    ['Tenggat Waktu', '23 November 2026', { color: T.danFg }],
    ['Status', 'Menunggu', 'warn']
  ], { labelW: 108, gap: 8 });

  const instr = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: 16, fill: T.surface, stroke: T.border, radius: 4, name: 'Instruksi' });
  setP([instr], { sizingV: 'hug' });
  txt(instr, 'Instruksi', 'h3', T.text);
  hline(instr);
  paragraph(instr, 'Hadiri rapat koordinasi program dan siapkan bahan paparan sesuai jadwal pada surat.',
    'body', T.text, 'fill');

  /* Riwayat status memakai pola garis waktu yang sama dengan frame 12, dipersempit
     mengikuti lebar kartu 328px. */
  const hist = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 0,
    fill: T.surface, stroke: T.border, radius: 4, clip: true, name: 'Riwayat Status'
  });
  setP([hist], { sizingV: 'hug' });
  const hh = frame(hist, { w: 'fill', h: 40, layout: 'horizontal', pad: [0, 16, 0, 16], crossAlign: 'center', name: 'panel-head' });
  setP([hh], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hh, 'Riwayat Status', 'h3', T.text);

  const histBody = frame(hist, { w: 'fill', h: 'hug', layout: 'vertical', pad: [8, 16, 8, 16], name: 'tbody' });
  setP([histBody], { sizingV: 'hug' });
  [
    ['Menunggu', 'Pegawai Contoh 8', '22 November 2026, 14.30 WIB', 'warn'],
    ['Diproses', 'Pegawai Contoh 3', '22 November 2026, 15.10 WIB', 'info'],
    ['Menunggu', 'Pegawai Contoh 8', '23 November 2026, 09.05 WIB', 'warn']
  ].forEach(([status, who, when, tone], i, arr) => {
    const row = frame(histBody, { w: 'fill', h: 44, layout: 'horizontal', gap: 12, crossAlign: 'min', name: 'riwayat-row' });
    const mark = frame(row, { w: 16, h: 44, layout: 'vertical', crossAlign: 'center', name: 'penanda' });
    if (i < arr.length - 1) {
      rect(mark, { w: 1, h: 32, fill: T.border, x: 7.5, y: 20, absolute: true, name: 'garis' });
    }
    rect(mark, {
      w: 8, h: 8, radius: 4, x: 4, y: 8, absolute: true, name: 'titik',
      fill: { warn: T.warnBorder, info: T.infoBorder, ok: T.okBorder, neutral: T.neutralBorder }[tone]
    });
    const col = frame(row, { w: 'fill', h: 'hug', layout: 'vertical', gap: 2 });
    setP([col], { sizingV: 'hug' });
    const top = frame(col, { w: 'fill', h: 20, layout: 'horizontal', gap: 8, crossAlign: 'center' });
    badge(top, status, tone);
    frame(top, { w: 'fill', h: 1 });
    txt(top, who, 'helper', T.muted);
    txt(col, when, 'helper', T.muted, num());
  });

  /* Status pengiriman WhatsApp (UI_UX 5.5). Tombol Kirim Ulang ditaruh di bawah kartu,
     selebar penuh: sebagai aksi di kepala kartu ia terpotong, karena 328px dikurangi
     label 108px tidak menyisakan ruang untuk judul dan tombol sekaligus. */
  infoCard(content, 'Status Pengiriman WhatsApp', [
    ['Status', 'Gagal', 'dan'],
    ['Waktu Kirim', '22 November 2026, 14.31 WIB'],
    ['Nomor Tujuan', '0812-0000-0003']
  ], { labelW: 108, gap: 8 });
  button(content, 'Kirim Ulang', { variant: 'secondary', iconName: 'send', width: 'fill' });

  button(content, 'Lihat Surat Masuk', { variant: 'secondary', iconName: 'arrow-left', width: 'fill' });

  return content;
}


/* ==================== 66 · Mobile: Pengguna & Hak Akses, Daftar */
/* Kolom persis UI_UX 5.8. Tabel tetap 1128px di dalam wadah bergulir; kolom Aksi
   berada di ujung kanan, jadi gulir mendatar memang diperlukan. */
export function mobilePenggunaDaftar({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '66 · Mobile, Pengguna Daftar',
    crumb: crumbText(['Pengguna & Hak Akses']), active: 'pengguna', mobile: true
  });

  txt(content, 'Pengguna & Hak Akses', 'h1', T.text);
  txt(content, 'Data per 24 November 2026', 'helper', T.mutedOnBg);

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name: 'Tabel Pengguna'
  });
  setP([card], { sizingV: 'hug' });

  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
  icon(search, 'search', 16, T.muted);
  txt(search, 'Cari nama atau username', 'body', T.muted);
  const filterBtn = frame(bar, {
    w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
    fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
  });
  icon(filterBtn, 'filter', 16, T.text);

  const scroller = frame(card, { w: 'fill', h: 'hug', layout: 'vertical', clip: true, name: 'tabel-gulir' });
  setP([scroller], { sizingV: 'hug' });
  const table = frame(scroller, { w: 1128, h: 'hug', layout: 'vertical', name: 'Tabel' });
  setP([table], { sizingV: 'hug' });

  const cols = [
    { l: 'Nama', w: 400 },
    { l: 'Username', w: 240 },
    { l: 'Role', w: 180 },
    { l: 'Status Akun', w: 160 },
    { l: 'Aksi', w: 148, align: 'right' }
  ];

  const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
  cols.forEach(c => {
    const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal', mainAlign: c.align === 'right' ? 'max' : 'min' });
    txt(cell, c.l, 'th', T.muted);
  });

  const body = frame(table, { w: 'fill', h: 'hug', layout: 'vertical', name: 'tbody' });
  setP([body], { sizingV: 'hug' });

  const mrows = [
    ['Pegawai Contoh 1', 'pegawai.contoh1', 'Admin Utama', tag('Aktif', 'ok')],
    ['Pegawai Contoh 2', 'pegawai.contoh2', 'Admin', tag('Aktif', 'ok')],
    ['Pegawai Contoh 8', 'pegawai.contoh8', 'Atasan', tag('Aktif', 'ok')],
    ['Pegawai Contoh 3', 'pegawai.contoh3', 'Staf', tag('Aktif', 'ok')],
    ['Pegawai Contoh 5', 'pegawai.contoh5', 'Staf', tag('Nonaktif', 'neutral')]
  ];

  mrows.forEach(cells => {
    const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row' });
    setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
    tableCell(row, cells[0], cols[0]);
    tableCell(row, { v: cells[1], style: 'bodySm', color: T.muted }, cols[1]);
    tableCell(row, cells[2], cols[2]);
    tableCell(row, cells[3], cols[3]);
    tableCell(row, act('Atur role', 'shield-check'), cols[4]);
  });

  const hint = frame(card, {
    w: 'fill', h: 32, layout: 'horizontal', gap: 6, pad: [0, 12, 0, 12], crossAlign: 'center',
    fill: T.surfaceAlt, name: 'petunjuk-gulir'
  });
  setP([hint], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(hint, 'Geser ke samping untuk melihat kolom lain.', 'helper', T.muted);
  frame(hint, { w: 'fill', h: 1 });
  icon(hint, 'chevron-right', 16, T.muted);

  const foot = frame(card, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'table-foot' });
  setP([foot], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeTopWeight: 1, strokeBottomWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
  txt(foot, '1-8 dari 8', 'helper', T.muted, num());

  return content;
}

/* ======================= 67 · Mobile: Pengguna, Atur Role */
/* Isi mengikuti UI_UX 5.8 ditumpuk: informasi akun, pilihan role, lalu izin per modul.
   Kotak centang memakai SATU kolom, bukan dua seperti desktop: dalam 328px, dua kolom
   membuat label seperti "Membatalkan nomor surat keluar" terpotong. */
export function mobilePenggunaAturRole({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '67 · Mobile, Pengguna Atur Role',
    crumb: crumbText(['Pengguna & Hak Akses', 'Atur Role']), active: 'pengguna', mobile: true
  });

  txt(content, 'Atur Role: Pegawai Contoh 2', 'h1', T.text);

  infoCard(content, 'Informasi Akun', [
    ['Nama', 'Pegawai Contoh 2'],
    ['Username', 'pegawai.contoh2'],
    ['Email', 'pegawai.contoh2@contoh.go.id'],
    ['Status Akun', 'Aktif', 'ok']
  ], { labelW: 108, gap: 8 });

  const roleCard = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Role Pengguna'
  });
  setP([roleCard], { sizingV: 'hug' });
  txt(roleCard, 'Role', 'h3', T.text);
  hline(roleCard);
  paragraph(roleCard, 'Role menentukan izin awal. Izin rinci diatur pada daftar di bawah.',
    'helper', T.muted, 'fill');

  [['Admin Utama', false], ['Admin', true], ['Atasan', false], ['Staf', false]].forEach(([label, chosen]) => {
    const opt = frame(roleCard, { w: 'fill', h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center', name: `role/${label}` });
    frame(opt, {
      w: 16, h: 16, fill: chosen ? T.primary : T.surface,
      stroke: chosen ? undefined : T.borderStrong, radius: 4, name: 'radio'
    });
    txt(opt, label, 'body', T.text);
  });

  alertBox(roleCard, {
    tone: 'info',
    message: 'Perubahan role dan permission dicatat pada audit log beserta pengguna yang mengubahnya.'
  });

  const groups = [
    ['E-Surat', [
      ['Melihat surat masuk', true], ['Menambahkan surat masuk', true],
      ['Mengubah surat masuk', true], ['Menghapus surat masuk', false],
      ['Memberikan disposisi', false], ['Memperbarui tindak lanjut', true],
      ['Membuat surat keluar', true], ['Membatalkan nomor surat keluar', false]
    ]],
    ['Pegawai', [
      ['Melihat data pegawai', true], ['Menambah data pegawai', true], ['Mengubah data pegawai', false]
    ]],
    ['Pengguna', [
      ['Melihat daftar pengguna', true], ['Mengelola pengguna', false],
      ['Mengatur role dan permission', false]
    ]]
  ];

  groups.forEach(([modul, items]) => {
    const g = frame(content, {
      w: 'fill', h: 'hug', layout: 'vertical', gap: 10, pad: 16,
      fill: T.surface, stroke: T.border, radius: 4, name: `permission/${modul}`
    });
    setP([g], { sizingV: 'hug' });

    const gh = frame(g, { w: 'fill', h: 22, layout: 'horizontal', crossAlign: 'center', gap: 8 });
    txt(gh, modul, 'h3', T.text);
    frame(gh, { w: 'fill', h: 1 });
    const granted = items.filter(([, on]) => on).length;
    txt(gh, `${granted} dari ${items.length} izin`, 'helper', T.muted, num());

    /* Satu kolom: label izin terpanjang butuh lebih dari 160px. */
    const list = frame(g, { w: 'fill', h: 'hug', layout: 'vertical', gap: 8, name: 'izin' });
    setP([list], { sizingV: 'hug' });

    items.forEach(([label, on]) => {
      const row = frame(list, { w: 'fill', h: 24, layout: 'horizontal', gap: 8, crossAlign: 'center' });
      const box = frame(row, {
        w: 16, h: 16, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
        fill: on ? T.primary : T.surface, stroke: on ? undefined : T.borderStrong,
        radius: 4, name: on ? 'centang/aktif' : 'centang/kosong'
      });
      if (on) icon(box, 'check', 10, T.inverse, 1.75);
      txt(row, label, 'bodySm', T.text);
    });
  });

  button(content, 'Simpan Perubahan', { iconName: 'check', width: 'fill' });

  return content;
}

/* ================= 68 · Mobile: Pengguna, Konfirmasi Role */
/* Modal 480px tidak muat di 360px, jadi lebarnya selebar layar dikurangi 24px,
   dan tombol ditumpuk. */
export function mobilePenggunaUbahRole({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '68 · Mobile, Pengguna Konfirmasi Role',
    crumb: crumbText(['Pengguna & Hak Akses', 'Atur Role']), active: 'pengguna', mobile: true
  });

  txt(content, 'Atur Role: Pegawai Contoh 2', 'h1', T.text);
  infoCard(content, 'Informasi Akun', [
    ['Nama', 'Pegawai Contoh 2'],
    ['Username', 'pegawai.contoh2']
  ], { labelW: 108, gap: 8 });

  const overlay = frame(screen, {
    w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: MOBILE_W - 24, h: 'hug', x: 12, y: 200, absolute: true,
    layout: 'vertical', gap: 16, pad: 20, fill: T.surface, stroke: T.border, radius: 4,
    shadow: SHADOW_MODAL, name: 'Modal/Ubah Role'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Ubah Role Pengguna', 'h2', T.text);
  paragraph(modal,
    'Role Pegawai Contoh 2 akan diubah dari Staf menjadi Admin. Izin yang berlaku mengikuti role baru, dan perubahan ini dicatat pada audit log.',
    'body', T.text, 'fill');

  infoCard(modal, 'Perubahan', [
    ['Role lama', 'Staf'],
    ['Role baru', 'Admin'],
    ['Diubah oleh', 'Pegawai Contoh 1']
  ], { labelW: 96, gap: 8 });

  /* Dua tombol ditumpuk: sejajar, "Ubah Role" akan menyempit di bawah 160px. */
  button(modal, 'Ubah Role', { width: 'fill' });
  button(modal, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}


/* ====================== 69-78 · Mobile: modal dan keadaan antarmuka */
/* Layar ponsel untuk alur yang tadinya hanya digambar di desktop. Semua memakai
   komponen yang sudah ada: bilah atas ponsel (screenShell mobile), kartu tabel
   bergulir mendatar (pola frame 43), dan modal selebar layar dikurangi 24px dengan
   tombol ditumpuk (pola frame 68). Tidak ada gaya baru. */

/* ---- 69 · Mobile: Konfirmasi Keluar */
export function mobileKonfirmasiKeluar({ x = 0, y = 0 } = {}) {
  return mobileDashboard({
    x, y, name: '69 · Mobile, Konfirmasi Keluar', konfirmasiKeluar: true, keluarDitekan: true
  });
}

/* ---- 70 · Mobile: Surat Keluar, Batalkan Nomor */
export function mobileSuratKeluarBatalkan({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '70 · Mobile, Surat Keluar Batalkan Nomor',
    crumb: crumbText(['E-Surat', 'Surat Keluar', 'Detail']), active: 'keluar', mobile: true
  });

  txt(content, '100/4/11/2026', 'h1', T.text);

  /* Latar diringkas, bukan diulang penuh: modal harus terbaca sebagai lapisan. */
  const bg = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Halaman'
  });
  txt(bg, 'Informasi Surat Keluar', 'h3', T.text);
  hline(bg);
  paragraph(bg, 'Status saat ini Dialokasikan. Nomor diambil 24 November 2026.',
    'bodySm', T.muted, 'fill');

  const overlay = frame(screen, {
    w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: MOBILE_W - 24, h: 'hug', x: 12, y: 150, absolute: true,
    layout: 'vertical', gap: 16, pad: 20, fill: T.surface, stroke: T.border, radius: 4,
    shadow: SHADOW_MODAL, name: 'Modal/Batalkan Nomor'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Batalkan Nomor Surat', 'h2', T.text);
  paragraph(modal,
    'Nomor 100/4/11/2026 akan ditandai Dibatalkan. Nomor tetap tercatat pada riwayat dan tidak dapat dialokasikan ulang.',
    'body', T.text, 'fill');
  textArea(modal, {
    label: 'Alasan Pembatalan', required: true, rows: 3,
    placeholder: 'Contoh: tanggal surat salah, surat tidak jadi diterbitkan'
  });
  alertBox(modal, {
    tone: 'dan',
    message: 'Waktu dan pengguna yang membatalkan akan tercatat pada audit log.'
  });

  /* Dua tombol ditumpuk: sejajar, "Batalkan Nomor" akan menyempit di bawah 160px. */
  button(modal, 'Batalkan Nomor', { variant: 'danger', width: 'fill' });
  button(modal, 'Tidak Jadi', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ---- 71 · Mobile: Nota Dinas, Batalkan */
export function mobileNotaDinasBatalkan({ x = 0, y = 0 } = {}) {
  const { screen, content } = screenShell({
    x, y, name: '71 · Mobile, Nota Dinas Batalkan',
    crumb: crumbText(['E-Surat', 'Nota Dinas', 'Detail']), active: 'nota', mobile: true
  });

  txt(content, '100/4/XI/2026', 'h1', T.text);

  const bg = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Halaman'
  });
  txt(bg, 'Informasi Nota Dinas', 'h3', T.text);
  hline(bg);
  paragraph(bg, 'Status saat ini Tercatat. Nomor urut tahunan, counter terpisah dari Surat Keluar.',
    'bodySm', T.muted, 'fill');

  const overlay = frame(screen, {
    w: MOBILE_W, h: MOBILE_H, x: 0, y: 0, absolute: true, fill: '#00000066', name: 'overlay'
  });

  const modal = frame(overlay, {
    w: MOBILE_W - 24, h: 'hug', x: 12, y: 150, absolute: true,
    layout: 'vertical', gap: 16, pad: 20, fill: T.surface, stroke: T.border, radius: 4,
    shadow: SHADOW_MODAL, name: 'Modal/Batalkan Nota Dinas'
  });
  setP([modal], { sizingV: 'hug' });

  txt(modal, 'Batalkan Nota Dinas', 'h2', T.text);
  paragraph(modal,
    'Nomor 100/4/XI/2026 akan ditandai Dibatalkan. Nomor tetap tercatat pada riwayat dan tidak dapat dipakai ulang.',
    'body', T.text, 'fill');
  textArea(modal, {
    label: 'Alasan Pembatalan', required: true, rows: 3,
    placeholder: 'Contoh: nomor salah ambil, nota dinas tidak jadi diterbitkan'
  });
  alertBox(modal, {
    tone: 'dan',
    message: 'Tidak ada penghapusan permanen. Waktu dan pengguna yang membatalkan tercatat pada audit log.'
  });

  button(modal, 'Batalkan Nota Dinas', { variant: 'danger', width: 'fill' });
  button(modal, 'Tidak Jadi', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ---- 72-75 · Kartu tabel mobile untuk keadaan (kosong, memuat, gagal) */
/* Struktur sama dengan daftar mobile (frame 43): toolbar, kepala tabel 1128px di dalam
   wadah bergulir 328px. Hanya isi barisnya yang diganti keadaan. Kolom memakai
   SURAT_MASUK_COLS supaya keadaan tidak punya kolom berbeda dari layar isi. */
function mobileListCard(parent, { name, state, emptyText, emptyDetail }) {
  const card = frame(parent, {
    w: 'fill', h: 'fill', layout: 'vertical', fill: T.surface, stroke: T.border,
    radius: 4, clip: true, name
  });

  /* Saat data gagal dimuat, pencarian dan filter disembunyikan (UI_UX 6). */
  const bar = frame(card, { w: 'fill', h: 56, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', name: 'toolbar' });
  setP([bar], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });

  if (state === 'gagal') {
    txt(bar, name, 'h3', T.text);
  } else {
    const search = frame(bar, { w: 'fill', h: 36, layout: 'horizontal', gap: 8, pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surface, stroke: T.border, radius: 4, name: 'search' });
    icon(search, 'search', 16, T.muted);
    txt(search, 'Cari surat', 'body', T.muted);

    const filterBtn = frame(bar, {
      w: 36, h: 36, layout: 'horizontal', crossAlign: 'center', mainAlign: 'center',
      fill: T.surface, stroke: T.border, radius: 4, name: 'button/Filter'
    });
    icon(filterBtn, 'filter', 16, T.text);
  }

  const cols = SURAT_MASUK_COLS();
  if (state === 'memuat') {
    /* Kerangka abu-abu datar, ikut tinggi baris 56px seperti daftar mobile. */
    const scroller = frame(card, { w: 'fill', h: 'fill', layout: 'vertical', clip: true, name: 'tabel-gulir' });
    const table = frame(scroller, { w: 1128, h: 'fill', layout: 'vertical', name: 'Tabel' });
    const thead = frame(table, { w: 'fill', h: 34, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', fill: T.surfaceAlt, name: 'thead' });
    cols.forEach(c => {
      const cell = frame(thead, { w: c.w, h: 16, layout: 'horizontal' });
      txt(cell, c.l, 'th', T.muted);
    });
    const body = frame(table, { w: 'fill', h: 'fill', layout: 'vertical', name: 'tbody' });
    for (let i = 0; i < 8; i++) {
      const row = frame(body, { w: 'fill', h: 56, layout: 'horizontal', pad: [0, 12, 0, 12], crossAlign: 'center', name: 'row-kerangka' });
      setP([row], { stroke: T.border, strokeWeight: 1, strokeAlign: 'inside', strokeBottomWeight: 1, strokeTopWeight: 0, strokeLeftWeight: 0, strokeRightWeight: 0 });
      cols.forEach(c => {
        const cell = frame(row, { w: c.w, h: 12, layout: 'horizontal' });
        rect(cell, { w: Math.min(c.w - 16, 96), h: 12, fill: T.border, radius: 4, name: 'kerangka' });
      });
    }
    txt(body, 'Memuat data…', 'helper', T.muted, { sizingH: 'fill', textAlign: 'center' });
    return card;
  }

  /* Kosong dan gagal: pesan tengah selebar wadah 328px, bukan selebar tabel 1128px. */
  const holder = frame(card, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
    mainAlign: 'center', pad: 24, name: `keadaan/${state}`
  });
  if (state === 'gagal') {
    icon(holder, 'alert-triangle', 24, T.danFg);
    txt(holder, 'Data tidak dapat dimuat. Silakan coba lagi.', 'body', T.danFg, { textAlign: 'center' });
    button(holder, 'Coba Lagi', { variant: 'secondary', iconName: 'refresh-cw' });
  } else {
    txt(holder, emptyText || 'Belum ada data.', 'body', T.text, { textAlign: 'center' });
    if (emptyDetail) {
      paragraph(holder, emptyDetail, 'helper', T.muted, 'fill');
      button(holder, 'Atur Ulang Filter', { variant: 'secondary' });
    }
  }
  return card;
}

function mobileStateShell({ x, y, name, state, emptyText, emptyDetail }) {
  const { content } = screenShell({
    x, y, name, crumb: crumbText(['E-Surat', 'Surat Masuk']), active: 'masuk', mobile: true
  });
  const head = frame(content, { w: 'fill', h: 'hug', layout: 'vertical', gap: 12, name: 'PageHeader' });
  setP([head], { sizingV: 'hug' });
  txt(head, 'Surat Masuk', 'h1', T.text);
  button(head, 'Tambah Surat Masuk', { iconName: 'plus', width: 'fill' });
  mobileListCard(content, { name: 'Daftar Surat Masuk', state, emptyText, emptyDetail });
  return content;
}

export function mobileKeadaanKosong({ x = 0, y = 0 } = {}) {
  return mobileStateShell({
    x, y, name: '72 · Mobile, Keadaan Kosong',
    state: 'kosong', emptyText: 'Belum ada data surat masuk.'
  });
}

export function mobileKeadaanKosongFilter({ x = 0, y = 0 } = {}) {
  return mobileStateShell({
    x, y, name: '73 · Mobile, Keadaan Kosong Filter Aktif',
    state: 'kosong',
    emptyText: 'Tidak ada data yang sesuai dengan pencarian.',
    emptyDetail: 'Filter yang dipakai: Asal Surat Instansi Contoh 9, status Menunggu.'
  });
}

export function mobileKeadaanMemuat({ x = 0, y = 0 } = {}) {
  return mobileStateShell({ x, y, name: '74 · Mobile, Keadaan Memuat', state: 'memuat' });
}

export function mobileKeadaanGagal({ x = 0, y = 0 } = {}) {
  return mobileStateShell({ x, y, name: '75 · Mobile, Keadaan Gagal', state: 'gagal' });
}

/* ---- 76 · Mobile: Keadaan Validasi Gagal */
export function mobileKeadaanValidasi({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '76 · Mobile, Keadaan Validasi Gagal',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Tambah']), active: 'masuk', mobile: true
  });

  txt(content, 'Tambah Surat Masuk', 'h1', T.text);

  const summary = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 4, pad: [12, 16, 12, 16],
    fill: T.danBg, radius: 4, name: 'Ringkasan Galat'
  });
  setP([summary], { sizingV: 'hug' });
  rect(summary, { w: 3, h: 'fill', fill: T.danBorder, x: 0, y: 0, absolute: true, name: 'alert-bar' });
  txt(summary, '3 isian perlu diperbaiki sebelum disimpan.', 'body', T.danFg);
  ['Nomor Surat wajib diisi.', 'Asal Surat wajib diisi.', 'File Surat wajib diunggah.'].forEach(l => {
    txt(summary, `- ${l}`, 'helper', T.danFg);
  });

  const card = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Data Surat'
  });
  setP([card], { sizingV: 'hug' });

  const cardHead = frame(card, { w: 'fill', h: 24, layout: 'horizontal', crossAlign: 'center' });
  txt(cardHead, 'Data Surat', 'h3', T.text);
  frame(cardHead, { w: 'fill', h: 1 });
  txt(cardHead, '* wajib', 'helper', T.muted);

  /* Field pertama yang salah menerima cincin fokus 2px (UI_UX 4.2). */
  field(card, { label: 'Nomor Agenda', value: '0150', required: true, wide: true });
  field(card, { label: 'Nomor Surat', required: true, error: 'Nomor Surat wajib diisi.', focus: true, wide: true });
  field(card, { label: 'Tanggal Surat', value: '24 November 2026', required: true, wide: true });
  field(card, { label: 'Tanggal Diterima', value: '24 November 2026', required: true, wide: true });
  field(card, { label: 'Asal Surat', required: true, error: 'Asal Surat wajib diisi.', wide: true });
  field(card, { label: 'Perihal', placeholder: 'Ringkasan isi surat', required: true, wide: true });

  const docCard = frame(content, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 12, pad: 16,
    fill: T.surface, stroke: T.border, radius: 4, name: 'Kartu Dokumen'
  });
  setP([docCard], { sizingV: 'hug' });
  txt(docCard, 'Dokumen Surat', 'h3', T.text);

  const uploadWrap = frame(docCard, { w: 'fill', h: 'hug', layout: 'vertical', gap: 6, name: 'field/File Surat' });
  setP([uploadWrap], { sizingV: 'hug' });
  const upLab = frame(uploadWrap, { w: 'fill', h: 18, layout: 'horizontal', gap: 2, crossAlign: 'center' });
  txt(upLab, 'File Surat', 'label', T.text);
  txt(upLab, '*', 'label', T.danFg);
  const drop = frame(uploadWrap, {
    w: 'fill', h: 'hug', layout: 'vertical', gap: 8, pad: 16, crossAlign: 'center',
    fill: T.surfaceAlt, stroke: T.danBorder, radius: 4, name: 'upload-area-galat'
  });
  setP([drop], { sizingV: 'hug' });
  setP([drop], { dashes: [4, 4] });
  icon(drop, 'file-text', 20, T.muted);
  txt(drop, 'Berkas PDF, maksimal 10 MB.', 'helper', T.muted);
  button(drop, 'Pilih File', { variant: 'secondary' });
  txt(uploadWrap, 'File Surat wajib diunggah.', 'helper', T.danFg);

  button(content, 'Simpan', { width: 'fill' });
  button(content, 'Batal', { variant: 'secondary', width: 'fill' });

  return content;
}

/* ---- 77 · Mobile: Keadaan Tidak Berwenang */
export function mobileKeadaanTidakBerwenang({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '77 · Mobile, Keadaan Tidak Berwenang',
    crumb: 'Pengguna & Hak Akses', active: null, mobile: true,
    user: { name: 'Pegawai Contoh 9', role: 'Staf' }, pengguna: false
  });

  const holder = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
    mainAlign: 'center', name: 'tidak-berwenang'
  });
  icon(holder, 'lock', 24, T.muted);
  txt(holder, 'Anda tidak memiliki akses ke halaman ini.', 'h2', T.text, { textAlign: 'center' });
  paragraph(holder, 'Hubungi Admin Utama bila akses ini memang diperlukan.', 'body', T.muted, 300);
  button(holder, 'Kembali ke Dashboard', { variant: 'secondary', iconName: 'arrow-left', width: 'fill' });

  return content;
}

/* ---- 78 · Mobile: Keadaan Tidak Ditemukan */
export function mobileKeadaanTidakDitemukan({ x = 0, y = 0 } = {}) {
  const { content } = screenShell({
    x, y, name: '78 · Mobile, Keadaan Tidak Ditemukan',
    crumb: crumbText(['E-Surat', 'Surat Masuk', 'Detail']), mobile: true
  });

  const holder = frame(content, {
    w: 'fill', h: 'fill', layout: 'vertical', gap: 12, crossAlign: 'center',
    mainAlign: 'center', name: 'tidak-ditemukan'
  });
  txt(holder, 'Data tidak ditemukan.', 'h2', T.text, { textAlign: 'center' });
  paragraph(holder, 'Data yang Anda buka mungkin sudah dihapus atau alamatnya salah.', 'body', T.muted, 300);
  button(holder, 'Kembali ke Daftar Surat Masuk', { variant: 'secondary', iconName: 'arrow-left', width: 'fill' });

  return content;
}


/* ==================================================== 00 · Token sheet */
export function tokens({ x = 1520, y = 0 } = {}) {
  const card = frame(null, {
    x, y, w: 720, h: 'hug', fill: T.surface, layout: 'vertical', pad: 32, gap: 20, name: '00 · Token Desain'
  });
  setP([card], { sizingV: 'hug' });

  txt(card, 'Token Desain, Dashboard TAPEM', 'h1', T.text);
  txt(card, 'Sumber tunggal warna, tipografi, jarak, dan bentuk (UI_UX.md bagian 2). Semua layar merujuk ke sini.', 'bodySm', T.muted);

  const section = (label) => {
    const wrap = frame(card, { w: 'fill', h: 56, layout: 'vertical', gap: 8, pad: [8, 0, 0, 0] });
    txt(wrap, label, 'h2', T.text);
    hline(wrap);
  };

  const swatches = (items) => {
    const row = frame(card, { w: 'fill', h: 'hug', layout: 'horizontal', gap: 8 });
    setP([row], { sizingV: 'hug' });
    items.forEach(([hex, label]) => {
      const cell = frame(row, { w: 'fill', h: 'hug', layout: 'vertical', gap: 4 });
      setP([cell], { sizingV: 'hug' });
      rect(cell, { w: 'fill', h: 28, fill: hex, stroke: T.border, radius: 4 });
      txt(cell, label, 'helper', T.muted);
      txt(cell, hex, 'helperStrong', T.text);
    });
  };

  section('Warna');
  swatches([[T.primary, 'Primary'], [T.primaryHover, 'Hover'], [T.primarySoft, 'Primary soft'], [T.bg, 'Background'], [T.surface, 'Surface']]);
  swatches([[T.surfaceAlt, 'Surface alt'], [T.border, 'Border'], [T.borderStrong, 'Border kuat'], [T.text, 'Teks'], [T.muted, 'Teks bantu']]);
  swatches([[T.warnBg, 'Menunggu'], [T.infoBg, 'Diproses'], [T.okBg, 'Selesai'], [T.neutralBg, 'Dibatalkan'], [T.danBg, 'Bahaya']]);

  section('Tipografi');
  [['Judul halaman', 'h1', '22 / 600 / 30'],
   ['Judul bagian', 'h2', '18 / 600 / 26'],
   ['Sub-bagian', 'h3', '15 / 600 / 22'],
   ['Isi', 'body', '14 / 400 / 22'],
   ['Label form', 'label', '13 / 600 / 18'],
   ['Teks bantu', 'helper', '12 / 400 / 16']].forEach(([label, style, spec]) => {
    const row = frame(card, { w: 'fill', h: 28, layout: 'horizontal', crossAlign: 'center', gap: 16 });
    txt(row, label, style, T.text);
    frame(row, { w: 'fill', h: 1 });
    txt(row, spec, 'helper', T.muted, num());
  });

  section('Jarak, radius, garis');
  [['Skala jarak', '4 / 8 / 12 / 16 / 24 / 32 / 48 px'],
   ['Radius', '4 px untuk semua elemen'],
   ['Garis tepi', '1 px solid #D1D5DB'],
   ['Bayangan', 'hanya modal dan dropdown'],
   ['Font', 'Source Sans 3 · tabular-nums untuk angka'],
   ['Status', 'selalu teks, bukan warna saja']].forEach(([k, v]) => {
    const row = frame(card, { w: 'fill', h: 22, layout: 'horizontal', crossAlign: 'center', gap: 16 });
    txt(row, k, 'label', T.muted, { width: 220 });
    txt(row, v, 'body', T.text);
  });

  return card;
}

/* ------------------------------------------------------------ note frame */
/* Catatan kanvas ditaruh di kolom kanan, di bawah lembar token. Kolom itu tidak punya
   isi lain di bawahnya, jadi menambah baris catatan tidak akan menabrak layar mana pun.
   Jangan menaruh catatan di kolom dashboard: tinggi catatan berubah mengikuti isinya,
   sedangkan posisi layar tetap, sehingga cepat atau lambat keduanya bertumpuk. */
export function note({ x = 0, y = 960, w = 560, title, lines = [] }) {
  const card = frame(null, {
    x, y, w, h: 10, fill: T.surfaceAlt, stroke: T.border, radius: 4,
    layout: 'vertical', pad: 16, gap: 8, name: title
  });
  setP([card], { sizingV: 'hug' });
  txt(card, title, 'h3', T.text);
  lines.forEach(l => txt(card, l, 'helper', T.muted));
  return card;
}

/* ------------------------------------------------------- judul blok kanvas */
/* Penanda kelompok modul di kanvas. Bukan bagian antarmuka aplikasi: tidak dipakai
   di dalam frame layar mana pun, hanya memberi nama pada satu baris modul supaya
   kanvas bisa dipindai. Warna dan tipografinya sengaja berbeda dari layar agar tidak
   pernah tertukar dengan hasil desain. */
export const BAND_TITLE_H = 68;

export function bandTitle({ x = 0, y = 0, w = 1440, title, subtitle, count }) {
  /* Tinggi tetap, bukan 'hug': run.mjs memakai nilainya untuk menghitung posisi baris
     berikutnya, jadi tinggi yang berubah-ubah akan membuat tata letak tidak terprediksi. */
  const card = frame(null, {
    x, y, w, h: BAND_TITLE_H, fill: T.primarySoft, stroke: T.primary, radius: 4,
    layout: 'horizontal', gap: 16, pad: [0, 16, 0, 16], crossAlign: 'center',
    name: `blok/${title}`
  });

  const left = frame(card, { w: 'fill', h: 'hug', layout: 'vertical', gap: 2 });
  setP([left], { sizingV: 'hug' });
  txt(left, title, 'h2', T.primaryHover);
  if (subtitle) txt(left, subtitle, 'helper', T.muted);

  if (count) txt(card, count, 'helperStrong', T.primaryHover, num());

  return card;
}

export const script = () => C;

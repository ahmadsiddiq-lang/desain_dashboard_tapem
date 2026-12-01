/* verify.mjs: periksa hasil build yang sudah ditulis ke .figcraft.
   Dijalankan SETELAH figcraft-cli run:
     node run.mjs && figcraft-cli run script.json --out ../dashboard-tapem.figcraft && node verify.mjs

   Yang diperiksa:
   1. Tabrakan antar frame tingkat atas, memakai geometri NYATA hasil auto layout
      (tinggi 'hug' sudah dihitung), bukan angka yang diminta di script.
   2. Frame yang keluar dari batas kiri/atas kanvas.

   Alasan pemeriksaan ini ada: catatan kanvas bertinggi 'hug' pernah bertambah dari 200px
   ke 248px tanpa ada yang mengubah posisinya, lalu menutupi frame di bawahnya. Pemeriksaan
   dengan angka yang diminta di script tidak akan menangkap itu. */

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const FILE = new URL('../dashboard-tapem.figcraft', import.meta.url).pathname;

const doc = JSON.parse(
  execFileSync('unzip', ['-p', FILE, 'document.json'], { maxBuffer: 64 * 1024 * 1024 })
);

const pageId = doc.pages[0];
const page = doc.nodes[String(pageId)];
const topFrames = (page.children || []).map(id => doc.nodes[String(id)]).filter(Boolean);

const absPos = (node) => {
  /* transform: [sx, sy, kx, ky, tx, ty]; tidak ditulis bila posisinya nol. */
  const t = node.transform || [1, 0, 0, 1, 0, 0];
  return { x: t[4] || 0, y: t[5] || 0 };
};

const boxes = topFrames.map(n => {
  const { x, y } = absPos(n);
  return { name: n.name, x, y, w: n.width, h: n.height };
});

for (const b of boxes) {
  console.log(
    `${b.name.padEnd(42)} x ${String(b.x).padStart(6)}..${String(b.x + b.w).padEnd(6)} ` +
      `y ${String(b.y).padStart(6)}..${String(b.y + b.h).padEnd(6)}`
  );
}

const collide = (a, b) =>
  !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);

let failed = false;

const clashes = [];
for (let i = 0; i < boxes.length; i++) {
  for (let j = i + 1; j < boxes.length; j++) {
    if (collide(boxes[i], boxes[j])) clashes.push(`${boxes[i].name} <-> ${boxes[j].name}`);
  }
}
if (clashes.length) {
  failed = true;
  console.error('\nTABRAKAN FRAME:');
  clashes.forEach(c => console.error('  ' + c));
}

const negative = boxes.filter(b => b.x < 0 || b.y < 0);
if (negative.length) {
  failed = true;
  console.error('\nFRAME DI LUAR KANVAS (x atau y negatif):');
  negative.forEach(b => console.error(`  ${b.name} di (${b.x}, ${b.y})`));
}

const unnamed = boxes.filter(b => !b.name);
if (unnamed.length) {
  failed = true;
  console.error(`\nFRAME TANPA NAMA: ${unnamed.length}`);
}

/* Teks yang lebih lebar dari ruang isi induknya akan melimpah keluar kotak. Ini pernah
   terjadi pada teks bantu di kartu dokumen: paragraf 436px di dalam kartu 376px dengan
   padding 24px, sehingga teksnya melewati tepi kartu. Diperiksa memakai geometri hasil
   auto layout, karena lebar teks dengan 'fill' baru diketahui setelah build. */
const nodesById = doc.nodes;
const innerWidth = (n) => {
  const pad = n.layout && n.layout.padding;
  const arr = Array.isArray(pad) ? pad : [pad || 0, pad || 0, pad || 0, pad || 0];
  return (n.width || 0) - (arr[1] || 0) - (arr[3] || 0);
};
const overflow = [];
const visit = (node) => {
  for (const childId of node.children || []) {
    const child = nodesById[String(childId)];
    if (!child) continue;
    const w = child.width || 0;
    const avail = innerWidth(node);
    /* Toleransi 0,5px untuk pembulatan auto layout. */
    if (child.type === 'text' && avail > 0 && w > avail + 0.5) {
      overflow.push(`${child.name} (${Math.round(w)}px) di dalam ${node.name} (${Math.round(avail)}px)`);
    }
    visit(child);
  }
};
topFrames.forEach(visit);

if (overflow.length) {
  failed = true;
  console.error('\nTEKS MELEWATI KOTAK:');
  overflow.forEach(o => console.error('  ' + o));
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log(`\ntata letak OK: ${boxes.length} frame tingkat atas, tidak ada tabrakan`);
}

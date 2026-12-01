#!/usr/bin/env bash
# buka-figcraft.sh
#
# Membuka Dashboard TAPEM di FigCraft dengan port kontrol aktif, supaya sesi
# Command Code bisa menggambar langsung ke jendela yang sedang dilihat.
#
# Pemakaian:
#   ./buka-figcraft.sh                  buka dashboard-tapem.figcraft
#   ./buka-figcraft.sh berkas-lain.figcraft
#   FIGCRAFT_CONTROL_PORT=9333 ./buka-figcraft.sh
#
# Port bawaan 9222 harus sama dengan argumen --attach di ~/.commandcode/mcp.json.

set -euo pipefail

PORT="${FIGCRAFT_CONTROL_PORT:-9222}"
DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
FILE="${1:-$DIR/dashboard-tapem.figcraft}"
LOG_DIR="${XDG_STATE_HOME:-$HOME/.local/state}/figcraft"
LOG="$LOG_DIR/control-$PORT.log"

info() { printf '%s\n' "$*"; }
fail() { printf 'Gagal: %s\n' "$*" >&2; exit 1; }

case "${1:-}" in
  -h|--help)
    awk 'NR>1 && /^#/ { sub(/^# ?/, ""); print; next } NR>1 { exit }' "${BASH_SOURCE[0]}"
    exit 0
    ;;
esac

command -v figcraft >/dev/null 2>&1 \
  || fail "perintah 'figcraft' tidak ditemukan di PATH."
command -v figcraft-cli >/dev/null 2>&1 \
  || fail "perintah 'figcraft-cli' tidak ditemukan di PATH."
[ -f "$FILE" ] || fail "berkas tidak ditemukan: $FILE"

# Jalur masuk ke JSON tanpa pelolosan; tolak nama berkas yang akan merusaknya.
case "$FILE" in
  *'"'*|*'\'*) fail "nama berkas memuat tanda kutip atau garis miring terbalik: $FILE" ;;
esac

port_open() {
  (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null
}

# Buka berkas di aplikasi yang sudah berjalan lewat port kontrol.
open_via_control() {
  printf '%s\n' \
    '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"buka-figcraft","version":"1"}}}' \
    "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"open_file\",\"arguments\":{\"path\":\"$FILE\"}}}" \
    | timeout 40 figcraft-cli mcp --attach "$PORT" 2>/dev/null \
    | grep -q '"id":2'
}

if port_open; then
  if open_via_control; then
    info "FigCraft sudah berjalan dengan port kontrol $PORT."
    info "Berkas dibuka di jendela itu: $FILE"
    info "Tidak ada aplikasi baru yang dijalankan."
    exit 0
  fi
  fail "port $PORT sedang dipakai program lain, bukan FigCraft. Tutup program itu atau pakai FIGCRAFT_CONTROL_PORT lain."
fi

if pgrep -x figcraft >/dev/null 2>&1; then
  cat >&2 <<EOF
Gagal: FigCraft sudah berjalan, tetapi tanpa port kontrol.

Port kontrol hanya bisa dinyalakan saat aplikasi dijalankan. Supaya tidak ada
pekerjaan yang hilang:

  1. Simpan berkas di jendela FigCraft yang sedang terbuka.
  2. Tutup jendela FigCraft itu.
  3. Jalankan skrip ini lagi.

Atau lanjutkan tanpa skrip ini, lalu buka berkasnya secara manual: hasil desain
tetap tersimpan di berkas, hanya belum tampil di jendela Anda.
EOF
  exit 1
fi

mkdir -p "$LOG_DIR"
setsid figcraft --control "$PORT" "$FILE" >>"$LOG" 2>&1 < /dev/null &
APP_PID=$!

for _ in $(seq 1 100); do
  port_open && break
  sleep 0.2
done

if port_open; then
  info "FigCraft dijalankan dengan port kontrol $PORT (PID $APP_PID)."
  info "Berkas: $FILE"
  info "Sesi Command Code bisa menggambar langsung ke jendela ini."
else
  fail "port $PORT belum terbuka setelah 20 detik. Periksa log: $LOG"
fi

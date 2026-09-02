/**
 * Regenerate the internal /panduan mirror from panduan-humanis.netlify.app.
 *
 *   node scripts/extract-panduan.mjs
 *
 * Downloads every guide page + screenshot, then writes:
 *   - content/panduan/<slug>.html   (body fragment, image paths rewritten)
 *   - lib/panduan/nav.ts            (ordered sidebar tree + page meta)
 *   - public/panduan/screenshots/*  (all referenced screenshots)
 *
 * The sidebar order below is copied verbatim from the source site. If the
 * source adds/removes pages, update SLUG_ORDER and re-run.
 */
import fs from "node:fs";
import path from "node:path";

const BASE = "https://panduan-humanis.netlify.app";
const ROOT = path.join(import.meta.dirname, "..");
const OUT_CONTENT = path.join(ROOT, "content", "panduan");
const OUT_NAV = path.join(ROOT, "lib", "panduan", "nav.ts");
const OUT_SHOTS = path.join(ROOT, "public", "panduan", "screenshots");

/** [category, [[slug, sidebar label], ...]] — mirrors the source <aside>. */
const NAV = [
  ["Mengenal Humanis", [
    ["mengenal-humanis", "Apa itu Humanis"],
    ["home", "Dashboard Humanis"],
  ]],
  ["Alur Kerja", [
    ["alur-pengajuan", "Alur Pengajuan dari Karyawan sampai Disetujui"],
    ["alur-onboarding", "Menyiapkan Karyawan Baru sampai Bisa Absen"],
    ["alur-payroll", "Siklus Bulanan Payroll"],
    ["alur-offboarding", "Memproses Karyawan Keluar"],
  ]],
  ["Data Karyawan", [
    ["data-karyawan", "Menambah Data Karyawan"],
    ["perubahan-data", "Menyetujui Perubahan Data Karyawan"],
    ["kontrak-kerja", "Menerbitkan Kontrak Kerja"],
    ["mutasi", "Memproses Mutasi Karyawan"],
    ["surat-peringatan", "Memberikan Surat Peringatan"],
    ["resign", "Prosedur Karyawan Resign"],
    ["memo", "Mengirim Memo ke Karyawan"],
    ["saran-masukan", "Menampung Saran & Masukan"],
    ["laporan-karyawan", "Laporan Data Karyawan"],
  ]],
  ["Jadwal Kerja", [
    ["jadwal-kerja", "Mengatur Jadwal Kerja"],
  ]],
  ["Absensi", [
    ["check-clock", "Memantau Presensi (Check Clock)"],
    ["kunjungan-klien", "Memantau Kunjungan Klien"],
    ["izin", "Mengelola Pengajuan Izin"],
    ["dinas-luar", "Mengelola Dinas Luar"],
    ["tukar-shift", "Memproses Tukar Shift dan Tukar Off"],
  ]],
  ["Cuti Tahunan", [
    ["cuti-tahunan", "Mengelola Saldo Cuti Tahunan"],
  ]],
  ["Lembur", [
    ["lembur", "Mengelola Lembur"],
  ]],
  ["Garis Persetujuan", [
    ["garis-persetujuan", "Mengatur Garis Persetujuan"],
  ]],
  ["Payroll", [
    ["penggajian", "Menjalankan Penggajian"],
    ["penyesuaian-gaji", "Penyesuaian Gaji Karyawan"],
    ["slip-gaji", "Melihat & Mengunduh Slip Gaji"],
  ]],
  ["BPJS & PPh 21", [
    ["bpjs-pph21", "Membayar BPJS dan PPh 21"],
  ]],
  ["Reimbursement", [
    ["reimbursement", "Mengelola Reimbursement"],
  ]],
  ["Pinjaman", [
    ["pinjaman", "Mengelola Pinjaman Karyawan"],
  ]],
  ["Recruitment", [
    ["recruitment", "Mengelola Rekrutmen"],
  ]],
  ["Pengaturan", [
    ["pengaturan-perusahaan", "Pengaturan Perusahaan"],
    ["hak-akses", "Mengatur Hak Akses"],
    ["pengaturan-device", "Mengatur Perangkat Karyawan"],
    ["struktur-aktivitas", "Struktur Organisasi dan Aktivitas Pengguna"],
  ]],
];

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

fs.mkdirSync(OUT_CONTENT, { recursive: true });
fs.mkdirSync(path.dirname(OUT_NAV), { recursive: true });
fs.mkdirSync(OUT_SHOTS, { recursive: true });

const flat = NAV.flatMap(([cat, items]) => items.map(([slug, label]) => ({ slug, label, cat })));
const meta = {};
const shots = new Set();

for (const { slug } of flat) {
  const html = await (await get(`${BASE}/${slug}`)).text();
  const body = html.match(/<main>([\s\S]*?)<\/main>/)?.[1];
  if (!body) throw new Error(`no <main> in ${slug}`);

  meta[slug] = {
    title: decode((body.match(/<h1>([\s\S]*?)<\/h1>/) || [, ""])[1].replace(/<[^>]+>/g, "").trim()),
    lead: decode((body.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ""])[1].replace(/<[^>]+>/g, "").trim()),
  };

  for (const m of body.matchAll(/src="screenshots\/([^"]+)"/g)) shots.add(m[1]);

  const fragment =
    body
      .replace(/<div class="crumb">[\s\S]*?<\/div>\s*/, "")
      .replace(/<h1>[\s\S]*?<\/h1>\s*/, "")
      .replace(/<p class="lead">[\s\S]*?<\/p>\s*/, "")
      .replace(/<div class="pager">[\s\S]*?<\/div>\s*$/, "")
      .replace(/src="screenshots\//g, 'src="/panduan/screenshots/')
      .trim() + "\n";
  fs.writeFileSync(path.join(OUT_CONTENT, `${slug}.html`), fragment);
  console.log(`page  ${slug}`);
}

for (const name of shots) {
  const buf = Buffer.from(await (await get(`${BASE}/screenshots/${name}`)).arrayBuffer());
  fs.writeFileSync(path.join(OUT_SHOTS, name), buf);
  console.log(`shot  ${name}`);
}

const nav = NAV.map(([cat, items]) => ({
  cat,
  items: items.map(([slug, label]) => ({ slug, label, cat, title: meta[slug].title, lead: meta[slug].lead })),
}));

fs.writeFileSync(
  OUT_NAV,
  `// AUTO-GENERATED by scripts/extract-panduan.mjs from ${BASE} — do not edit by hand.

export type PanduanItem = { slug: string; label: string; cat: string; title: string; lead: string };
export type PanduanGroup = { cat: string; items: PanduanItem[] };

export const PANDUAN_GROUPS: PanduanGroup[] = ${JSON.stringify(nav, null, 2)};

export const PANDUAN_FLAT: PanduanItem[] = PANDUAN_GROUPS.flatMap((g) => g.items);

export function panduanNeighbors(slug: string): {
  prev: PanduanItem | null;
  next: PanduanItem | null;
} {
  const i = PANDUAN_FLAT.findIndex((x) => x.slug === slug);
  return {
    prev: i > 0 ? PANDUAN_FLAT[i - 1] : null,
    next: i >= 0 && i < PANDUAN_FLAT.length - 1 ? PANDUAN_FLAT[i + 1] : null,
  };
}
`,
);

console.log(`\nDone: ${flat.length} pages, ${shots.size} screenshots, nav.ts`);

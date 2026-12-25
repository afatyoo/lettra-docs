// Memeriksa hasil build: tautan dan gambar internal, pasangan halaman dua bahasa,
// dan (kalau repo Lettra ada) label tebal yang harus sama dengan teks di aplikasi.
// Pakai: npm run build && node scripts/check.mjs [folder repo Lettra]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const app = process.argv[2] || '../exc-lettra';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const bad = [];
const pages = walk('dist').filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((f) => [f, readFileSync(f, 'utf8')]));
let links = 0;
for (const [file, text] of html) {
  for (const [, url] of text.matchAll(/(?:href|src)="(\/[^"/][^"]*|#[^"]+)"/g)) {
    const [path, hash] = url.split('#');
    const clean = decodeURI(path.split('?')[0]);
    const target = !path ? file : clean.endsWith('/') ? join('dist', clean, 'index.html') : join('dist', clean);
    links++;
    if (!existsSync(target)) bad.push(`${file}: ${url} tidak ada`);
    else if (hash && html.has(target) && !html.get(target).includes(`id="${decodeURIComponent(hash)}"`)) bad.push(`${file}: bagian ${url} tidak ada`);
  }
}
const root = 'src/content/docs';
const md = walk(root).filter((f) => /\.mdx?$/.test(f)).map((f) => relative(root, f));
const en = md.filter((f) => !f.startsWith('id/'));
for (const f of en) if (!md.includes(`id/${f}`)) bad.push(`${f}: belum ada versi Indonesia`);
for (const f of md.filter((f) => f.startsWith('id/'))) if (!en.includes(f.slice(3))) bad.push(`${f}: belum ada versi Inggris`);
let labels = 0;
const unknown = [];
if (existsSync(join(app, 'src/locales/en.ts'))) {
  const id = new Set(), eng = new Set();
  for (const f of ['en', 'en-tasks', 'en-notes'])
    for (const [, k, v] of readFileSync(join(app, `src/locales/${f}.ts`), 'utf8').matchAll(/^\s*("(?:[^"\\]|\\.)*"):\s*("(?:[^"\\]|\\.)*")/gm)) { id.add(JSON.parse(k)); eng.add(JSON.parse(v)); }
  for (const f of md) for (const [, bold] of readFileSync(join(root, f), 'utf8').matchAll(/\*\*([^*]+)\*\*/g))
    for (const part of bold.replace(/:$/, '').split(' > ')) { labels++; if (!(f.startsWith('id/') ? id : eng).has(part)) unknown.push(`${f}: ${part}`); }
}
console.log(`${pages.length} halaman, ${links} tautan, ${labels} label`);
if (unknown.length) console.log(`Label yang bukan dari aplikasi (periksa sendiri):\n  ${unknown.join('\n  ')}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

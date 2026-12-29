// Memotret layar Lettra dalam mode contoh untuk dokumentasi, satu set per bahasa.
// Tidak memakai akun atau email sungguhan.
//
// Pakai: node scripts/capture-screens.mjs <folder build demo> [en|id|all]
//   Build demo: di repo Lettra, `pnpm exec vite build --base ./ --outDir <folder>`
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const [demo, which = 'all'] = process.argv.slice(2);
if (!demo) throw new Error('Sebutkan folder build demo');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = normalize(new URL(req.url, 'http://x').pathname);
  try {
    const file = join(demo, path === '/' ? 'index.html' : path);
    const data = readFileSync(file);
    res.writeHead(200, { 'content-type': TYPE[extname(file)] || 'application/octet-stream' }).end(data);
  } catch { res.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const T = {
  en: { signOut: 'Sign out', mail: 'Email', compose: 'New email', cal: 'Calendar', con: 'Contacts', task: 'Tasks', note: 'Notes', set: 'Settings', enc: 'Encryption', close: 'Close, draft saved', subject: 'Project timeline', body: 'Hi Budi, thanks for the offer. Can we meet on Thursday at 10?' },
  id: { signOut: 'Keluar', mail: 'Email', compose: 'Email baru', cal: 'Kalender', con: 'Kontak', task: 'Tugas', note: 'Catatan', set: 'Pengaturan', enc: 'Enkripsi', close: 'Tutup, draft disimpan', subject: 'Jadwal proyek', body: 'Halo Budi, terima kasih penawarannya. Bisa ketemu Kamis jam 10?' },
};

async function run(browser, lang) {
  const t = T[lang];
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log(`  ! ${lang} ${e.message}`));
  await page.setViewport({ width: 1240, height: 780, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await page.evaluateOnNewDocument((l) => { try { localStorage.setItem('lettra.lang', l); } catch { /* bingkai isi email */ } }, lang);
  await page.goto(URL_, { waitUntil: 'networkidle0' });
  const click = async (text) => {
    const ok = await page.evaluate((text) => {
      const el = [...document.querySelectorAll('button,[role=tab]')].filter((b) => b.offsetParent).find((b) => b.textContent.trim() === text || b.getAttribute('aria-label') === text || b.title === text);
      el?.click();
      return !!el;
    }, text);
    if (!ok) throw new Error(`${lang}: tombol "${text}" tidak ada`);
    await sleep(700);
  };
  const shot = async (name) => {
    const dir = join('src/assets/screens', lang);
    mkdirSync(dir, { recursive: true });
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(0, 0);
    await sleep(500);
    await sharp(await page.screenshot({ type: 'png' })).resize({ width: 1680, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(dir, `${name}.webp`));
    console.log(`  ✓ ${lang}/${name}`);
  };
  await sleep(1500);
  await shot('inbox');
  await page.evaluate(() => document.querySelector('[data-mail]')?.click());
  await sleep(900);
  await shot('message');
  await click(t.compose);
  await page.keyboard.type('budi@contoh.test,');
  await page.evaluate(() => [...document.querySelectorAll('input')].find((x) => ['Subject', 'Subjek'].includes((x.getAttribute('aria-label') || x.labels?.[0]?.innerText || x.placeholder || '').trim()))?.focus());
  await page.keyboard.type(t.subject);
  await page.focus('.editor');
  await page.keyboard.type(t.body);
  await shot('compose');
  await click(t.close);
  for (const [key, name] of [['cal', 'calendar'], ['con', 'contacts'], ['task', 'tasks'], ['note', 'notes']]) { await click(t[key]); await sleep(600); await shot(name); }
  await click(t.set);
  await shot('settings');
  await click(t.enc);
  await shot('encryption');
  await page.keyboard.press('Escape');
  await sleep(400);
  await click(t.mail);
  // Layar masuk baru muncul setelah semua akun contoh keluar.
  for (let i = 0; i < 4 && !(await page.$('.login-card')); i++) await click(t.signOut);
  if (!(await page.$('.login-card'))) throw new Error(`${lang}: layar masuk tidak muncul`);
  // Kartu masuknya kecil, jadi jendelanya dikecilkan supaya tetap terbaca di HP.
  await page.setViewport({ width: 720, height: 600, deviceScaleFactor: 2 });
  await shot('login');
  await ctx.close();
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
try { await Promise.all((which === 'all' ? ['en', 'id'] : [which]).map((l) => run(browser, l))); } finally { await browser.close(); server.close(); }

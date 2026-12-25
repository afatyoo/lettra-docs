// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Dokumentasi Lettra. Inggris sebagai bahasa utama (di akar), Indonesia di /id/.
// Situs statis, disajikan nginx seperti landing page.
const group = (label, id, directory) => ({ label, translations: { id }, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: process.env.SITE_URL || 'https://docs.lettra.afatyo.web.id',
  integrations: [
    starlight({
      title: { en: 'Lettra Docs', id: 'Dokumentasi Lettra' },
      description: 'How to install and use Lettra, an open source desktop email client for macOS, Windows and Linux.',
      logo: { src: './src/assets/logo.svg', alt: 'Lettra' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        id: { label: 'Indonesia', lang: 'id' },
      },
      customCss: ['./src/styles/brand.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/afatyoo/Lettra' }],
      sidebar: [
        group('Getting started', 'Mulai', 'start'),
        group('Using Lettra', 'Memakai Lettra', 'guide'),
        group('Servers and accounts', 'Server dan akun', 'server'),
        group('Help', 'Bantuan', 'help'),
      ],
    }),
  ],
});

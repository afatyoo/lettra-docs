# Lettra Docs

The documentation site for [Lettra](https://github.com/afatyoo/Lettra), built with [Starlight](https://starlight.astro.build). English pages live in `src/content/docs/`, the Indonesian versions in `src/content/docs/id/` under the same file names.

```bash
npm install
npm run dev
```

Before publishing:

```bash
npm run build
npm run check
```

`npm run check` looks for broken links, pages missing in one language, and button names that no longer match the app. It reads the app's texts from `../exc-lettra`; pass another folder with `npm run check -- <folder>`.

To take the screenshots again, build the app's demo (`pnpm exec vite build --base ./ --outDir <folder>` in the Lettra repository), then run `npm run screens -- <folder>`. They only show sample data.

Set `SITE_URL` when building for another address than `https://docs.lettra.afatyo.web.id`.

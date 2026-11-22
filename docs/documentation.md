# Documentation

## 1. Conventions

- Pages contain no text. Texts live in `src/i18n/<lang>/*.json`.
- Every page uses `Layout.astro`.
- Types live in `src/types/`.
- Variables and functions: `snake_case`, in English.
- Types and interfaces: `Pascal_case`.
- CSS classes: BEM, in English.
- URLs and page files: lowercase, with hyphens.
- Names required by Astro or HTML stay unchanged (`Props`, `class:list`, `href`).

## 2. Languages (i18n)

- French is at the root (`/`), English under `/en/`.
- The language is read from the URL. Nothing is translated automatically.
- Texts are stored in one JSON file per topic and per language.
- JSON rules: double quotes, commas between lines, no comma after the last line.

**Change a text**: edit the JSON file in both `src/i18n/fr/` and `src/i18n/en/`.

**Add a page**

1. Create the JSON file in `src/i18n/fr/` and `src/i18n/en/`.
2. Register both in `src/i18n/translations.ts`.
3. Add the route for each language in `src/i18n/config.ts`.
4. Create the page in `src/pages/` and `src/pages/en/`.
5. Optional: add it to `menu_items` in `Header.astro` and to both `menu.json`.

**Add a language**

1. Add it to `locales` in `astro.config.mjs`.
2. Add it to `languages` and `routes` in `src/i18n/config.ts`.
3. Create `src/i18n/<lang>/` with the same JSON files.
4. Register them in `src/i18n/translations.ts`.
5. Create `src/pages/<lang>/`.
6. Update the redirect script in `Layout.astro` (it only knows `fr` and `en`).

**Automatic detection**

- Runs in the browser, because GitHub Pages has no server.
- Only on the root page `/`.
- Order: language saved by the FR / EN button, then the browser language.
- `Astro.preferredLocale` is not used: it needs a server.

**SEO**: `Layout.astro` adds `hreflang` tags to link the FR and EN versions.

## 3. Deployment

- Hosted on GitHub Pages.
- The repository must be named `kodezary.github.io` and be public.
- `site` is set to `https://kodezary.github.io` in `astro.config.mjs`. No `base` is needed.
- Setup once: Settings > Pages > Source: GitHub Actions.
- The workflow is `.github/workflows/deploy.yml`. Every push to `main` builds and publishes the site.
- Static only: do not set `output: 'server'` and do not install an adapter.
- Check locally with `npm run build` then `npm run preview`. The `dist/` folder must contain plain `index.html` files.
- Custom domain (optional): set it in Settings > Pages, then update `site`.

## 4. Contributing

1. Create a branch.
2. Make your changes.
3. Run `npm run build`.
4. Commit with a clear English message and open a pull request.

Checklist:

- [ ] Build passes
- [ ] `/` and `/en/` both work
- [ ] Texts changed in both languages
- [ ] Unique title and description on each page
- [ ] `alt` text on images

## References

- https://docs.astro.build/en/guides/internationalization/
- https://docs.astro.build/en/guides/deploy/github/
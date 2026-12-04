# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Panorama Pesquero** (panoramapesca.org) — a Next.js web app for browsing Mexican fisheries legislation (pesquerías, vedas and normativas from the Carta Nacional Pesquera). The codebase is in **Spanish**: comments, identifiers, UI text and data fields are all Spanish, including accented identifiers (e.g. the field `año`). Match this convention when adding code.

## Commands

```bash
pnpm dev            # dev server at http://localhost:3000
pnpm build          # production build
pnpm start          # serve production build
npx tsc --noEmit    # type check
pnpm migrar         # apply pending DB migrations (needs DATABASE_URL; normally the Vercel production build does it)
pnpm migrar:probar  # reset Neon branch "development" from production and apply pending migrations there
```

There is **no test suite** — no test runner is configured. ESLint is **not configured** either, and there is no `lint` script (Next 16 removed `next lint`).

## Git conventions

**Never add a `Co-Authored-By` trailer (or any co-author line) to commits.** Commit messages should contain only the message itself, with no co-author attribution.

## Database migrations

Schema changes for the Neon database go in `db/migraciones/NNNN_descripcion.sql` (4-digit prefix, applied in order). `scripts/migrar.mjs` applies the pending ones, each in its own transaction, and records them with a SHA-256 checksum in the `_migraciones` table; it refuses to run if an already-applied file was edited, so **never edit an applied migration — add a new one**. It takes a session advisory lock, so it connects through Neon's **direct** endpoint (it strips `-pooler` from the host of `DATABASE_URL`).

**Before committing or pushing any new migration, always run `pnpm migrar:probar`** and only push if it passes. It (`scripts/probar-migraciones.sh`, needs `npx neonctl auth`) makes the Neon branch `development` a fresh fork of `production` (creating it the first time, `branches reset --parent` afterwards) and applies the pending migrations there, so a broken migration never reaches the production build. Don't point `.env.local` at that branch expecting it to persist: it's overwritten on every run.

Vercel runs it: `vercel.json` sets `buildCommand` to `pnpm migrar && pnpm build`, so migrations are applied before each **production** build and a failed migration blocks the deploy. In preview deployments (which share the production database) the script exits without doing anything; local `pnpm build` doesn't run it. Instant rollbacks in Vercel don't undo migrations, so keep them backward-compatible with the code currently in production (add columns/tables first, remove them in a later deploy).

## Build caveats

`next.config.mjs` sets `typescript.ignoreBuildErrors: false`, so `pnpm build` **fails on type errors** (types are currently clean). It sets `images.unoptimized: true`. Builds use Turbopack (Next 16 default), whose CSS parser rejects invalid CSS that webpack let through — e.g. Tailwind v4-only syntax like `--spacing(8)` in shadcn classes (the project is on Tailwind 3).

## Environment variables

```
NEXT_PUBLIC_SITE_URL   # public site URL, used for metadataBase, OG image, robots.txt and sitemap.xml (read in lib/site.ts)
DATABASE_URL           # Neon Postgres connection string, server-only, used by app/api/contacto (read in lib/db.ts)
```

Defaults to `https://panoramapesca.org` in production and `http://localhost:3000` in development (trailing slashes stripped). The site name ("Panorama Pesquero") is `siteName` in the same file.

## Architecture

Next.js 16 **App Router** + React 19 + TypeScript, styled with Tailwind + shadcn/ui (Radix), charts via Recharts, visits via `@vercel/analytics`. Path alias `@/*` maps to the repo root. Package manager is **pnpm**.

### No database for content — all data is static TypeScript

All site content is hardcoded in `lib/` (no data API). The only database is a Neon Postgres used **write-only** by the contact form (see "API routes"):

- `lib/especies-data.ts` — private `catalogo` array (92 fisheries from the CNP, `region` is `"Litoral del Pacífico"` or `"Golfo de México y Mar Caribe"`) and `fichas: Record<string, FichaPesqueria>` keyed by `id` (59 fichas), attached at the bottom via `especie.ficha = fichas[especie.id]`. The exported `especies` is `catalogo` filtered to entries **with** a ficha, so fisheries without one are hidden everywhere (catalog, search, counts, routes, sitemap) until their ficha is added. `especie.ficha` is the single source for the detail view.
- `lib/vinculos-data.ts` — hand-curated links from each fishery id to veda ids and normativas document ids (NOM, planes, ZRP); rendered by `components/ficha-vinculos.tsx` (header pills + "Regulación de esta pesquería" card in the Normatividad tab). Each pill links to its target: the veda pill to `/vedas?ids=…`, a single NOM/plan/ZRP to the official document, and several documents (or text with no document) to its `#regulacion-…` block in the card, opening the Normatividad tab.
- `lib/sustentabilidad-data.ts` — hand-curated MSC status, active FIPs (FisheryProgress) and Seafood Watch ratings per fishery id, with `FECHA_CONSULTA` and source links; rendered by `components/ficha-sustentabilidad.tsx` in the always-visible "Sustentabilidad" tab. Only list what matches the ficha's species and area; refresh the date when re-checking sources. Its Spanish texts (notes, details, Seafood Watch species/areas/gear) are translated in `lib/sustentabilidad-data.en.ts` (`sustentabilidadEnIdioma`), so **add the English entry when adding one**.
- `lib/vedas-data.ts` — `vedasData` (146 vedas) plus helpers (`isVedaActive`, `getUnique*`, `formatDateToDDMM`).
- `lib/normativas-data.ts` — `documents` (114) and `CATEGORY_META`, the single source used by the normativas page, the home page and the carousel. Each `description` is one short line saying what the document regulates (shown on its card). `date` is the DOF publication date; for amended laws and regulations (`fechaReforma: true`) it is the date of the last amendment published in the DOF, since the link points to the consolidated text.
- `lib/estados-data.ts` — coastal states per litoral and `estadosDeEspecie()`/`estadosDeVeda()`, which infer the states of a fishery or a veda from its `zona`/`region` text (coastal vedas only count states of their litoral; inland-water vedas any state; nationwide ones none) (state names, BC/BCS, a few known areas, plus `EXCEPCIONES` for strings the matcher would misread) and, for fichas, from the state labels in their per-state charts. Empty = the whole litoral. `lib/mapa-mexico.ts` holds the SVG outline of each state; it's generated by `scripts/generar-mapa-mexico.mjs` from Natural Earth (public domain) — don't edit it by hand.
- `lib/site.ts` — `siteUrl`, `alternos()` and `metadataSeccion()` (per-section, per-language metadata; Next replaces rather than merges `openGraph`/`twitter`, so shared fields are repeated).
- `lib/i18n.ts` — languages, `rutaLocal()`/`sinPrefijo()`, hand-formatted dates per language and the label translators (see "Languages").

Home-page counts are computed from these arrays (`especies.length`, etc.), not hardcoded.

### API routes (`app/api/`)

- `contacto/route.ts` — POST from the `/contacto` form (`components/formulario-contacto.tsx`); validates with the shared rules in `lib/contacto.ts`, drops bots silently (hidden honeypot field `sitio` + minimum time since the form was shown) and inserts into the `mensajes_contacto` table via `lib/db.ts` (`@neondatabase/serverless`). Schema lives in migrations (see "Database migrations"). No email is sent; messages are read in Neon.
- `download/route.ts` — Streams a PDF from an allow-listed official host (`dof.gob.mx`, `gob.mx`, `diputados.gob.mx`, `conapesca.gob.mx`, https only) to avoid acting as an open proxy (SSRF). Keep new hosts in `ALLOWED_HOSTS`.

### Languages (`app/[lang]/`, `lib/i18n.ts`)

The site is in Spanish and English. All pages live under `app/[lang]/` (`lang` is `es` or `en`, `generateStaticParams` + `dynamicParams = false`); `app/[lang]/layout.tsx` is the root layout (sets `<html lang>`, wraps everything in `IdiomaProvider`). Spanish is the default and is served **without a prefix**: `proxy.ts` rewrites `/vedas` → `/es/vedas` internally and 308-redirects any public `/es/…` URL back to the unprefixed one; English lives under `/en/…`. Entering without a prefix always shows Spanish (no Accept-Language redirect). The ES/EN switch is `components/selector-idioma.tsx` (in the navbar on desktop, inside the mobile menu sheet).

The interface is fully translated. Each component keeps its strings in a local `TEXTOS = { es: {...}, en: {...} }` object; client components read the language with `useIdioma()` (`components/idioma-provider.tsx`), which also returns `ruta(path)` to build prefixed internal links — use it for every internal `href`. Server pages read `params.lang`. All 59 fichas are translated: each fishery has `lib/fichas-en/{id}.ts`, an object with the same shape as the data but only the text fields (`TraduccionEspecie`; arrays keep the original positions, `null` leaves a row in Spanish), registered in `lib/fichas-en/index.ts`. `especieEnIdioma()`/`especiesEnIdioma()` in `lib/especies-data.en.ts` merge it over the Spanish original (numbers, colors, images and scientific names always come from the original), so **if you change a ficha's text or the length/order of its arrays, update its English file too**. Keep the "N." prefix of `normatividad[].instrumento` (`ficha-vinculos` matches on it). Text the CNP repeats across fichas lives once in `lib/fichas-en/_comun.ts` (files starting with `_` are not fichas). **A newly published ficha shows in Spanish (with a notice) until its English file is added.** The plan notes in `lib/vinculos-data.ts` are translated in `lib/vinculos-data.en.ts`. Vedas and normativas have English versions in parallel files: `lib/vedas-data.en.ts` (species name and region tables keyed by the Spanish value, via `etiquetaPesqueria`/`etiquetaRegionVeda`; `nombreAcuerdo` stays as the official DOF title) and `lib/normativas-data.en.ts` (title, description and tags by document `id`, via `documentoEnIdioma`). Both fall back to Spanish for missing entries, so **add the English entry when adding a veda or document**. In English, search matches both languages (`textosBusquedaVeda`, `textosBusquedaDocumento`). `AvisoIdioma seccion=…` tells English readers what each section leaves in Spanish. Short data values used as labels (regions, veda zones and types, exploitation status, MSC/FIP/Seafood Watch states, normativas categories) are translated with the `etiqueta*` helpers and `CATEGORIAS_EN` in `lib/i18n.ts`, which fall back to the original value. Data values in query strings (`?region=`, `?zona=`) stay in Spanish.

There are **no `loading.tsx` files**, on purpose: a `loading.tsx` makes the HTML start with its fallback (a spinner or nothing) and the real content only replaces it via inline JS, so crawlers that don't run JS, users with JS off and slow connections see the loading screen instead of the page; it also starts streaming with status 200 before a `notFound()` is known. Pages render from static data, so they don't need one. For the same reason, don't read `searchParams` in a server page (it makes the page dynamic): read the query string in the client after mount, as `EspeciesExplorador` does with `?region=`.

### Pages (`app/[lang]/`)

- `page.tsx` — home: `BuscadorInicio` (search across pesquerías, vedas and normas; fisheries match by name, scientific name, zone and the common/local/scientific names of the ficha's `especiesObjetivo`, so local names like "bosh" or "curuco" work as synonyms — `textosBusquedaEspecie()` in `lib/especies-data.en.ts`, also used by the catalog search), action cards overlapping the hero, "¿Por qué?", `VedasHoy` (active/upcoming vedas, server-rendered with today's Mexico City date via `fechaHoyMexico()`; the page has `revalidate = 3600`, and the client recomputes only if its local date differs; dates are formatted by hand, not with `Intl`, to avoid hydration mismatches), litorales (`MapaLitorales`: clickable map of Mexico by litoral, inland waters or state, fed from the server with each state's fisheries and veda ids so the client doesn't load ficha data), `EspeciesCarrusel` and an "anuarios" teaser.
- `especies/page.tsx` (static) and `especies/[especie]/page.tsx` — server pages that both render the client `EspeciesExplorador` (catalog + side panel with `FichaDetalle`). Each fishery has its own statically generated route `/especies/{id}` (`generateStaticParams`, `dynamicParams = false`, per-species `generateMetadata`), so the initial HTML already contains that ficha — all its sections, not just the active tab (inactive ones are `hidden`; a `<noscript>` style shows them all and hides the tab bar). Picking another fishery swaps the panel client-side and `replaceState`s the URL to `/especies/{id}` (with `/en` in English). Old `/especies?id=…` links (and `/en/especies?id=…`) get a 308 from `proxy.ts` (the catalog is static and doesn't read `searchParams`). `/especies?region=…` preselects the region filter, read in the browser after mount.
- `vedas/page.tsx` — server page that builds `fichasPorVeda` (veda id → linked fichas with their name in the page language, from `pesqueriasPorVeda()` in `lib/vinculos-data.ts`) and renders the client `components/vedas-pagina.tsx` (`VedasFilters` + `VedasTimeline`); the selected veda's detail links to its ficha(s). Built on the server so the vedas bundle doesn't load ficha data.
- `normativas/page.tsx` — document library (also lists vedas via `VedasList`).
- `contacto/page.tsx` — server page (own `generateMetadata`) with the contact form; linked from the footer.
- The `normativas/` page is a client component (and `vedas/` renders one), so their metadata lives in the sibling `layout.tsx` (`generateMetadata` per language via `metadataSeccion()` in `lib/site.ts`, which also sets canonical + hreflang alternates; `especies/layout.tsx` too, for `/especies`). Its plain-string title drops the root `title.template` for children, so `/especies/{id}` sets `title.absolute` itself.
- `layout.tsx` wraps everything with `IdiomaProvider`, `ThemeProvider` (light/dark, follows the system by default; toggle in `selector-tema.tsx`), `Navbar`, `Footer` and `<Analytics />`. `not-found.tsx` is a client component (to read the language). At the `app/` root stay `globals.css`, `opengraph-image.tsx` (outside the root layout, so Next doesn't attach it to `[lang]` pages by itself: it's linked explicitly via `imagenCompartir` in `lib/site.ts`, used by the root layout and `metadataSeccion()`), `robots.ts` (disallows `/api/`), `sitemap.ts` (every page in both languages with hreflang alternates, including `/especies/{id}` for every published fishery), `icon.svg` and `api/`.

### Components

`components/ui/` is generated shadcn/ui (see `components.json`) — treat as vendored primitives. App-specific components live directly under `components/`: `navbar`, `footer`, `page-header`, `filter-bar`, `especie-imagen` (photo from `public/images/especies/{id}.jpg` with icon fallback), `buscador-inicio`, `vedas-hoy`, `mapa-litorales`, `especies-carrusel`, `especies-explorador`, `ficha-detalle`, `vedas-filters`, `vedas-timeline`, `vedas-list`, `idioma-provider`, `selector-idioma`, `selector-tema`, `aviso-idioma`, `formulario-contacto`, `texto-cientifico` and `cientifico-ficha` (render scientific names in italics inside any text; the detector in `lib/cientificos.ts` only recognizes genera and epithets that appear in the data's scientific-name fields, and the fichas detector lives in `lib/cientificos-fichas.ts` so vedas pages don't load ficha data).

### Leftovers from the old Postgres version

Postgres dependencies, `scripts/` and `initdb.d/` were removed. Only `data/` (gitignored CSVs) remains locally.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

100 konkreta förslag för att vitalisera hela Orusts kommun.
Oberoende, opolitisk plattform. Inspirerad av HBG City 100.

## Kommandon

```bash
npm run dev      # Startar dev-server på localhost:4321
npm run build    # Bygger till ./dist/
npm run preview  # Förhandsgranskar bygget lokalt
npx astro check  # TypeScript-validering
```

**Deploy till NAS** (gör alltid direkt efter ändringar):
```bash
npm run build && rsync -avz dist/ mattiaswahlberg@neomeda-nas.lan:/volume2/web/helaorust/
```

## Arkitektur

**Produktions-URL:** https://helaorust.neomeda.eu

**Stack:** Astro 5 (statisk) + React-öar (islands) + Tailwind CSS 4 + TypeScript

**Routing:** Astro filbaserad. Dynamiska sidor: `forslag/[id].astro` och `tema/[id].astro`.

**Data-modell:** All data är statisk TypeScript i `src/data/`:
- `types.ts` — `Theme` och `Proposal` interfaces
- `themes.ts` — 10 teman
- `proposals/tema-NN-namn.ts` — 10 förslag per fil, indexerade i `proposals/index.ts`
- `proposal-images.ts` — Mapping från förslag-ID till bildfilnamn

**React används bara** för `ExploreFilter.tsx` (filtreringsgränssnittet på `/utforska`). Alla andra sidor är ren Astro.

**Sidor:** `index.astro`, `utforska.astro`, `om.astro`, `arshjul.astro` (årshjul), `dashboard.astro` (översikt), `404.astro`

**Layout:** `BaseLayout.astro` wrappas runt alla sidor — nav, footer, Open Graph-metadata, analytics.

## Proposal-struktur

Varje `Proposal` har: `id`, `themeId`, `title`, `subtitle`, `story`, `what`, `why`, `who`, `cost` (`'Liten'|'Medel'|'Stor'`), `timeline` (`'Quick win'|'Medel'|'Långsiktig'`), `targetGroup`, `season`, `location`, `sustainability` (social/ecological/economic 1–5), `associations`, `type`.

## Färgpalett (CSS custom properties)

```
--color-ocean: #1e3a5f    (huvud)
--color-forest: #2d5a3d   (sekundär)
--color-sunset: #e8733a   (accent)
--color-sand: #f5f5f0     (bakgrund)
```

## Språk & ton

- Lättläst svenska, korta meningar
- Positivt och framåtlutat — inga klagomål, bara förslag
- "Utifrån och in"-perspektiv

## Bilder

AI-genererade med Orust-specifik prägel:
- Orter: Henån, Mollösund, Ellös, Varekil, Tegneby, Stocken, Lyse
- Industri: Hallberg-Rassy båtvarvet i Ellös, båtbyggeri, hantverkstradition
- Fiske: sill, lax, hummer — sillmarknaden i Mollösund
- Natur: Skandinaviens tredje största ö, insjöar, kust, skog
- INTE generiska Bohuslän-fiskebyar

**Namnkonvention:** `public/images/proposals/tema{NN}-{a,b,c}.png` — varje tema har 3 bilder delade av 10 förslag (mappas i `proposal-images.ts`).

**Bildgenerering med nano-banana:**
```bash
# 1. Generera (sparas automatiskt till ./generated_imgs/)
#    mcp__nano-banana__generate_image { prompt, use_pro: true }
# 2. Kopiera till rätt plats
cp generated_imgs/<filnamn>.png public/images/proposals/tema{NN}-{x}.png
# 3. Verifiera med ls innan deploy — lita inte på antaganden om vilka filer som finns
ls public/images/proposals/ | sort
```

## Gotchas

- **Tailwind:** Används via Vite-plugin (`@tailwindcss/vite`), inte PostCSS. Importeras i `src/styles/global.css`.
- **Bilder:** Lagras i `public/images/proposals/`, `public/images/themes/`, `public/images/plans/`

## Teman (10 st, 10 förslag per tema)

1. Centrum & mötesplatser (Henån)
2. Havet & fisket
3. Båtbyggeri & hantverk (Hallberg-Rassy, Ellös)
4. Unga & framtid
5. Mat & skaldjur
6. Föreningar & gemenskap
7. Natur & friluftsliv
8. Byar & hamnar (Mollösund, Ellös, Varekil, Tegneby)
9. Koppla ihop (Stenungsund, Göteborg, kollektivtrafik, färjor)
10. Hållbart liv & innovation

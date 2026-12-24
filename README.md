# Stanley Nwite

Portfolio of Stanley Ejike Nwite, hyperrealism artist in graphite and charcoal.

Built with Next.js (App Router), TypeScript and plain CSS. No UI libraries.

## Editing content

Almost everything lives in **`src/content/site.ts`**:

| What | Where |
| --- | --- |
| Instagram handle and other social links | `site` |
| Show or hide prices | `site.showPrices` |
| Works (title, story, medium, size, price, award) | `works` |
| Prizes, shows and press | `recognition` |

The artist and process text are in `src/app/page.tsx`. Works appear in the room in the order they are listed.

## The room

`src/components/Room.tsx` pins the works and drives `src/components/dust.ts`, a small WebGL2 renderer that breaks each drawing into graphite dust and settles it as the next. Without WebGL, or with reduced motion switched on, the works are ordinary full-height sections.

## Motion

`src/components/Motion.tsx` runs the scroll motion below the room. Put `data-scrub` on an element to give it `--p` (0 to 1) as it is scrolled in, `data-in` to reveal it once, or wrap a heading in `<Light>` to light it word by word. `DustName.tsx` is the footer name.

## Works

### Adding a work

1. Save two WebP files in `public/works/`: `{slug}.webp` (about 1100px wide or more, used by the magnifier) and `{slug}-sm.webp` (720px wide).
2. Add an entry to `works` with the full image's `width` and `height`. Its page is created automatically at `/works/{slug}`.

## Images

Images never go through Vercel's optimiser. Resize and compress them to WebP before adding them.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Import the repo on Vercel. Share links use the project's production domain automatically.

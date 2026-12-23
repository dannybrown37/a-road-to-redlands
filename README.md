# A Road to Redlands

Promo site for [the book by Obrey Brown](https://www.amazon.com/dp/B0HJ19LVFD): sports stories that all lead
back to Redlands, California. One long page plus a 404, built with [Astro](https://astro.build) as static files.
No client-side JavaScript.

Live at https://dannybrown37.github.io/a-road-to-redlands/. Merging to `main` deploys it.

## Edit the content

The facts, quotes and links are in `src/content/book.ts`. Headings and button labels are in `src/components/`.

- **Every statement needs a source**: the Amazon listing, the back cover, or
  [the author's blog](https://redlandsconnection.wordpress.com/). Don't add quotes, reviews or facts without one.
- **Connections**: the bracket holds exactly 16, eight a side. Swap one for another; the build fails on any other number.
  The lines are drawn by `src/lib/bracket.ts`.
- **Cover and portrait**: `src/assets/cover.jpg` (2:3) and `src/assets/portrait.jpg`.
- **After changing the title, author or cover**, run `just og` to redraw the share card.

## Run it

Needs Node 22+, [just](https://just.systems), [prek](https://prek.j178.dev) and Chrome.
The exact Node version Astro needs is installed with the dependencies.

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `just setup`       | Install dependencies and git hooks                  |
| `just dev`         | Live site at http://localhost:4321                  |
| `just build`       | Static site into `dist/`                            |
| `just check`       | Formatting, lint, types, unit tests                 |
| `just test`        | Unit tests only                                     |
| `just lighthouse`  | Fails unless every score is 100, mobile and desktop |
| `just screenshots` | Full-page shots into `docs/screenshots/`            |
| `just og`          | Redraw `public/og.jpg` and the icons                |

## Hosting

`siteUrl` in `book.ts` and `base` in `astro.config.ts` set the address. If `base` changes, change `BASE` in
`scripts/browser.mjs` too.

## Fonts

Self-hosted under the SIL Open Font License (`src/assets/fonts/`): Newsreader for text, and
Bricolage Grotesque for headlines, cut down to its condensed width.

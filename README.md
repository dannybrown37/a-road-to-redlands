# A Road to Redlands

Promo site for [the book by Obrey Brown](https://www.amazon.com/dp/B0HJ19LVFD): sports stories that all lead
back to Redlands, California. One long page plus a 404, built with [Astro](https://astro.build) as static files.
No client-side JavaScript.

Live at https://dannybrown37.github.io/a-road-to-redlands/. Merging to `main` deploys it.

## Edit the content

The author edits the words and pictures in [Pages CMS](https://app.pagescms.org/), which saves each change to this repo as a
plain file. [The guide](docs/guide.md) is written for the author.

```mermaid
flowchart LR
  A[Author: edit and save] --> P[Pages CMS] --> G[File on main] --> B[GitHub Actions build] --> S[Site]
```

| In the editor     | File in `src/content/pages/` |
| ----------------- | ---------------------------- |
| Book and buy link | `book.yml`                   |
| Trivia question   | `trivia.yml`                 |
| About the book    | `about.yml`                  |
| Connections       | `connections.yml`            |
| From the blog     | `passage.yml`                |
| About the author  | `author.yml`                 |
| Pictures          | `src/assets/pictures/`       |

- `.pages.yml` is the form the author sees. `src/content.config.ts` checks the same fields at build time. Change both
  together: a save in the editor deletes any field that `.pages.yml` does not list.
- **Every statement needs a source**: the Amazon listing, the back cover,
  [the author's blog](https://redlandsconnection.wordpress.com/), or the author directly.
  Don't add quotes, reviews or facts without one.
- **Connections**: the bracket holds exactly 16, eight a side. The build fails on any other number. The lines are drawn by
  `src/lib/bracket.ts`.
- **Not in the editor**: the title and author name (`src/lib/site.ts`), and small labels (`src/components/`).
- **After a new cover line or cover**, run `just og` to redraw the share card.
- If a build fails, the last good version of the site stays up.

## Run it

Needs Node 22+, [just](https://just.systems), [prek](https://prek.j178.dev) and Chrome.
The exact Node version Astro needs is installed with the dependencies.

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `just setup`       | Install dependencies and git hooks                  |
| `just dev`         | Live site at http://localhost:4321                  |
| `just build`       | Static site into `dist/`                            |
| `just check`       | Formatting, lint, types, tests                      |
| `just test`        | Tests only: units, the editor form, and test builds |
| `just lighthouse`  | Fails unless every score is 100, mobile and desktop |
| `just screenshots` | Full-page shots into `docs/screenshots/`            |
| `just og`          | Redraw `public/og.jpg` and the icons                |

## Hosting

`site` and `base` in `astro.config.ts` set the address. If `base` changes, change `BASE` in
`scripts/browser.mjs` too.

## Fonts

Self-hosted under the SIL Open Font License (`src/assets/fonts/`): Newsreader for text, and
Bricolage Grotesque for headlines, cut down to its condensed width.

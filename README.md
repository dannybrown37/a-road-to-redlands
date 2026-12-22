# A Road to Redlands

Promo site for the book. One long page plus a 404, built with [Astro](https://astro.build) as static files.
No client-side JavaScript.

## Edit the content

Everything is in `src/content/book.ts`: title, author, blurb, excerpt, quotes, bio, buy links, domain.

- Invented stand-ins are marked `// PLACEHOLDER`. Replace the text, then delete the marker.
- `just placeholders` lists what is left.
- Cover: put a 2:3 image in `src/assets/`, then in `book.ts`:

  ```ts
  import cover from '../assets/cover.jpg';
  // ...
  cover,
  ```

  The portrait works the same way.

- After changing the title, author or cover, run `just og` to redraw the share card.

## Run it

Needs Node 22+, [just](https://just.systems), [prek](https://prek.j178.dev) and Chrome.
The exact Node version Astro needs is installed with the dependencies.

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `just setup`       | Install dependencies and git hooks                  |
| `just dev`         | Live site at http://localhost:4321                  |
| `just build`       | Static site into `dist/`                            |
| `just check`       | Formatting, lint, types                             |
| `just lighthouse`  | Fails unless every score is 100, mobile and desktop |
| `just screenshots` | Full-page shots into `docs/screenshots/`            |
| `just og`          | Redraw `public/og.jpg` and the icons                |

## Before launch

- Set `siteUrl` in `book.ts`. Share cards and the sitemap use it.
- `just placeholders` should print `None left.`
- Upload `dist/` to any static host. Point its not-found page at `404.html`.

## Fonts

Gloock and Newsreader, self-hosted under the SIL Open Font License (`src/assets/fonts/`).

# List the recipes
default:
    @just --list

# Install dependencies and the git hooks
setup:
    npm ci
    prek install

# Live-reloading site at http://localhost:4321
dev:
    npm run dev

# Static site into dist/
build:
    npm run build

# Formatting, lint, types and unit tests
check:
    npm run check

# Build, then require 100 everywhere on mobile and desktop (median of 3 runs)
lighthouse: build
    npm run lighthouse

# Build, then save full-page shots to docs/screenshots/
screenshots: build
    npm run screenshots

# Redraw the share card and icons after changing the title, author or cover
og:
    npm run og

# Unit tests only
test:
    npm test

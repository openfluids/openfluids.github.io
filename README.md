![openfluids.github.io banner](https://raw.githubusercontent.com/openfluids/openfluids.github.io/main/assets/readme-banner-v3.jpg)

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

`openfluids.github.io` is the openfluids website: an open, collaborative workshop for fluid flows.

The page is static: HTML, plain JavaScript with WebGL, two fonts and still images. It has no build step, and it loads
nothing from another site. GitHub Pages serves `main`, folder `/docs`.

## Change the site

- `docs/site.js`: the projects, their one-line descriptions and their links.
- `docs/index.html`: the headline, the navigation and the styles.
- `docs/hero.js`: the smoke rings. `docs/models.js`: the object on each project card.
- `docs/page.js`: the page logic. `docs/gl.js`: the WebGL renderer.
- `docs/llms.txt`: the same project list as plain text. Change it together with `docs/site.js`.

To see the page locally, run `python3 -m http.server -d docs` and open `http://localhost:8000`.

`mise run check` checks the links, pictures and fonts. `mise run browser` checks motion, pause and layout in Chromium;
it needs the `playwright` package. Every address the page may hold is listed in `tests/links.json`.
Set `SITE_WORDS` to the path of a JSON list of words (each one a regular expression) to check that the page does not hold them.

## Licence

Apache-2.0. See [LICENSE](LICENSE). The fonts in `docs/fonts/` stay under the SIL Open Font License 1.1. See
`mm-heddle-OFL.txt`, `mm-sans-OFL.txt` and `mm-weft-OFL.txt` in that folder.

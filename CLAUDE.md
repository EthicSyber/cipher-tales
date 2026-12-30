# CLAUDE.md

Guidance for Claude Code (and any other contributor) working in this repository.

Cipher Tales is the owner's story site: stories that grow out of their songs, plus the music. It is a static site in `site/`, published to https://ethicsyber.github.io/cipher-tales/ by `.github/workflows/pages.yml`. The owner's profile (cyber-profile) and books (raven-dove) are separate sites.

## Commands

```bash
python3 -m unittest -v                    # the pre-push check: the same step CI runs
python3 -m http.server 8000 -d site       # preview (fetch needs a server)
```

## Rules

- **The owner's words.** Stories, lore and biography come from the owner. Edit them, never invent them. The unpublished AgentX1009 book stays off the site and out of this repo. Never name the owner's employers.
- **Each story has its own look.** The site around the stories stays quiet. A story page uses `series--themed` and its own `theme-<page>` class in `site.css`, with the same colours in `music.json` (tested).
- **An album holds more than one operation** (owner). Never write that an album is a single mission or operation.
- **Missions match the music.** `data/music.json` is the source for albums; the story page repeats each title, place, note and cover, and a test checks they match.
- **One menu everywhere.** Every page except `404.html` has the same header. Add a new page to `CURRENT` in `tests/test_site.py`. A page inside Stories marks Stories with `aria-current="true"`.
- **Nothing from other origins**, except Suno players on `music.html`. No inline scripts or styles; the CSP is tested.
- **No HTML strings in JavaScript.** Use `createElement` and `textContent`.
- **Motion** needs a still version under `prefers-reduced-motion: reduce`. Banner videos are muted, under 4 MB, and have a Pause button.
- **Copyright.** All rights reserved, in every footer, the README and `LICENSE`. Don't loosen it.
- **No dependencies.** Tests use the Python standard library only.
- **Changelog and versions.** Each release bumps `?v=<version>` on every script, stylesheet and module import to the newest changelog version (tested).

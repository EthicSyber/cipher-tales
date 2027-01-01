# Cipher Tales

The home for my stories and the music they grow from. Each story is another perspective on what the songs tell. AgentX1009 is the first and Talon Shell is the second.

**Live site:** [ethicsyber.github.io/cipher-tales](https://ethicsyber.github.io/cipher-tales/)

| Page | What it holds |
| --- | --- |
| Stories (home) | A card for every story |
| AgentX1009 | Her albums in story order |
| Talon Shell | DED-HACK, her games and her seven albums |
| Music | Every album, with players |
| About | A few lines about me and links to my other work |

## Work on it

Plain HTML, CSS and JavaScript modules. No frameworks, and nothing loaded from other sites except Suno's players on the Music page.

```sh
python3 -m unittest -v                     # the pre-push check (same as CI)
python3 -m http.server 8000 -d site        # preview at http://localhost:8000
```

Albums and songs are in `site/data/music.json`. A mission's title, summary and cover also appear on its story page, and the checks make sure the two match.

## Copyright

© 2026 Christopher Aaron Moore. All rights reserved. No license is granted. See [LICENSE](LICENSE) for the full terms.

This covers everything here: the code, the design, the stories, the song lyrics, the songs and recordings I made on Suno (on a paid plan, claimed to the fullest extent the law allows), album and character art, and the characters and worlds of AgentX1009, Talon Shell and DED-HACK. None of it may be copied, reused, sold or used to train AI without my written permission. This repository is public so the site can be hosted; that does not make it open source.

The songs are hosted on Suno. Suno's player, service and trademarks belong to Suno.

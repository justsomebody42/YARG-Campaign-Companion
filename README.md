# YARG Campaign Companion

I recently picked up my guitar again when my kids asked about it gathering dust in the corner...
Having so many great memories of starting a night out with friends meeting to play a couple of songs before hitting the streets together, I was more than happy to play again with my kids.
As my beloved Playstation bit the dust years ago, I stumbled upon YARG and was stunned that this existed without me ever noticing it before.

I am by no means a hardcore player and am far from being able to master many of the harder songs, but I always enjoyed the "story" part and the progression of the original games.
So, I thought to myself, why not add this to YARG?
Being a mostly Java/React focused dev, my natural fit was a companion app that simply monitors the scores.db.
It's intended to run in a browser or as PWA on the same machine you play YARG with, so it can monitor stats in realtime, but you can as well use it completely separate and simply drop your scores.db.

By now, YARG has announced the career mode for 0.16, but I'm sure this project can still add a little extra ;)

This is a fun side-project, so bear with me if there are a few rough edges, but at this point, I think it's working well enough to give it to you to play around with it.
Feel free to open an issue if you find a bug or have ideas for new features/improvements.

If you enjoy this, let me know! It's always nice to know when sharing brings joy to others.

And always remember: Sharing, being friendly and helping others don't cost you much, but make the world a better place!

## What it does

- **Tours**: the career modes of the classic Guitar Hero and Rock Band games, rebuilt as tours of sets that unlock while you play your own songs in YARG - by passing songs, collecting stars or earning fans, with encores and boss battles.
- **Your library**: scan your song folders once and the app knows which tour songs you have, previews them in a small player and shows their album covers.
- **Career**: your overall stats, and a discography where every tour earns a silver, gold, platinum, diamond or legendary record award.
- **Trophies**: achievements in bronze, silver, gold and platinum.
- **Band**: spend your stars on collectible band members and put your own lineup on stage.
- **Studio**: build and share your own tours.
- **Live**: keep it open on a second screen and it picks up every new score from YARG's scores.db.

<table>
    <tr>
        <td><a href="docs/screenshots/tours.jpg"><img src="docs/screenshots/tours.jpg" alt="Tours" width="260"></a></td>
        <td><a href="docs/screenshots/tour.jpg"><img src="docs/screenshots/tour.jpg" alt="Tour" width="260"></a></td>
        <td><a href="docs/screenshots/set.jpg"><img src="docs/screenshots/set.jpg" alt="Set" width="260"></a></td>
    </tr>
    <tr>
        <td><a href="docs/screenshots/career.jpg"><img src="docs/screenshots/career.jpg" alt="Career" width="260"></a></td>
        <td><a href="docs/screenshots/trophies.jpg"><img src="docs/screenshots/trophies.jpg" alt="Trophies" width="260"></a></td>
        <td><a href="docs/screenshots/song.jpg"><img src="docs/screenshots/song.jpg" alt="Song" width="260"></a></td>
    </tr>
</table>

## Documentation

Read the full documentation online at **[justsomebody42.github.io/YARG-Campaign-Companion](https://justsomebody42.github.io/YARG-Campaign-Companion/)**. It's also built into the app: the **Docs** link in its footer opens it.

- [Overview](docs/index.md) and the app's pages: [Tours](docs/tours.md), [How progression works](docs/progression.md), [Career and trophies](docs/career.md), [Band](docs/band.md), [Custom tours](docs/custom-tours.md), [Song player and album art](docs/player.md), [YARG career export](docs/career-export.md)
- [Installation](docs/installation.md): running the app, usage, storage and account sync

## Credits

The instrument, difficulty and star icons are actually [YARG](https://github.com/YARC-Official/YARG)'s own art, used under their [LGPLv3](https://github.com/YARC-Official/YARG/blob/master/LICENSE) license. I grabbed them once via `scripts/fetch-yarg-icons.mjs` instead of pulling them from GitHub at runtime.

The per-game "source" badges (Rock Band, Guitar Hero, etc.) come from [YARC-Official/OpenSource](https://github.com/YARC-Official/OpenSource), a public-domain community project - though the trademarks of the actual games/brands stay with their own owners. Grabbed once via `scripts/fetch-source-icons.mjs`, same reasoning as above.

## AI assistance

- **Code:** most of the code, tests and documentation were written by Claude (Anthropic) via [Claude Code](https://claude.com/claude-code). I made the design and product decisions, steered the work and reviewed and tested every change.
- **Art:** the tour cards, set banners and award discs are generated locally with [Krea 2](https://huggingface.co/krea/Krea-2-Turbo) (Krea 2 Community License) through the `dev-standards/artgen` pipeline. Every image is picked by hand; bands appear only as anonymous silhouettes.

As this is a hobby side project I'm quite happy to be able to implement it in a much shorter timeframe than I ever could have without the assistance of AI tools.
Nonetheless, many years of experience are baked into the decisions, UI design, AI steering and review of the code, so I personally am fine with putting this out in the open.
If you came here to cry "AI SLOP", I don't care. Just don't use it, if you don't like it.
It's a fun, hobby project and last but not least, it's free! So, enjoy it!

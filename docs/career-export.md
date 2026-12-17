# YARG career export

YARG's nightly build has a career mode with custom careers. Any tour can be turned into a YARG career, matched against your scanned song library.

## In the app

On the Mixing Desk (Library section), the "YARG career export" card lists all tours with how many of their songs are in your library. Hidden tours start unchecked. Pick the tours, then:

- **Write to YARG folder** (Chromium-based browsers): choose `%USERPROFILE%\AppData\LocalLow\YARC\YARG\nightly\custom` - the careers are written straight into it.
- **Download careers.zip**: extract it into that `custom` folder (it contains a `careers` and an `icons` folder).

Restart YARG afterwards. The card needs an uploaded song library scan.

## Script

The same export also runs from the repo, for all built-in and example tours:

```sh
cd frontend
npm run generate:careers -- --library "D:\Songs\song-library-scan.json"
```

It writes `careers.zip` and lists every song missing from your library.

- `--library <path>`: a `song-library-scan.json`. Required, repeatable (one per scanned folder)
- `--config <path>`: a Configuration export from the Mixing Desk. Its links from the "Missing songs" page and its cover and set background images are used. Repeatable. Replaces the default (all files in the repo root's `examples/configs/`, if that folder exists), so pass those too if you still want them. The built-in set banners (`src/assets/art/set-banners/`) are always included; images from these files override them.
- `--out <path>`: other output file (default `careers.zip`)

The script renders tour icons via `sharp` from the repo root's `node_modules`, so run `npm install` in the repo root too.

## Notes

- Songs are matched like in the app: the tour game's own version first, then any version with the same title and artist, then your manual link.
- Songs are referenced by artist, title, source (`icon`) and charter exactly as in your library, so careers also work for others with the same song packs. Charts without a charter or `icon` are referenced by their song hash instead, which only works with the exact same chart file. Songs missing from your library show up as missing in YARG.
- Songs from the official YARG setlist (`.yargsong`) can't be referenced - the files are encrypted - and always show up as missing.
- Images: a tour's cover image becomes the career background (not displayed by YARG nightly yet, not even for its own careers), and a set background image is shown in the dialog when that set unlocks (bonus tiers reuse their set's image). Your own images win over the built-in set banners. Only JPEG and PNG are supported by YARG. They are stored in a folder next to each career file.
- Career list icons: built-in tours use YARG's own game icon. For other tours with an `iconSvg`, it is rendered to a 256×256 PNG - the career then uses the gameId as its source and the icon is written to `custom/icons`. Currently YARG only loads icons of sources used by songs in your library, so these icons don't show up yet.
- YARG has no encores, boss battles, bonus songs or fans. Each becomes its own bonus tier after its set: bonus songs open with the set, the encore once its reveal count is completed, the boss battle once every regular song (found in your library) is completed. `linear_tier` tours unlock by completed songs, fan thresholds are converted to stars. Song requirements (minimum stars or percentage) aren't exported.
- Re-exporting overwrites the same career files (stable ids), so career progress is kept.

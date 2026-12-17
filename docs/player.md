# Song player and album art

As a fun gimmick, a song player for the songs from your library is available in the app header.
Capable enough to preview a song or play the setlist of a tour, but by no means meant to be a full blown media player...
Once you've scanned a song library (see [Your song library](./tours.md#your-song-library)), you can also preview the actual song audio right from the app. A small play button shows up next to individual songs, next to each set's header, and next to the tour title itself - "Play now" replaces whatever's currently queued, "Add to playlist" appends to the end. A compact player (play/pause, stop, skip previous/next) lives in the header and keeps playing as you navigate between pages. For this to work, you need to grant access to library folders once after uploading a scan.

## Granting playback access

Scanning your library only reads `song.ini` metadata through the shell script - it doesn't give the browser access to the actual audio files, that's a separate step. On the Mixing Desk, next to each scanned folder, click the small play-circle icon and pick that exact same folder again in the browser's folder picker. This grants the app read access to that folder's audio files (nothing gets uploaded anywhere). Browsers pause that access every time you reload the app - that's a browser security thing, not something I can work around. When that happens, an amber **Reconnect library** button shows up in the header: one click and a small "Allow" prompt from the browser bring back playback and album covers, no need to pick the folders again.

This uses a browser file-access API that's Chromium-only (Chrome/Edge) - same limitation as the [live scores.db refresh](./installation.md#usage).

## A note on stems

Plenty of YARG/Clone Hero song folders split their audio into separate instrument tracks (stems) rather than one premixed file, since the game mixes them live while you play. The player picks up on this: it detects every audio file present in a song's folder and plays them all together, so you get the full song instead of just one isolated instrument. If a song has a dedicated crowd-noise track, it's muted by default (there's a toggle for it on the Mixing Desk, if you want it...) since it's mostly just noise outside of actually playing.

## Album art

The same playback access also unlocks album covers: the app reads each song folder's `album.png` (or `album.jpg`) and shows it in the song dialog, next to every song in a tour's setlist, in the Next Up cells and the header player. Tours and sets without a custom image get a grid of their songs' covers instead. Nothing is downloaded from the internet - only covers from your own library are used.
With the backend and a login, covers also reach devices without song folders (e.g. your phone): see [Shared album covers](./installation.md#shared-album-covers).
Wherever no cover is available (no playback access, another browser, a song you don't own), a generated pattern based on the song title is shown instead, so every song keeps its own look.

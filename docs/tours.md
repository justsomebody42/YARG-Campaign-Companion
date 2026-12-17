# Tours

## Tours overview

The stats bar on top counts your finished tours, the sets you've played, your 5★ sets and the hardest difficulty you've five-starred a whole set on.
Below it, **Next up** suggests three songs to play: the one that's closest to finishing a set, the one where the next star is easiest to earn, and the one with your weakest accuracy.
All tours follow, grouped into **On tour** (started), **Tour finished**, **Not booked** (not started yet) and **Hidden**. Search and sort them in the top right corner.
You can hide tours if you want them out of the way for now... Hidden tours don't count toward the tours page and career stats either (achievements stay as earned).
When you upload or remove a song library scan, tours with none of their songs in your library are hidden automatically - so a small library doesn't flood the missing songs list with tours you can't play anyway. They come back by themselves once a later scan contains at least one of their songs. Hiding or showing such a tour yourself turns the automatic handling off for it.

![Tours](./screenshots/tours.jpg)

## Tour page

Each tour shows its stars, sets played, gold stars, how many of its songs are in your library and the play time (with the time left).
The setlist has one banner per set, with its stars, the difficulty you've five-starred it on and its badges ("5★ set", "x/y cleared").

![Tour](./screenshots/tour.jpg)

## Set page

Click a set's banner to open its own page with every song, your best run (instrument, difficulty, stars) and each song's chart difficulty per instrument. The arrows in the top right step through the sets.

![Set](./screenshots/set.jpg)

## Song details

Click any song for its details: album cover, source, chart difficulty per instrument, album/genre/year, every tour and set it appears in and all your runs.

![Song](./screenshots/song.jpg)

## Your song library

If you chose to scan your local YARG song folder(s), songs in a tour will be marked as available or missing.
Unfortunately, the Chromium file API prevents access to .ini files which hold the necessary meta data, so I have decided to externalize the scanning process into a separate shell script. Run this once in every one of your song libraries and upload the resulting .json file on the Mixing Desk. It reads song folders (`song.ini`) and packed `.sng` files; `.sng` songs can't be previewed.
As song libraries are probably not updated too often, this seemed to be a good compromise...

You can choose on the Mixing Desk whether missing songs should be ignored for the set completion or not, which is enabled by default. This only kicks in for an unlocked set once you've played at least one of its songs - a set (or tour) you own nothing of stays untouched.
For tours that unlock sets by accumulated stars rather than pass/fail, a missing song otherwise always contributes 0 stars - which can make a set impossible to unlock if enough of its songs are missing. The Mixing Desk lets you configure how many stars a missing song is assumed to have earned (0-5, default 3). Those assumed stars are shown as such: "3★ assumed" on the song, "(n assumed)" on the set and in the tour's star count.

Sometimes a song isn't really missing - a chart's `song.ini` just has a typo, or spells the artist slightly different than the tour data. The Mixing Desk lists every tour song it couldn't match, so you can search your own library and link the real one yourself; once linked, it counts as available everywhere, same as an exact match. Songs you really don't have can be ignored instead - they still count as missing, but no longer show up in the "Missing songs reviewed" setup check. Links and ignores only apply while a song stays unmatched, so a later library scan that finds it simply takes over.

### Official YARG setlists

The setlists the YARG installer downloads (`.yargsong` files) are encrypted, so the scan script only reads artist and title from their file names (`Artist - Title.yargsong`) and tags songs from the official setlist with the YARG icon. Run the script in the setlists folder as well and upload the result as a second library folder. These songs count for matching, but can't be previewed and have no album, genre, year or chart difficulty.

## Tour images

I deliberately did not include any original images to avoid copyright issues.
Every built-in tour ships with its own generated tour card and set banners, bundled with the app - nothing to import.
On top of that, you can add your own images to tours, either by link or as a file:

- Card image: the icon on a tour's card on the tours page. It's the card's background (2:1); without one, the card shows the built-in card art, then the cover, then a mosaic of the album covers.
- Cover image: the icon on the tour page. Without one, the header shows the tour's card image or built-in card art.
- Set banners: the icon in the top-right corner of a set's banner, on the "Up next" card and on the set's own page.

Your own card image or banner replaces the built-in one; "Reset to built-in image" in its dialog, or "Reset tour images" on the Mixing Desk for all tours, brings the built-in ones back.
All of them are backed up as part of the Configuration export/import on the Mixing Desk - see [Configuration](./installation.md#configuration).
If anyone wants to contribute better images, I'll be more than happy to include them!

## Included tours

I tried to resemble the unlock mechanics and the tiers of the original games as closely as possible using publicly available info (mainly Wikipedia).
If you find any issues, let me know (create an issue), or submit a PR.

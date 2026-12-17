# How progression works

Every tour uses one of three unlock methods:

- **Tier by tier**: pass every song in a set (including its Encore/Boss Battle, if it has one) to unlock the next set.
- **Accumulated stars**: sets unlock once you've collected enough stars in total, no matter which songs they came from.
- **Accumulated fans**: sets unlock once you've earned enough fans in total, mirroring Rock Band 2's world tour. Fans are estimated per song from your score, notes hit, difficulty, star rating and accuracy - There is no published 'official' fan-gain formula, so this is a deliberate approximation tuned to match the original pacing/feel, not a verified reconstruction of it.

Some sets also have an Encore and/or a Boss Battle on top of the regular songs, mirroring how the original games handled those:

- The Encore stays hidden until you've passed most of the regular songs (75% by default).
- The Boss Battle stays hidden until you've beaten the Encore - or, if the set has no Encore, until you've passed every regular song.
- Passing the Boss Battle needs a bit more than the usual single star by default (3 stars), so it actually feels like a fight instead of just showing up.

All of this is configurable per set - see the [attribute tables](./custom-tours.md#campaigntier-attributes) if you're building your own tour.

Missing songs from your library can be counted as passed once you've played at least one song of that set, so a set you can't fully play still unlocks the next one - see [Your song library](./tours.md#your-song-library).

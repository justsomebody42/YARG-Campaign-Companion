# Career and trophies

## Career

Your overall stats: gold stars, stars earned, average stars per song and songs played. A song that appears in several tours counts once (matched by title and artist), using its best score.

### Discography

Every tour is an album, and playing it well earns it a record award for your wall. Hover an award to see why you got it and what the next level still needs.

| Award     | Earned when                  |
| --------- | ---------------------------- |
| Silver    | 50 % of the tour's stars     |
| Gold      | 80 % of the tour's stars     |
| Platinum  | the tour is finished         |
| Diamond   | finished, with every song 5★ |
| Legendary | every song 5★ on Expert      |

Tours without an award yet don't show up, so the wall only holds what you've earned.

### Highlights and records

**Highlights** shows the song you almost played perfectly and your nemesis, the one with the most missed notes. **Records** collects the rest: encores and bosses, brutal and perfect clears, your main instrument, difficulty and accuracy, and the songs you've played outside any tour.

![Career](./screenshots/career.jpg)

## Trophies

Achievements in bronze, silver, gold and platinum: general milestones, five-starring songs per genre (Genre Aficionado), songs and whole sets five-starred per difficulty (Rock Scholar, Set Titan), a few hidden surprises and a set per built-in tour. Progress bars show how far you are on the ones you haven't unlocked yet.

![Trophies](./screenshots/trophies.jpg)

## Charts

Only available when the app runs with its backend and you're logged in: the **Charts** tab ranks every account in a Top 10 by total stars, gold stars, accuracy, or 100% clears, based on the scores each account has synced (`GET /api/charts/{metric}`).
Only built-in tour songs count (each distinct song once), so custom tours don't give anyone an advantage. Accuracy only lists accounts with at least 10 songs played. If you're not in the Top 10, your own position is shown below the list.

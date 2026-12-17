# Custom tours

It's easy enough to create your own tours.
The JSON schema is available on the Mixing Desk.
When you export a custom tour, its icon, cover image, card image and any per-set background images are exported as well, so it can be shared or stored as a backup with the images.
As well, the **Studio** is an editor to create new tours, if you don't want to edit the raw json...

## Example tours

`examples/campaigns/` in the repository holds ready-to-import tours, each a single self-contained JSON file with its icon, card and set banners embedded. Import them on the Mixing Desk ("Custom tours"), take them as a reference, enjoy or delete them:

- **YARG Official Setlist**: one set per wave, with the YARG Mania mini-waves and singles as bonus songs. Extend it in the Studio when new waves come out.
- **Seattle Sound: A Grunge Voyage**, **Festival Crashers: 2000–2010 Revival**, **Alice in Chains: The Chronicles**: fictional tours.

## Campaign attributes

In the JSON, a tour is a "campaign" and a set is a "tier".

| Attribute      | Type                                 | Required | Default | Description                                                                                                                         |
| -------------- | ------------------------------------ | -------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `gameId`       | string                               | yes      | -       | Unique id for the campaign, used as its storage key                                                                                 |
| `gameTitle`    | string                               | yes      | -       | Display name                                                                                                                        |
| `unlockMethod` | `linear_tier` \| `accumulated_stars` | yes      | -       | How tiers unlock, see [How progression works](./progression.md)                                                                     |
| `description`  | `{ EN?: string, DE?: string }`       | no       | -       | Shown on the tour page, per language                                                                                                |
| `wikipediaUrl` | string                               | yes      | -       | Linked from the tour page                                                                                                           |
| `releaseYear`  | number                               | yes      | -       |                                                                                                                                     |
| `developer`    | string                               | yes      | -       |                                                                                                                                     |
| `publisher`    | string                               | yes      | -       |                                                                                                                                     |
| `platforms`    | string[]                             | yes      | -       | e.g. `["PS2", "Xbox", "Wii"]`                                                                                                       |
| `tiers`        | CampaignTier[]                       | yes      | -       | See table below                                                                                                                     |
| `coverImage`   | `{ mimeType, base64 }`               | no       | -       | Only used on upload, to seed a cover image - gets stripped before the campaign itself is saved                                      |
| `cardImage`    | `{ mimeType, base64 }`               | no       | -       | Tour card background (2:1, e.g. 960×480), used like `coverImage`                                                                    |
| `iconSvg`      | string                               | no       | -       | Tour icon as raw SVG markup (max. 100 KB), kept in the campaign; wins over the `icons` source icon and becomes the YARG career icon |

## CampaignTier attributes

| Attribute                | Type                   | Required | Default                                | Description                                                                                                                              |
| ------------------------ | ---------------------- | -------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `tierId`                 | number                 | yes      | -                                      |                                                                                                                                          |
| `tierName`               | string                 | yes      | -                                      |                                                                                                                                          |
| `starsRequiredToUnlock`  | number                 | yes      | -                                      | Only relevant for `accumulated_stars` campaigns                                                                                          |
| `songs`                  | CampaignSong[]         | yes      | -                                      | Regular songs of the tier, each `{ id, title, artist }`                                                                                  |
| `encoreSong`             | CampaignSong           | no       | -                                      |                                                                                                                                          |
| `bossBattle`             | CampaignSong           | no       | -                                      |                                                                                                                                          |
| `bonusSongs`             | CampaignSong[]         | no       | -                                      | Optional extras, shown once the tier is unlocked - their stars count toward later unlocks, never toward this tier's totals or completion |
| `encoreRevealCount`      | number                 | no       | ~75% of `songs.length`, rounded, min 1 | How many regular songs must be passed before the Encore is revealed                                                                      |
| `regularSongRequirement` | ClearRequirement       | no       | `{ minStars: 1 }`                      | Bar each regular song must clear to count as passed                                                                                      |
| `encoreRequirement`      | ClearRequirement       | no       | `{ minStars: 1 }`                      | Bar the Encore must clear to count as passed                                                                                             |
| `bossBattleRequirement`  | ClearRequirement       | no       | `{ minStars: 3 }`                      | Bar the Boss Battle must clear to count as defeated                                                                                      |
| `backgroundImage`        | `{ mimeType, base64 }` | no       | -                                      | Only used on upload, to seed this tier's own background image - gets stripped before the campaign itself is saved                        |

A `ClearRequirement` is just `{ minStars?: number, minPercentage?: number }` - leave a field out if you don't want to enforce it.

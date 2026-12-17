# Installation

What the app does once it's running: [Overview](./index.md).

## Running the app

If you want to use the live refresh of scores.db, the web app needs to run in a secure context.
This is either localhost or https.
There are two ways to run it:

- **Frontend only**: the static app on GitHub Pages (built by the GitHub Actions workflow). Everything stays in your browser (IndexedDB), no login, no server-side sync.
- **With backend**: the container image (built with jib) serves the frontend and adds login, user management and per-user scores. Data lives in an H2 database in `/data`.

I provided example configurations for both docker and kubernetes in `deploy/`:

- `deploy/docker/`: copy `.env.example` to `.env`, then `docker compose up -d`. Easy test run on localhost; add your flavor of reverse proxy if you want to deploy it with TLS on a server.
- `deploy/k8s/`: my cluster config for reference (Gateway API + cert-manager). Copy `Secret.example.yaml` to `Secret.yaml`, fill it in, then `kubectl apply -k deploy/k8s`.

The app listens on port `8080`, which also serves these docs under `/docs/`. Port `8081` serves the actuator (`/actuator/health`, `/actuator/info`) for monitoring and k8s probes - never expose it to the internet.

### Environment Variables

| Environment variable         | Description                                                                                                                                    | Example                     |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `YARG_AUTH_JWT_SECRET`       | Key for signing login tokens, at least 32 characters. Unset: random per start, logins end on restart                                           | `k3P9…` (32+ random chars)  |
| `YARG_BASE_URL`              | Public URL of the app, shown in `/actuator/info`                                                                                               | `https://yarg.srv.internal` |
| `YARG_BAND_ALLOW_PULL_RESET` | Testing aid: shows "Reset all pulls" on the Band page (removes all cards, refunds spent stars). Default `false` - keep it off in production    | `true`                      |
| `YARG_DATA_DIR`              | Folder of the H2 database, synced images (`images/<userId>/`) and shared album covers (`album-covers/`); image default `/data`, local `./data` | `/data`                     |

On first start the backend creates an `admin` account and logs its password once.

## Usage

Point the app to your `scores.db` file on the import page. On Windows it lives at
`%USERPROFILE%\AppData\LocalLow\YARC\YARG\release\scores\scores.db`. Once remembered, a live update switch appears
in the header on every page - switch **Sync** from Manual to Live and the app polls scores.db in the background, so
every page picks up new scores automatically. The poll interval is configurable on the Mixing Desk
(10s/30s/60s/2min/5min, default 30s). Next to the switch you see when scores were last updated, a spinner while it's
refreshing, or "Access denied" when the browser refused to read the file (click the refresh button to grant it again).

This unfortunately requires the file API that is only available in Chromium-based browsers. If you're using Firefox,
you need to manually refresh scores when you want to update your progress.

Using the live refresh on a second screen while playing YARG gives you a nice progression feeling unlocking the tiers!

When available songs from your library are imported as well, unlocking the next tiers can be calculated correctly, if songs are missing and you would not be able to reach the required stars or pass all songs. See [Your song library](./tours.md#your-song-library).

## Storage

This web app is created as a super light-weight frontend only application to keep it simple.
Everything is persisted in the local browser IndexedDB first. Without an account, that's the only copy.
If you use the app across different browsers, or use private tabs and cleanup plugins, your state will be lost - unless you log in and let [account sync](#account-sync) restore it.
To tackle this, I made it as easy as possible, to export and import your configuration and custom campaigns, but I would suggest to add an exception for this web app, if you do this. In Chrome/Edge, that's under `chrome://settings/content/siteData`.
The frontend-only approach allows for a full offline PWA, so that's an advantage, I guess! ;)

### Account sync

When logged in, the app syncs custom tours, their cover, card and tier images, hidden tours, linked and ignored missing songs and most settings with your account. Device-only settings (custom video background, dim level, background type, language, expanded campaign header) stay local.
Sync runs on login/app start, when the tab becomes visible again and ~2 s after a local change; the Account card on the Mixing Desk shows its state and has a "Sync now" button. Conflicts resolve per item - the latest change wins, deletes are kept as tombstones.
Images are downscaled on save (max 1920px, WebP) and stored by the backend under `YARG_DATA_DIR/images/<userId>/` (max 5 MB each).
Logging in with a different account on a device that already synced asks whether to replace the local data or merge it into the new account.

Endpoints (all require login):

- `GET /api/sync/manifest` - versions of everything stored for the user
- `GET/PUT/DELETE /api/campaigns/{gameId}` - custom tours
- `GET/PUT/DELETE /api/campaigns/{gameId}/images/{slot}` - cover (`cover`), tour card (`card`) and tier images (`tier-<n>`)
- `PATCH /api/settings` - synced settings, merged per field
- `PUT /api/lists/{kind}` - `hiddenCampaigns`, `autoHiddenCampaigns` (tours hidden automatically because none of their songs is in the library), `announcedAchievements` (achievement levels already shown as a notification, so each one pops up only once across devices)
- `PUT/DELETE /api/library-songs/{songId}` - missing songs linked to a library entry or ignored, merged per song
- `GET/PUT /api/album-covers/{key}` - [shared album covers](#shared-album-covers)

### Shared album covers

Album covers are shared between all accounts, so a phone without song folders can show them too. While logged in with granted playback access, the app silently uploads every tour song's `album.png` the server doesn't have yet - one at a time in the background, as a 384px WebP thumbnail (max 100 KB). Covers that can't be shrunk enough or that the server rejects are remembered locally and not retried until the file changes.
The cover key is the SHA-256 of the normalized "title|artist", the first upload wins and covers are never replaced or deleted. They're stored under `YARG_DATA_DIR/album-covers/<first two key chars>/<key>.webp`; the sync manifest lists the available keys.
A device prefers its own local cover, then the server's, then the generated pattern.

### Configuration

The Mixing Desk has a "Configuration" export/import covering everything that's a preference rather than content: settings (background, language, live update, hidden campaigns, count-missing-as-passed, etc.), linked and ignored missing songs, cover images, tour card images, and tier background images.
It's tolerant of a partial file too - if someone shares just their cover images with you (or you only want to back those up), importing that file leaves everything else untouched.
Custom campaigns stay a separate export/import of their own, since they're content you might want to share independently, not personal preferences.

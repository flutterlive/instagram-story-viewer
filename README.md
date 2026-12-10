# Instagram Story Viewer

View public Instagram profiles, watch active stories and highlights, and download public posts, reels, stories and videos — no login, no sign-up.

## What it does
- **Profile Viewer** — enter a public username to see the photo, bio, follower/following/post counts and recent posts.
- **Story Viewer** — watch active stories (last 24 hours) in a full-screen viewer with Prev / Next and Download.
- **Highlights** — under the profile header, a Highlights tray (cover + title + item count); tap a highlight to watch its photos/videos in the same viewer with Download. Highlight links (`instagram.com/stories/highlights/<id>/`) are also recognised.
- **Download by Link** — paste any public post, reel or story link to preview and download the photo or video.

## Limits (honest)
- Only **public** content works. Private accounts, private stories/highlights and expired stories cannot be viewed.
- Instagram rate-limits and blocks some requests (HTTP 429 / 403 / 401) from some networks — if that happens the page shows an honest "could not be loaded" state instead of fake content.
- No fake or sample highlights are ever shown.

## Run locally
Open `index.html` in a browser. No build step, no server needed.

## Deploy on Vercel
Import this repository in Vercel (framework: Other / static, no build command). The site is a single static `index.html`.

## Disclaimer
Not affiliated with Instagram™. All content belongs to its respective owners. Only publicly available content is accessible.

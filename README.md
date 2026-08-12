# Ghat Radio — nostalgia mixtape, single page

Built to your spec: Next.js App Router + TypeScript, Tailwind v4 via `@theme`
tokens (no `tailwind.config`), no CSS-in-JS, no component library, no state
manager (just `useState`).

## Run it

```bash
npm install
npm run dev
```

## What's real vs. filled in

- **Background image** — you said you'd provide `scene-wide.jpg` and a
  *separately composed* `scene-tall.jpg`. I only had the one landscape shot
  (the Prayagraj ghat-at-dusk image), so both files in `public/bg/` are that
  same image for now — swap in your real portrait composition whenever it's
  ready, same filenames, nothing else needs to change.
- **Playback source** — your playlist file only had YouTube links, not audio
  files, so the player is wired to the YouTube IFrame API: a 0×0 hidden
  player does the actual playback, and everything you see (vinyl, seek bar,
  transport) is a custom UI driving it. Cover art comes from each video's
  YouTube thumbnail. If you'd rather self-host actual audio files later, the
  swap is contained to `components/Player.tsx`.
- **Palette / type** — the brief didn't pin these down, so I pulled a
  dusk-gold / marigold palette straight from your reference image (the diyas
  and marigolds on the ghat steps), paired a serif display face
  (Cormorant Garamond) for the title/track name with Manrope for UI text —
  it reads as devotional-nostalgic rather than generic music-app chrome.
- **Listener count** — there's no backend, so it's a gently drifting fake
  number for ambiance. Swap `components/ListenerCount.tsx` for a real
  presence count whenever you have one (websocket / edge KV / etc).
- **Social links** — placeholder URLs in `components/SocialLinks.tsx`, swap
  in your real handles.

## Structure

```
app/
  layout.tsx      — fonts, metadata, viewport (viewportFit: cover)
  page.tsx         — the four-piece layout from the brief
  globals.css      — @theme tokens, hero-bg, grain overlay, glass recipe
components/
  Player.tsx       — the centrepiece: desktop pill / mobile card, YouTube-backed
  Clock.tsx
  ListenerCount.tsx
  SocialLinks.tsx
data/
  playlist.ts      — parsed from Claude Media Player.txt
public/bg/
  scene-wide.jpg
  scene-tall.jpg
```

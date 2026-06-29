# A small story about us 🤍

A cinematic, mobile-first single-page website built for one purpose: to ask
someone a very important question.

It opens like a Netflix romance, scrolls like a luxury digital scrapbook, and
ends with a heartfelt proposal — confetti, swelling music and all.

## How to view it

It's a static site — no build step, no dependencies.

- **Easiest:** open `index.html` in any modern browser.
- **Recommended (so audio + fonts behave):** serve it locally:

  ```bash
  python3 -m http.server 8000
  # then visit http://localhost:8000
  ```

Best experienced on a phone, with sound on.

## The journey

1. **Opening** — "A small story about us…" loads, then invites you in.
2. **Hero** — "I wasn't looking for you." → "But somehow, I found my favorite person."
3. **How It Started** — an animated timeline of the early moments.
4. **Things About You** — interactive flip cards, one reason per card.
5. **Our Favorite Memories** — scattered polaroids that open into memory cards.
6. **What You Mean To Me** — lines that reveal one by one as you scroll.
7. **The Future** — a starlit list of everything still to come.
8. **Countdown** — a live counter since the very first hello.
9. **Songs That Remind Me Of You** — the soundtrack.
10. **A voice note**, **our little map**, and a **digital scrapbook**.
11. **The Big Question** — paced for maximum impact, with two ways to say yes.
12. **The finale** — confetti, music swell, and the next chapter.

## Hidden things ✨

Romance loves a secret. There are several scattered around:

- Tap the **glowing spark** on the loading screen.
- Tap underlined words and certain headings to reveal **love notes**.
- Tap any big **heading or hero line five times** quickly.
- Open the browser **console**.
- Pause for a while and a gentle hint appears.

## Make it yours

Everything personal lives in one place: the `CONFIG` object at the top of
`js/main.js`. Edit it to change:

- `startDate` — drives the live countdown.
- `reasons` — the flip cards.
- `memories` — the polaroids and their captions.
- `playlist`, `map`, `scrapbook`, `secretNotes`.

Dates and copy in the timeline live in `index.html` (search for "timeline").

### Adding real photos

The timeline, polaroids and memory cards use styled placeholders. To drop in
real images, replace the placeholder `div`s (e.g. `.tl-photo`, `.polaroid-img`)
with an `<img>` and point it at your photo. The layout is built to hold them.

### Music

The ambient soundtrack and the celebratory swell are generated live with the
Web Audio API — no audio files needed, and it works offline. Toggle it any time
with the **music** button in the top-right.

## Tech

Plain HTML, CSS and JavaScript. No frameworks, no tracking, fully offline-capable.
Respects `prefers-reduced-motion`.

Made with love.

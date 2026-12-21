# Cafe El Balad — 5-minute submission video: script + recording plan

Rule this plan follows: **every gameplay second in the video is recorded live from
https://cafe-el-balad.alsharqwi4.workers.dev** — no static screenshots, no mockups,
no composited "fake" UI. Screen recording is captured at 1920×1080 (game framed in
its 560 px column), then cut with ffmpeg.

## Shot list (target 5:00)

| # | Time | Picture (what is actually on screen) | Voice-over / on-screen text |
|---|------|--------------------------------------|------------------------------|
| 1 | 0:00–0:20 | Live start screen, mouse hovers the rules, then presses «ابدأ الوردية» | "Cairo, 11 pm. One kiosk, one shift, eight customers. This is Cafe El Balad." |
| 2 | 0:20–0:45 | First customer walks in; voice plays; the Arabic bubble pops at 2.5 s with the English subtitle | "Every customer orders out loud in Egyptian Arabic. The bubble lands 2.5 seconds later, with an English subtitle so anyone can play." |
| 3 | 0:45–1:30 | Real play: player builds the drink, sugar and extras; cup fills and steams; serve; customer thanks; coin float + streak counter ticks | "Build the order on the counter: drink, sugar, extras. Serve before the patience bar runs out. Speed pays a tip, streaks pay more." |
| 4 | 1:30–2:05 | Deliberate wrong serve (miss the sugar), customer complains, patience drops; then the correct retry | "A wrong order is not a fail state, it costs you time. The customer complains and waits, and you try again." |
| 5 | 2:05–2:35 | One customer times out and leaves; streak resets to zero | "Run out of patience and they walk. No money, no streak." |
| 6 | 2:35–3:10 | Continue the shift to the eighth customer, then the results screen appears: money, 8/8, best streak, stars | "Eight customers, one shift, then the till opens." |
| 7 | 3:10–3:35 | The big «وردية تانية» button is pressed on camera, second shift starts with a different customer order | "One button. One more shift, reshuffled, instantly." |
| 8 | 3:35–4:05 | EN toggle pressed; the interface flips to English while the customers keep both lines | "The interface switches to English without touching the game." |
| 9 | 4:05–4:35 | Cut to the repo page scrolling the file tree and README; then back to the live URL bar to prove the domain | "Vanilla JS, MIT, free hosting on Cloudflare Workers, all voices and fonts bundled." |
| 10 | 4:35–5:00 | End card: title, live URL, repo URL, entrant name | "Cafe El Balad — playable in any browser, free to run." |

## Recording harness (repeatable)

- Playwright (`playwright-core`) + the workspace Chrome, `recordVideo` at 1920×1080,
  viewport 1280×860, deviceScaleFactor 1, muted audio (game audio is added separately
  from the same MP3 assets so the mix is clean).
- The run drives the real page with real clicks: `#startBtn`, the chip rows, `#serveBtn`,
  `#againBtn`, `#langBtn`. Order data is read from `window.__cafe.state.current.order`
  only to decide which chips to click — the clicks themselves are the same a player makes.
- One continuous take per segment, then ffmpeg concat + titles. Any segment that shows a
  wrong frame is re-recorded, never patched with a still.

## Audio plan

- Game audio (customer voice, serve sounds) captured from the same clips used in game.
- Voice-over: recorded separately, English, calm and dry.
- Music: none (or a single low kiosk ambience bed at -28 dB) so the Egyptian voices stay the focus.

## What is already done vs pending

- [x] Game playable from the live URL (verified end-to-end, 8/8 orders, no console errors)
- [x] PDF notes (docs/cafe-el-balad-notes.pdf)
- [x] Script + shot list (this file)
- [ ] Raw screen recording of the live game
- [ ] Voice-over recording
- [ ] Final cut + upload

# قهوة البلد — Cafe El Balad

لعبة متصفح صغيرة بالمصري: كشك قهوة على الناصية، وردية واحدة، ٨ زباين بيطلبوا بصوتهم، واللاعب بيركّب الطلب ويسلّمه قبل ما الزبون يزهق.

A small Egyptian-dialect browser game: one coffee-kiosk shift, eight customers who order out loud, and you build and serve each order before they run out of patience.

**Play:** https://cafe-el-balad.alsharqwi4.workers.dev

## اللعب
1. الزبون بيقول طلبه بصوته. فقاعة النص العربي بتظهر بعد ٢.٥ ثانية، وتحتها الترجمة الإنجليزي.
2. اختار المشروب (قهوة تركي / قهوة سادة / نسكافيه / شاي / شاي فتلة / ينسون / سحلب / قرفة / قهوة فرنساوي)، والسكر (مظبوط / زيادة سكر / من غير سكر)، وأي حاجة معاه (مياه / لبن / نعناع).
3. دوس «سلّم الطلب». كل ما تسرّع، البقشيش يزيد. الغلط بيقلل صبر الزبون.
4. من الوردية التالتة نص الطلبات صنفين، وزبون بيغيّر رأيه في النص.

في آخر الوردية: الفلوس، عدد الطلبات الصح، أطول متتالية، وتقييم بالنجوم، وزرار «وردية تانية».

## Tech
- Vanilla HTML/CSS/JS, no framework, no build step, no external CDN.
- Static assets on Cloudflare Workers (free tier), `wrangler.jsonc` in the repo.
- Arabic UI font: Cairo (SIL Open Font License), bundled locally.
- Customer voices: 22 pre-rendered Egyptian-Arabic clips in `public/audio/` — 8 regulars × 2 order lines (one distinct voice per regular) plus 6 reaction lines (thanks / wrong order / leaving, male and female). Generated offline with Gemini TTS (Google AI Studio). No API key and no paid service at runtime. The clip names live with the orders in `public/orders.json`, and a higher-quality set (for example ElevenLabs) can be dropped in one-for-one.
- The first build used free Microsoft Edge neural voices (`c1`–`c8`). Those clips are kept, unreferenced, in `public/audio/legacy/`.
- Sound effects are generated at runtime with the Web Audio API, so there are no extra assets.
- Installable PWA: `manifest.json` + `sw.js` (offline shell).

## How it was built (tools and models)
- AI coding agents — wrote the game code (loop, order model, patience and scoring, tutorial and results screen), the Egyptian-Arabic script and the UI copy, iterating against a real browser.
- Gemini TTS (Google AI Studio) — generated the 22 Egyptian-Arabic voice clips offline, one distinct voice per regular; shipped as MP3s, no key and no cost at runtime.
- Playwright — automated playthroughs (correct serve, wrong serve, timeout, next shift) before each deploy.
- Cloudflare Workers + Wrangler — hosting and deploy of the static build.
- Web Audio API — all sound effects, synthesised in the browser.
- Cairo (SIL OFL) — Arabic UI font, bundled locally.

## Run locally
```bash
cd public && python3 -m http.server 8000
# open http://127.0.0.1:8000
```

## Deploy
```bash
npm i wrangler
npx wrangler deploy --config wrangler.jsonc
```

## Controls
- Tap/click the chips, then «سلّم الطلب».
- Keyboard: `1`–`5` pick a drink, `Enter`/`Space` serve.
- EN button switches the UI language; the customers' Arabic lines keep their English subtitle either way.

## License
MIT

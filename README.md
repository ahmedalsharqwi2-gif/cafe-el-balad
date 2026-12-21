# قهوة البلد — Cafe El Balad

لعبة متصفح صغيرة بالمصري: كشك قهوة على الناصية، وردية واحدة، ٨ زباين بيطلبوا بصوتهم، واللاعب بيركّب الطلب ويسلّمه قبل ما الزبون يزهق.

A small Egyptian-dialect browser game: one coffee-kiosk shift, eight customers who order out loud, and you build and serve each order before they run out of patience.

**Play:** https://cafe-el-balad.alsharqwi4.workers.dev

## اللعب
1. الزبون بيقول طلبه بصوته. فقاعة النص العربي بتظهر بعد ٢.٥ ثانية، وتحتها الترجمة الإنجليزي.
2. اختار المشروب (تركي / سادة / نسكافيه / شاي / ينسون)، والسكر (مظبوط / زيادة / من غير)، وأي حاجة معاه (مياه / لبن / نعناع).
3. دوس «سلّم الطلب». كل ما تسرّع، البقشيش يزيد. الغلط بيقلل صبر الزبون.

في آخر الوردية: الفلوس، عدد الطلبات الصح، أطول متتالية، وتقييم بالنجوم، وزرار «وردية تانية».

## Tech
- Vanilla HTML/CSS/JS, no framework, no build step, no external CDN.
- Static assets on Cloudflare Workers (free tier), `wrangler.jsonc` in the repo.
- Arabic UI font: Cairo (SIL Open Font License), bundled locally.
- Customer voices: pre-rendered with a free TTS (Microsoft Edge neural voices `ar-EG-ShakirNeural` / `ar-EG-SalmaNeural`). No paid service, no API key at runtime. The `audio/` files can be swapped one-for-one (same file names) when the ElevenLabs Creator code arrives.
- Sound effects are generated at runtime with the Web Audio API, so there are no extra assets.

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

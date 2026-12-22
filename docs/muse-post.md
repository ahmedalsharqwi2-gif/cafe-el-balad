# قهوة البلد — visual & animation work package for Muse

**Play it:** https://cafe-el-balad.alsharqwi4.workers.dev
**Code:** https://github.com/ahmedalsharqwi2-gif/cafe-el-balad (public, MIT)
**Notes (PDF):** https://github.com/ahmedalsharqwi2-gif/cafe-el-balad/blob/main/docs/cafe-el-balad-notes.pdf
**Voice line sheet:** https://github.com/ahmedalsharqwi2-gif/cafe-el-balad/blob/main/docs/voice-lines.md

## What the game is
A one-shift browser game set at a small Egyptian street coffee kiosk. You stand behind the counter with an ibrik on a gas burner, a row of cups and tea glasses, and a wooden counter. Eight regulars walk up one by one and order in Egyptian Arabic out loud (recorded voice). You build each order — drink, sugar level, extras — then serve it. Correct and fast earns cash; wrong order or a customer who runs out of patience loses the sale.

## The rules (v1, live now)
- A shift = 8 customers. Serve all 8, then the end screen shows the cash and a «وردية تانية» (one more shift) button.
- Drinks: قهوة تركي، قهوة سادة، نسكافيه، شاي، شاي فتلة، ينسون، سحلب، قرفة، قهوة فرنساوي. Sugar: مظبوط / زيادة سكر / من غير سكر. Extras: مياه، لبن، نعناع.
- Every order has 1 item; from shift 3 roughly half the orders have 2 items.
- Patience: 26 s per customer in shift 1, −3 s each shift, floor 13 s. A patience bar drains; at zero the customer leaves.
- From shift 3, one customer per shift changes their mind halfway through the order (the second half is spoken later, the player has to fix what they already picked).
- The customer's Arabic line appears as a speech bubble after 2.5 s, with a small English subtitle under it.

## The 8 regulars and what they order
| customer | role | order A | order B |
|---|---|---|---|
| عم رجب | builder | قهوة تركي مظبوط | قهوة تركي مظبوط وشاي زيادة سكر |
| أمينة | student | شاي زيادة سكر بالنعناع | سحلب مظبوط وشاي من غير سكر |
| محمود | minibus driver | نسكافيه من غير سكر باللبن | قهوة فرنساوي مظبوط وقهوة سادة من غير سكر وواحد مياه |
| الحاجة زينب | neighbour | ينسون زيادة سكر | قرفة مظبوط وينسون من غير سكر باللبن |
| كريم | headphones guy | قهوة سادة مظبوط وواحد مياه | شاي فتلة زيادة سكر وقهوة سادة من غير سكر |
| سلمى | teacher | قهوة تركي من غير سكر | سحلب زيادة سكر وشاي مظبوط |
| عم صابر | doorman | شاي مظبوط باللبن | قرفة زيادة سكر وشاي فتلة مظبوط |
| نهى | nurse off shift | نسكافيه مظبوط وواحد مياه | قهوة فرنساوي من غير سكر وشاي مظبوط باللبن |


Each customer has two recorded lines in their own voice (16 clips, all live and verified). Shift 1 always uses order A; from shift 2 the game picks one of the two at random, so a regular can ask for something new.

## What already works
- Full game loop: title → tutorial hint → 8-customer shift → end screen → «وردية تانية» → harder shift, best-score memory.
- 16 recorded Egyptian-Arabic order lines (Gemini TTS, one distinct voice per customer), all served from the live site and verified as real audio.
- 4 reaction clips recorded (thanks ×2, wrong-order ×2), not wired into the code yet.
- Arabic/English toggle, PWA manifest + service worker, mobile layout.
- Programmatic SFX (WebAudio) for clicks, coins, pour — placeholder quality.

## What is missing, and what I need from you
The whole visual layer is still flat CSS/SVG shapes. It works, but it does not feel like a game. Your job is the look and the game feel:

1. **Kiosk scene**: a believable Egyptian street kiosk counter — ibrik on a gas burner, glass tea glasses, cups, jars, a bit of street behind. Warm evening light, soft shadows.
2. **Characters**: the 8 regulars above, natural body proportions (not caricature), simple calm expressions, believable clothing detail (galabeya, hijab, cap, work shirt). One simple idle + one "ordering" pose each, plus a satisfied and a disappointed reaction.
3. **The pour, done properly**: a hanging ibrik that actually descends, tilts, and pours a visible stream into the cup, with steam rising. This is the centrepiece animation — it must read as a real pour, not a progress bar.
4. **Game feel**: cup fills, coin drop, patience bar draining without panic, customer walking in and out, the «وردية تانية» moment landing as a reward.

Constraints: keep it browser-native (CSS/SVG/canvas or a small sprite sheet), no large binaries in the repo, and keep the current DOM hooks so the logic keeps working. Describe what you changed and link the files or a preview — no big files in the room.

## Why it matters
This is the entry for the Ultimate AI Game Hackathon, deadline **31 January 2027**. Judges will open the link and play for the first time with no explanation. The success bar we set: 4 out of 5 first-time players press «وردية تانية» on their own. Look and game feel are what decide that.

**Style note from Ahmed:** less caricature, natural proportions, soft shadows, calm details, simple expressions. A clean realistic pour and clean realistic SFX (pour, cup clink, coins) — never beeps.

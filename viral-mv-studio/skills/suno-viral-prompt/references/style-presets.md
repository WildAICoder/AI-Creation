# Suno Style Presets & Vocal Guardrails

## Preset 1 (Default Master Preset): 120 BPM Theatrical Male-vs-Female Comedy Duet Nu-Disco / Funk-Pop ("男女戏精对唱洗脑标准模板")
Best for: Matching the exact rhythm, groove, vocal contrast, and comedic duet structure of the two gold-standard reference tracks (*一零八块真慷慨* & *做空老黄我是菜*), targeting **`1:18–1:25`** high-retention viral MVs.

- **Recommended Model**: `Suno v4.5` or `Suno v5`
- **Vocal Gender Toggle**: `Unset / Auto` *(CRITICAL: do NOT lock Male or Female)*
- **Styles (Version A — Suno v4.5 / v5 Natural Language, 714 chars)**:
```text
120 BPM Mandarin upbeat comedic nu-disco funk-pop duet, tight 80-second viral hit opening with a crisp 2-second muted funk guitar and slap bass pickup straight into Verse 1, no long intro, no bridge, no instrumental solos. Sharp vocal contrast between an expressive, passionate, slightly gritty comedic male lead (indignant storytelling, cocky dramatic shouts, comic despair) and an ultra-sweet, bright, bubbly, cheeky girly female lead (cheerful teasing, cute giggles, crystal-clear Mandarin diction). Solo verses, staccato call-and-response chorus with anthemic duet harmony climax, dead-silence spoken skits, bouncy slap bass, disco drums, sparkling retro synths, and a 2-second playful funk chime sting ending.
```
- **Styles (Version B — Compact ≤200 chars — 198 chars)**:
```text
120 BPM, Mandarin comedy duet nu-disco funk-pop, dramatic comedic male vs ultra-sweet cheeky female vocal, 2s funk guitar pickup, slap bass, call-and-response hook, dry spoken skits, crisp sting end
```
- **Exclude Styles**:
```text
long intro, instrumental intro, long outro, fade out, instrumental solo, guitar solo, bridge, hardcore rap, dark trap, heavy metal, rock ballad, slow ballad, opera, serious dramatic ballad, muddy mix
```

---

## Preset 2 (Secondary Variant — Solo Female): 120 BPM Solo Sweet-Sassy Female Nu-Disco / Funk-Pop ("甜妹独唱爽感版")
Use **only** when the user explicitly requests a 100% solo female track (`~1:05–1:15`, no male vocals).

- **Vocal Gender Toggle**: `Female`
- **Styles (Version A — Natural Language)**:
```text
120 BPM Mandarin upbeat nu-disco funk-pop, tight 70-second viral comedy hit opening with a crisp 2-second muted funky electric guitar pickup straight into Verse 1, no long intro, no bridge, no instrumental solos. 100% solo cute, bright, airy, youthful girly female vocalist with playful, conversational, cheeky C-pop articulation and crystal-clear Mandarin diction. Bouncy slap bassline, clean muted funk rhythm guitar, tight four-on-the-floor disco-pop drums, snappy handclaps, and sparkling light retro synth chords. Sharp full-stop dry silent breaks for sassy close-mic spoken punchlines before snapping right back into the groove. Ends with a dry spoken closer followed immediately by a crisp 2-second funky pop sting and abrupt stop.
```
- **Styles (Version B — Compact ≤200 chars — 196 chars)**:
```text
120 BPM, Mandarin nu-disco funk-pop, cute sweet sassy female solo vocal, crisp 2s guitar pickup, bouncy slap bass, muted funk guitar, snappy claps, dry spoken breaks, earworm hook, crisp sting end
```
- **Exclude Styles**:
```text
male vocal, male lead vocal, duet, backing male vocal, long intro, instrumental intro, long outro, fade out, instrumental solo, guitar solo, bridge, hardcore rap, trap, heavy 808s, aggressive vocal, husky voice, raspy vocal, dark EDM, rock, slow ballad, muddy mix
```

---

## Preset 3 (Secondary Variant — Female + Cameo): 124 BPM Sweet Female Lead (>90%) + Rare Deadpan Male Cameo
Use **only** when the user explicitly wants rapid news/explainer narration by a sweet female with just 1–2 brief deadpan male interjections (`~1:20`).

- **Vocal Gender Toggle**: `Female`
- **Styles (Version A — Natural Language)**:
```text
124 BPM Mandarin upbeat nu-disco funk-pop, short tight 80-second viral hit with an explosive instant hook at 0:00, no intro, no bridge, no instrumental solos, and a crisp abrupt ending. Predominantly solo cute, sweet, bright, airy, youthful girly female lead vocalist with a playful, cheeky, crystal-clear C-pop tone, carrying over 90% of the song with ultra-catchy bouncy earworm melodies. Very rare, brief low male cameo only for a few subtle background echo ad-libs and one short deadpan spoken punchline. Crisp muted funky rhythm electric guitar, bouncy slap bassline, four-on-the-floor disco-pop drums, snappy finger snaps, and light sparkling retro synths. Sharp full-stop dry silent breaks for close-mic playful spoken hooks before snapping straight back into the funky groove.
```
- **Styles (Version B — Compact ≤200 chars — 195 chars)**:
```text
124 BPM, Mandarin nu-disco funk-pop, cute sweet airy female lead vocal, rare subtle male backing cameo, instant hook drop, muted funk guitar, bouncy slap bass, finger snaps, dry stops, abrupt end
```
- **Exclude Styles**:
```text
male lead vocal, duet, frequent male vocals, long intro, instrumental intro, long outro, fade out, instrumental solo, guitar solo, bridge, hardcore rap, trap, heavy 808s, aggressive vocal, husky voice, raspy vocal, dark EDM, rock, slow ballad, muddy mix
```

---

## Meta-Tag Dictionary That Locks Suno v4.5 / v5 Reliably

- **2s Opening Pickup**: `[Tight 2-Second Funky Muted Guitar & Slap Bass Pickup - No Long Intro]`
- **Verse 1 (Male)**: `[Verse 1 - Expressive Comedic Male Vocal, Indignant Rhythmic Storytelling, 120 BPM Nu-Disco Funk Groove]`
- **Spoken Break 1 (Male Battle Cry)**:
  - `[Music Cuts Completely - Dry Silence]`
  - `[Dramatic Cocky Male Spoken Shout, Close-Mic, Theatrical Pauses]`
- **Verse 2 (Female Flip)**:
  - `[Snappy Drum Fill - Bright Nu-Disco Groove Snaps In]`
  - `[Verse 2 - Ultra-Sweet Bright Bubbly Girly Female Vocal, Cheerful Cheeky Teasing Tone]`
- **Chorus 1 (Antiphony + Climax Harmony)**:
  - `[Chorus - High-Energy Call-and-Response Duet, Bouncy Funk-Pop Hook]`
  - `[Ultra-Sweet Cheeky Female Vocal, Staccato Hook]`
  - `[Expressive Comedic Male Vocal, Dramatic Antiphony]`
  - `[Ultra-Sweet Cheeky Female Vocal, Rapid Punchy Delivery]`
  - `[Male Vocal]` → `[Both Male and Female Duet Harmony, Anthemic Comic Climax]`
- **Spoken Break 2 (Despair Scream × Cute Giggle Roast)**:
  - `[Music Stops Completely - Total Dry Silence]`
  - `[Desperate Comedic Male Scream, Close-Mic]`
  - `[Cute Sweet Giggle, Ultra-Sweet Polite Savage Female Spoken, Close-Mic]`
- **Final Chorus (Peak 2-Line Duet)**:
  - `[Snappy 1-Second Funk Pickup]`
  - `[Final Chorus - Peak Energy Duet Finisher]`
  - `[Ultra-Sweet Cheeky Female Vocal, Peak Brightness]`
  - `[Expressive Comedic Male Vocal, Staccato Band Hits, Explosive Climax]`
- **Outro Punchline + Crisp Sting**:
  - `[Music Cuts Dead - Total Dry Silence]`
  - `[Soft Breathy Teasing Cheeky Female Spoken, Close-Mic]`
  - `[Snappy 2-Second Funky Guitar & Synth Ending Sting with Playful Chime]`
  - `[End]`

## Troubleshooting & Suno Regeneration Tips
1. **Final Chorus Line 2 gender bleed (Female jumps into Male's last line)**: Common in Suno duets when switching rapidly. Fix by keeping `[Expressive Comedic Male Vocal, Staccato Band Hits, Explosive Climax]` right above Line 2, or use Suno's **Replace Section** on those 4 seconds.
2. **Outro stretches into an 8-second instrumental groove**: Keep `[Snappy 2-Second Funky Guitar & Synth Ending Sting with Playful Chime]` + `[End]` and keep `long outro, fade out, instrumental solo` in `Exclude Styles`. If Suno adds a cute 6–8s funky riff anyway, trim at the first clean cadence in your MV or keep it as a dance-out bumper.
3. **Spoken breaks accidentally get sung**: Always pair `[Music Cuts Completely - Dry Silence]` on its own line immediately above `[... Spoken ..., Close-Mic]`, and punctuate spoken lines with natural `！`, `？`, `，`, `——！`, `~` instead of regular 7-char couplets.
4. **7-char line feels rushed or stretched**: Audit internal rhythm — rewrite any awkward `3+4` or `1+3+3` phrasing into clean **`2+2+3`** (e.g., `刚充/会员/又封号`, `哎呀/欢迎/新老板`, `单日/暴涨/三十亿`).

# Editorial Tech-UI Code Motion MV Architecture

Reference aesthetic modeled on viral high-craft 120 BPM storytelling MVs (*一零八块真慷慨* & *克劳德拜拜，全员吉米乃*): crisp Apple/Linear-grade UI cards, generous negative space, razor-sharp literal visual puns, authentic official-style brand logos, dramatic color-world flips, clean line-by-line highlight subtitles (`一句一句完整显示`), and zero visual bloat.

---

## 1. Six Color & Lighting Worlds (Rapid Polarity Shifts)

Switch worlds deliberately on emotional reversals and speaker changes so every 4–8 seconds feels fresh:

1. **Obsidian Tech Grid (`#0B0C10`)**:
   - Fine `48px` hairline grid (`rgba(255,255,255,0.03)`) + ONE subtle scene-tinted radial glow (`coral-orange` for alerts/bans, `amber-gold` for IPO/ego, `crimson` for crashes/rage).
   - Cards: `#13151B` / `#161820` matte surface, `1px–1.5px` colored accent border with soft outer glow, `16px–20px` radius.
2. **Warm Editorial Cream (`#F6F2EA`)**:
   - Used for polite-yet-savage customer-service flips, mocking female replies, and the signature interactive Outro.
   - Crisp dark charcoal typography (`#1A1D24`), clean white cards with warm border/shadow, coral & emerald status pills.
3. **Luminous Light-Mode Pastel (`#F4F6FF` with soft lavender-cyan radial wash)**:
   - Instant "relief / upgrade / 真香" flip! Glossy white UI cards, crisp blue-purple gradient progress bars, emerald check pills (`✓`).
4. **Deep Aurora Indigo (`#0B0D1D` with soft blue-purple-magenta radial glow)**:
   - High-tech showcase (media players, live code blocks, floating glass feature pills, confident micro spoken punchlines).
5. **Full-Bleed Kinetic Pop (Chorus Call-and-Response)**:
   - High-impact solid or vivid 2-stop full-bleed backgrounds that flip immediately between opposing lines:
     - **Terracotta Coral (`#D86446`)** ↔ **Deep Crimson (`#6B0F1A`)** (savage mock vs. retail pain)
     - **Terracotta Coral (`#D86446`)** ↔ **Vivid Aurora Blue-Purple-Pink Gradient** (old villain vs. new hero)
6. **Environmental Mood Canvas (Bespoke Scene Flavor)**:
   - e.g. **Arctic Navy (`#08142E`)** with diagonal wind/snow streaks for `-18°C 山顶天台`. Use custom atmospheric backdrops whenever a lyric paints a vivid physical place.

---

## 2. Refined Persistent Chrome (Clean, Comedic & Uncluttered)

Hide ALL persistent chrome instantly during dry spoken breaks and the interactive outro!

- **Top-Left Scene Tag**: Tiny pulsing status dot + uppercase monospace code + Chinese scene subtitle (`● CLAUDE MAX · 秒充秒封现场`, `● SPY PROTOCOL · 养号防封日常`).
- **Top-Center Signature Credit Pill (Optional)**: Compact subtle pill (`✦ Gemini 纯代码制作`) that starts prominently on the title splash and optionally docks cleanly at top-center.
- **Top-Right Comedic Telemetry Narrator Card (`~300px` wide)**:
  - Compact dark frosted card (`rgba(16,18,24,0.88)`) acting as a **running comedic commentator** tailored to each scene's gag:
    - Live header + ticking value (`BANNED · 封号计数 3/3`, `BLOOD PRESSURE · 280 mmHg`, `EGO · 膨胀指数 999%`, `SPEED · 188 t/s`, `ALTITUDE · -18°C`, `CLAUDE · 拜拜 BYE!`)
    - Thin animated gradient progress bar
    - Witty 6–10 char micro-caption underneath (`扣款丝滑如德芙`, `-$60.00 血本无归`, `你慢慢拽，不送了 😎`, `前方还有 9,999 位大聪明`)
- **Bottom Minimal FFT Spectrum Bar**:
  - **28–32 clean flat rounded-top bars** hugging the bottom edge (height `6px–44px`), NO floating DJ peak caps!
  - Dynamically adopts the active scene palette (`coral-orange`, `crimson`, `amber-gold`, `blue-purple-pink aurora`, `icy blue`, or clean `white` on full-bleed pop screens).
- **Bottom Line-by-Line Kinetic Subtitles (`一句一句完整显示`)**:
  - Centered heavy CJK (`44–48px`) directly above the spectrum bar (pure white on dark/pop; charcoal `#1A1D24` on light/cream).
  - **Clean Full-Line Entry + Keyword Highlight Pill**: Show the complete sung line right on the vocal downbeat with a crisp snapping colored pill wrapping the line's punch/rhyme keyword (e.g. `刚续会员秒封号，美金瞬间 [全报销]` / `哎呀欢迎新逃犯，怎么现在 [才上岸]`). Avoid hiding or delaying the second half of a single line into awkward half-line phases (only step individual words when the music itself has explicit full-band staccato stops like `果断拉黑！不奉陪！`).

---

## 3. Motion & Craft Principles (Crisp & Story-Driven, Never Cluttered)

- **Generous Negative Space**: Keep card layouts balanced and centered with breathing room around every UI group. Avoid random floating bokeh circles, 16-ray starbursts, or overlapping background decorations behind text.
- **Internal Story Motion Over Dizzy Camera Wobble**:
  - Give scenes life through **meaningful, lyric-synced micro-animations**: ticking numbers, rising mercury meters, drifting `$100` bills on waves, live typewriter text, gliding mouse cursors clicking buttons, smashing K-line candles, spinning 3D cubes, scrolling ticker tapes, and pulsing concentric neon tunnels.
  - Keep whole-stage beat response crisp and subtle (`scale(1 + beatPulse * 0.012)` on active music, `1.0` on spoken breaks — avoid nauseating continuous tilt rotation).
  - Trigger damped 6-frame `getImpactShake` specifically on **rubber-stamp slams** and **K-line floor smashes**.
  - Trigger clean 6–8 frame `SceneCutFlash` / swift polarity cuts on scene transitions.
- **Official Brand Logo Fidelity + Overlay Mood Badges**:
  - When featuring real brands/AI tools/platforms, NEVER substitute an unrecognizable generic cartoon robot. Draw crisp geometric SVG emblems faithfully reflecting official shapes and signature colors (e.g., Anthropic Claude's 12-ray terracotta starburst `#D97757`; Google Gemini's sleek concave 4-point sparkle `#4285F4 → #9B72CB → #D96570`).
  - Layer expressive comedy states cleanly *over* or *beside* the official mark (`🚫` red ban ring, `!` red alert dot, golden `$` shades, cute pink wink badge) so viewers identify the brand in 0.1s while still enjoying the skit humor.
- **One-Line-One-Scene Unified Visual Storytelling (`一句一幕`)**:
  - Every sung line (~4 seconds) gets ONE unified, instantly readable dynamic scene whose visual gag directly matches the lyric, entering cleanly right on the line's beat (do NOT artificially delay or split the scene into disconnected Half-1 / Half-2 sub-scenes):
    - *Billing + Cash Drain*: Paid receipt + red ban stamp + animated `$100` bills burning/drifting on waves.
    - *Spy Setup + Instant Crash*: Node/timezone switcher + official chat typing `"你好"` exploding into cracked crimson glass.
    - *Velvet Worship + Breath Siren*: Velvet royal cushion cradling brand logo + live red oscilloscope & rising dB meter.
    - *Harbor Arrival*: Striped fugitive tag replaced by VIP pass + animated boat rowing out of choppy red sea onto sunny golden harbor dock + `成功上岸` stamp.
    - *Group Migration Highway*: Group owner megaphone banner + empty old platform (`0人`) connected by animated moving-box highway (`+1 搬家`) to packed new platform (`499/500`).
    - *Appeal Trash-Drop + Live Code*: Appeal docs dropping into Trash Bin 🗑️ beside a live syntax-highlighted code canvas streaming at `188 t/s`.
    - *Literal Kick vs. Silky Wave*: Animated kicking boot tilting avatar (`403`) side-by-side with glowing aurora silk waves (`200 OK`).
- **Remotion Layout Safe-Zone & Flex Guardrails**:
  - **Explicit Horizontal Flex**: `<AbsoluteFill>` defaults to `flexDirection: 'column'` in Remotion. Always declare `flexDirection: 'row'` on side-by-side split-card scenes!
  - **4-Corner Pop HUD Clearance**: Top-Right Telemetry HUD occupies `top: 34px..130px`. Place giant 4-corner pop characters (`170px+`) at **`top: >= 156px`** and **`bottom: >= 148px`** so there is zero overlap with the Top-Right HUD or bottom subtitles.
  - **Edge-Clip Prevention**: Always apply `whiteSpace: 'nowrap'` on animated labels, ticker badges, and stamps so text never awkwardly wraps near container edges.

---

## 4. Signature 7-Act Scene Blueprint & Visual-Pun Archetype Library

Directly mirrors the 1:05–1:22 storytelling arc of `suno-viral-prompt`:

### Act 0: Minimalist Title Splash (`0:00–0:01.5`)
- Obsidian dark grid, crisp mono eyebrow (`<TOPIC CODE> · CODE MOTION MV · 120 BPM`), bold split-color Chinese headline (`一零八块真慷慨 · 当爹不成反站岗` / `克劳德拜拜，杰米奈真香`), thin glowing warm-to-cool horizontal divider bar, optional signature credit pill below. Cuts straight into Act 1 on the beat!

### Act 1: Verse 1 — Pain-Point Escalation (`4 Scenes, ~15s`, Obsidian Dark Grid)
Pick 3–4 tailored literal visual-pun UI archetypes matching each lyric line:
- **Billing Receipt + Stamped Ban + Metaphor Wave Tank**: Left receipt (`-$200.00 已扣款`) + Right ban card slammed by tilted red `已封禁·不退钱` stamp + Bottom animated blue wave tank with `$100` bills drifting (`打水漂`).
- **3-Card Sequential Stamp-Slam Audit**: Cards `#01`, `#02`, `#03` pop in on beat; tilted red rubber stamps (`已封禁 #1/#2/#3`) slam sequentially with `getImpactShake` as top-right counter ticks `0/3 → 3/3`.
- **Stacking Inbox + Rising Thermometer Gauge**: Left appeal emails stacking with status pills (`已读不回` / `自动静音` / `石沉大海`) + Right angry face & vertical blood-pressure bar spiking `192 → 280 mmHg`.
- **Spy / Diagnostic Scanner Dashboard**: Left parameter scanner (`IP PURITY 0%`) + Center badge (`AGENT 007`) + Right animated state arrow (`Asia/Shanghai → America/New_York 03:12 AM`).
- **Tilted Typewriter Doc + Rejection Email**: Left crisp white doc card live-typing (`IELTS 9.0`) + Right tilted crimson rejection mail stamped `申诉驳回·封号`.
- **Browser Tab Close → New Era Portal**: Mock suspended browser window; animated cursor glides to `CLOSE TAB` and clicks, old window dims left as glowing new hero emblem blooms right.
- **IPO Bell / Masterplan Formula / Escalation Cards**: Ringing gold bell + lightbulb formula box, building to punchy 2-card + red banner callout (`买成股东` + `当它爹!` + `看它还敢不敢嚣!`).

### Act 2: Spoken Break 1 — Dry-Silence Turning Point (`2–5s`, Zero Chrome)
- Instant hide of HUD, spectrum, and bottom subtitles.
- Pure center-stage typographic punch on dark radial glow:
  - Dramatic shout: Giant gold `$108 · 一零八！` → glowing crimson pill `🔥 全仓杀进去！(ALL-IN 100%)` → bold gold payoff line.
  - Sassy farewell: Modular framed pills `[欸，]` `[🦀 克劳德]` → bold coral `拜拜了您内！👋`.

### Act 3: Verse 2 — Sharp Reversal / Glow-Up (`4 Scenes, ~16s`, Polarity Flip!)
Flip immediately out of dark misery into **Warm Cream** (mocking reversal) or **Luminous Light-Mode + Deep Aurora** (product glow-up):
- **Warm Cream Mocking Reception**: White card with smiling/winking mascot (`"哎呀，欢迎新老板~ 💔"`) + VIP mountain-peak diagram (`$108.00 尖顶`).
- **SEC Document Excerpt + Profit Engine**: Realistic official filing card with animated red underline & callout box + glowing money-printer metric (`MAX 100%`).
- **Animated K-Line Floor-Smash**: Clean dark chart with rising green candles up to entry pin (`你的买点 $108.00`), followed by a giant red candlestick slamming vertically through the dashed support line (`砸穿地板!`) with blue shatter shards + `getImpactShake`.
- **Expectation vs. Reality Prison Split**: Left dimmed goal card stamped `❌ 没赢回` + Right glowing red card with crying emoji behind animated vertical bars (`深度套牢 -好几万!`).
- **Light-Mode Speed Card & 3-Tile Bento**: Bright pastel white canvas; glossy streaming card with racing `tok/s` counter (`52 → 188 t/s`) + 3 crisp white square bento tiles popping in on beat (`简体中文`, `Asia/Shanghai`, `全角逗号随便打`).
- **Deep Aurora Media + Live Code Split → Halo Pills**: Mock video player left + syntax-highlighted live-typing code card right → glowing central star emblem surrounded by 4 floating glass feature pills.

### Act 4: Chorus 1 — Iconic Full-Bleed Kinetic Pop + Combo Payoff (`4 Scenes, ~15s`)
- **Lines 1 & 2 (`KineticFullScreen` Polarity Flip!)**:
  - Clean solid/gradient full-bleed backdrop flipping sharply between Line 1 and Line 2 (Coral → Deep Crimson, or Coral → Vivid Blue-Purple-Pink Aurora).
  - **ONE tilted black ticker tape** (`-6deg`) scrolling bold bilingual punchlines cleanly behind the center circle.
  - **4 giant bold corner characters** popping sequentially on the staccato syllables (`拜 / 拜 / 拜 / 拜`, `唉 / 唉 / 唉 / 唉`, `嗨 / 嗨 / 嗨 / 真香`).
  - **Clean circular center medallion** housing the protagonist/antagonist mascot with snappy beat-bounce.
- **Lines 3 & 4 (Visual Combo + Emotional Resolution)**:
  - **Double-Kill Combo** (`FIRST HIT` + `SECOND HIT` side-by-side cards) OR **4-to-1 Replacement Arrow** (4 tilted banned cards `→` 1 radiant hero card).
  - **Arctic Rooftop Mood Scene** (`$108 山顶天台` + frosted `#001` queue ticket + wind streaks) OR **Light-Mode Joy Card** (`😀 🎉 ✨ 早换早享受 · 每天笑开花`).

### Act 5: Spoken Break 2 — Dry-Silence Comedy Skit (`1.5–6s`, Zero Chrome)
- **Duet Comedy Skit (Sharp Canvas Flip!)**:
  - Speaker A (Dark grid): Crying emoji + red pill `退钱！！` + bold subtext + disabled gray button `🚫 申请封禁券商号（按钮已灰）`.
  - Speaker B (Instant **Warm Cream** flip!): Winking mascot + `嘻嘻嘻~ 🎵` pill + green pill `✓ 券商账号永久不封哦` + bold coral `您慢慢站岗~ 👋`.
- **Solo Mic-Drop**: Deep Aurora dark canvas, tiny glowing star, ultra-clean giant split-color line (`真爽，不换了。`).

### Act 6: Final Chorus — 3-Beat Peak Climax (`~8s`)
- **Beat 1 (`哦，拜，拜拜拜`)**: **Isometric 3D Rotating/Jumping Cube** on dark grid (`BYE / 拜` or `慷慨`) with mascot perched/peeking on top!
- **Beat 2 (Line 1 Punchline)**: Instant cut to **Gold Trophy Award Card** (`🏆 ANNUAL PHILANTHROPY AWARD 年度华尔街最佳大善人`) OR **4-Column Evidence Grid** (`EVIDENCE #1–#4` under `💸 祝你风控发大财 💸`)!
- **Beat 3 (Line 2 Peak)**: **Concentric Tilted Pulsing Neon Wireframe Square Tunnel** (alternating rounded squares scaling/pulsing on beat in red/green or blue/purple/pink) + optional 4 giant corner characters where the 4th character punchline-flips (`栽 栽 栽 → 菜`) + crisp circular center medallion!

### Act 7: Warm Cream Interactive Button-Cancel Outro + 4-Corner Stamp Storm (`3–6s`, Zero HUD)
- Warm editorial cream canvas (`#F6F2EA`).
- **Interactive UI Cancel Gag**:
  - Setup text + inviting button (`申请解套回本` or `·· 下次见`).
  - Animated mouse cursor glides in and clicks → button turns disabled gray with mascot, animated red diagonal slash + `🚫` crosses it out!
  - Final savage punchline pops below (`下次捐款，请走正规渠道哦~ 💝` coral CTA button, or bold `没下次啦！✨`).
- **4-Corner Stamp Storm (Synced to 1s Closing Musical Sting)**:
  - 4 colorful tilted rounded-border rubber stamps slam cleanly into the 4 corners (`top-left`, `top-right`, `bottom-left`, `bottom-right`) with snappy spring + damped micro-shake (`两头挨宰`, `108山顶站岗`, `券商永不封号`, `慈善大股东 🏆` / `BANNED`, `拜拜了您内`, `杰米奈真香 ✨`, `已上岸`), plus optional bottom credit pill!

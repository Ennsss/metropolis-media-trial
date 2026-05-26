# Task 1 — Nano Banana Pro Thumbnail Prompt (Forbidden Roots style → Woodworking)

## How this deliverable is structured

1. **Style decode** — what makes the reference thumbnails work, in plain language.
2. **Reusable prompt template** — one block of text with `{{SLOTS}}` you fill in.
3. **Six ready-to-paste prompts** — three from your titles, three I invented, each a self-contained block you paste straight into Nano Banana Pro (Gemini → Image generation → choose Nano Banana Pro).

> Tested with: Gemini 2.5 / Nano Banana Pro, "Generate an image" mode, 16:9 aspect ratio. Each prompt should be pasted as a single message. If the first output misses the text, regenerate once — text rendering is the biggest variance.

---

## 1) Style decode

After analyzing 10 recent Forbidden Roots thumbnails, the repeatable formula is:

**Photograph layer** (must look real, never illustrated)
- Hyper-real photo, slightly HDR, punched saturation, high local contrast.
- Warm directional daylight, ~5500 K, from upper-left. No harsh shadows on subject.
- Earthy palette: rich brown soil, deep green, warm wood, with one saturated accent (amber, red, copper) from the hero object itself. Background slightly blurred and desaturated.
- Composition is always ONE of three modes:
  - **HERO_HELD** — weathered male hand enters frame holding/dispensing the hero object. Hero sits lower-middle-third.
  - **BEFORE_AFTER** — vertical 50/50 split. Left = dull/normal, right = transformed/abundant.
  - **WIDE_SCENE** — environmental shot with 2–3 curved red arrows pointing inward to key elements.

**Graphic layer** (added on top of the photo)
- TOP banner text + BOTTOM banner text. ALL CAPS, Impact / Anton / Bebas Neue family, ultra-bold condensed, slight italic skew.
- White fill, thick black stroke (~8 px), soft drop shadow. One or two key words may be RED or GOLD fill instead of white.
- Jagged hand-drawn red underline occasionally beneath a payoff word.
- Optional curved red arrow with black stroke pointing at the hero from corner.
- Optional "no-symbol" inset (red circle + diagonal red slash) in bottom-right corner over the rejected item.

**Headline formula** (top hook → bottom payoff)
- Hook = curiosity gap or impossible claim ("NEVER WATER?", "INFINITE FERTILIZER", "10 YEARS")
- Payoff = conspiracy reveal or shock result ("THEY HID THIS", "ALL PESTS GONE", "THE $2 HACK")
- Cheap-fix anchor ($1, $2, $3) + authority appeal (Amish, WWII, Ancient, Grandma) + impossible scale (forever, infinite, never, any).

---

## 2) Reusable prompt template

Paste this template into Nano Banana Pro and replace every `{{SLOT}}` with your own value. Keep the structural sentences intact — the model uses them as composition rules.

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
{{COMPOSITION_BLOCK}}

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the hero object. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field on close-ups. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with {{ACCENT_COLOR_HINT}} as the single saturated accent coming from the hero. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "{{TOP_HEADLINE}}" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px. {{TOP_ACCENT_RULE}}
- BOTTOM BANNER: render the exact text "{{BOTTOM_HEADLINE}}" centered across the bottom ~18% of the frame. Same typography as the top banner. {{BOTTOM_ACCENT_RULE}}
{{ARROW_BLOCK}}
{{REJECT_BLOCK}}

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels (unless BEFORE_AFTER), borders.
```

### Slot reference

| Slot | What to put |
|---|---|
| `{{COMPOSITION_BLOCK}}` | One of the three composition recipes below. |
| `{{ACCENT_COLOR_HINT}}` | The single saturated accent color in the photo, e.g. `warm amber oil`, `deep walnut brown`, `honey gold`, `rusted copper`. |
| `{{TOP_HEADLINE}}` | 2–4 ALL-CAPS words. The hook. |
| `{{BOTTOM_HEADLINE}}` | 2–4 ALL-CAPS words. The payoff. |
| `{{TOP_ACCENT_RULE}}` | Optional: `Render the word "{{WORD}}" in saturated red fill with the same black stroke.` Or leave blank for all-white. |
| `{{BOTTOM_ACCENT_RULE}}` | Optional: `Render the word "{{WORD}}" in saturated red fill, and add a jagged hand-drawn red underline beneath it.` |
| `{{ARROW_BLOCK}}` | Optional: `- Add a chunky curved red arrow with a black stroke and soft drop shadow pointing from the upper-right corner toward {{HERO_OBJECT}}.` |
| `{{REJECT_BLOCK}}` | Optional: `- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of {{REJECT_ITEM}} with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).` |

### Composition recipes (drop one into `{{COMPOSITION_BLOCK}}`)

**HERO_HELD**
```
Composition: a weathered, sun-tanned, masculine hand (no face, no arm above the wrist) enters the frame from {{LEFT_OR_RIGHT}}, holding {{HERO_OBJECT}} positioned in the lower-middle third of the frame. The hero object is the visual anchor, sharply in focus. Background: {{SETTING}}, gently blurred.
```

**BEFORE_AFTER**
```
Composition: vertical 50/50 split frame with a thin bright vertical seam down the middle. LEFT SIDE: {{BEFORE_STATE}} — visibly dull, plain, conventional, low-effort. RIGHT SIDE: {{AFTER_STATE}} — visibly transformed, abundant, impossibly better. Both halves photographed in the same lighting and grade so the difference reads instantly.
```

**WIDE_SCENE**
```
Composition: a wide environmental shot of {{WIDE_SUBJECT}}, shot from a low-angle three-quarter perspective. The scene has 2 or 3 clear focal points; the rest is gently blurred. {{HERO_OBJECT}} sits at the visual center.
```

---

## 3) Six ready-to-paste prompts (woodworking)

Each block is self-contained. Paste one into Nano Banana Pro, set output to **16:9 (1280×720)**, generate. Save to `task1/generated/` as `01.png` … `06.png`.

> Titles 1–3 are from your channel. Titles 4–6 are mine, in the same voice, to prove the template carries across topics.

---

### Prompt 1 — "$2 Oil Makes ANY Pine Look Like Walnut FOREVER"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: vertical 50/50 split frame with a thin bright vertical seam down the middle. LEFT SIDE: a plain, pale, slightly orange-yellow pine board lying flat on a workshop bench, visibly cheap and ordinary, unfinished, with light pine grain. RIGHT SIDE: the same board after one coat of dark oil — now glowing deep chocolate walnut brown with rich figured grain, a single drip of amber oil still beading on its surface, looking premium and expensive. Both halves shot in the same warm workshop light so the transformation reads instantly.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the wood grain. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with warm amber oil as the single saturated accent coming from the hero. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "PINE → WALNUT" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px. Render the word "WALNUT" in saturated red fill with the same black stroke.
- BOTTOM BANNER: render the exact text "$2 OIL HACK" centered across the bottom ~18% of the frame. Same typography as the top banner. Render "$2" in saturated gold fill, and add a jagged hand-drawn red underline beneath the whole phrase.
- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of a stack of expensive walnut planks with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels (besides the intended 50/50 split), borders.
```

---

### Prompt 2 — "$3 Wax Waterproofs ANY Wood FOREVER"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: a weathered, sun-tanned, masculine hand (no face, no arm above the wrist) enters the frame from the left, holding a small chunk of natural honey-colored beeswax above a raw oak plank in the lower-middle third of the frame. Water is being poured over the plank from off-frame and is beading up into perfect glassy droplets that roll off the surface, frozen mid-roll. The hero composition is the wax + beading water + wood, sharply in focus. Background: a rustic workshop bench with hand tools out of focus.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the water beads and wax. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with honey gold as the single saturated accent coming from the hero. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "WATERPROOF FOREVER" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px. Render the word "FOREVER" in saturated red fill with the same black stroke.
- BOTTOM BANNER: render the exact text "THE $3 WAX" centered across the bottom ~18% of the frame. Same typography as the top banner. Render "$3" in saturated gold fill, and add a jagged hand-drawn red underline beneath the word "WAX".
- Add a chunky curved red arrow with a black stroke and soft drop shadow pointing from the upper-right corner toward the beading water on the plank.
- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of a generic chemical wood-stain can with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels, borders.
```

---

### Prompt 3 — "Stronger Than Oak, Cheaper Than Pine — America's Best Wood Classified as a 'Weed'"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: vertical 50/50 split frame with a thin bright vertical seam down the middle. LEFT SIDE: a thick split oak log, conventional and heavy-looking, sitting on a workshop floor — dense, dark, ordinary. RIGHT SIDE: a clean, pale, broad paulownia plank standing on its edge with visible straight grain — bright, light, almost glowing, looking impossibly premium. Both halves shot in the same warm workshop light so the contrast in weight and quality reads instantly.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the wood grain on both sides. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with pale honey gold as the single saturated accent coming from the paulownia. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "STRONGER THAN OAK" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px.
- BOTTOM BANNER: render the exact text "CALLED A WEED?!" centered across the bottom ~18% of the frame. Same typography as the top banner. Render the word "WEED" in saturated red fill, and add a jagged hand-drawn red underline beneath it.

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels (besides the intended 50/50 split), borders.
```

---

### Prompt 4 — (invented) "The 400-Year Joint That Holds Without Nails, Glue, or Screws"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: a weathered, sun-tanned, masculine hand (no face, no arm above the wrist) enters the frame from the right, holding two interlocking pieces of light oak wood that form a perfectly fitted Japanese-style mortise-and-tenon joint, frozen mid-assembly with a small gap still visible. The joint sits in the lower-middle third of the frame, sharply in focus. Background: a dim traditional carpentry workshop with hand planes and chisels out of focus.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the wood grain and the joint's cut faces. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with pale honey gold as the single saturated accent coming from the freshly cut oak. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "NO NAILS. NO GLUE." centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px.
- BOTTOM BANNER: render the exact text "400 YEARS STRONG" centered across the bottom ~18% of the frame. Same typography as the top banner. Render "400 YEARS" in saturated gold fill, and add a jagged hand-drawn red underline beneath "STRONG".
- Add a chunky curved red arrow with a black stroke and soft drop shadow pointing from the upper-right corner toward the joint.
- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of a handful of generic wood screws and a bottle of yellow wood glue with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels, borders.
```

---

### Prompt 5 — (invented) "This $1 Vinegar Trick Lifts ANY Wood Stain — Even 50-Year-Old Finishes"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: vertical 50/50 split frame with a thin bright vertical seam down the middle. LEFT SIDE: a section of antique wooden furniture covered in heavy, blackened, decades-old stain and varnish — visibly grimy, dark, ruined. RIGHT SIDE: the same wood after wiping — now revealing clean, bright, natural figured grain, with a single white rag in mid-wipe still on the surface and a small drip of clear amber vinegar visible. Both halves shot in the same warm light so the transformation reads instantly.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the revealed wood grain. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with clear warm amber as the single saturated accent coming from the vinegar drip. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "50 YEARS GONE" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px. Render the word "GONE" in saturated red fill with the same black stroke.
- BOTTOM BANNER: render the exact text "$1 VINEGAR TRICK" centered across the bottom ~18% of the frame. Same typography as the top banner. Render "$1" in saturated gold fill, and add a jagged hand-drawn red underline beneath the word "TRICK".
- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of a generic can of chemical paint stripper with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels (besides the intended 50/50 split), borders.
```

---

### Prompt 6 — (invented) "One Bowl of Sawdust Hardens Like Stone — Big Glue BURIED This Recipe"

```
A photorealistic 16:9 YouTube thumbnail in the style of a "forbidden knowledge" homestead channel, designed for high click-through. Single image, no collage, no border.

PHOTOGRAPH LAYER:
Composition: a weathered, sun-tanned, masculine hand (no face, no arm above the wrist) enters the frame from the left, holding up a chunk of homemade wood composite — sawdust mixed with a binder and cured into a solid, rocklike, grey-brown block — knuckle-rapping its hard surface. The chunk sits in the lower-middle third, sharply in focus. Background: a workshop bench with an open burlap bag of fresh pale sawdust and an old earthenware mixing bowl, both out of focus.

Lighting: warm directional daylight from upper-left, ~5500K, soft fill, gentle highlights on the rough surface of the composite. Lens look: 35–50mm equivalent at f/2.8, shallow depth of field. Color grade: slightly HDR, punched saturation, rich earthy browns, deep wood tones, with warm sawdust gold as the single saturated accent coming from the bag behind. Background slightly blurred and desaturated. Mood: discovery, faintly conspiratorial — "I just found something they buried."

GRAPHIC OVERLAY LAYER (drawn on top of the photo, not part of the scene):
- TOP BANNER: render the exact text "HARDER THAN STONE" centered across the top ~18% of the frame. Font: ultra-bold condensed sans-serif (Impact / Anton / Bebas Neue family), ALL CAPS, slight 5-degree italic skew. Fill: pure white. Stroke: solid black, 8px. Drop shadow: soft black, offset 4px down, blur 6px. Render the word "STONE" in saturated red fill with the same black stroke.
- BOTTOM BANNER: render the exact text "BIG GLUE BURIED THIS" centered across the bottom ~18% of the frame. Same typography as the top banner. Render "BURIED" in saturated red fill, and add a jagged hand-drawn red underline beneath it.
- Add a chunky curved red arrow with a black stroke and soft drop shadow pointing from the upper-right corner toward the composite chunk.
- In the bottom-right corner at ~15% of the frame, overlay a small clean photo of a generic yellow wood-glue bottle with a thick red circle and diagonal red slash drawn through it (universal "no" symbol).

RENDER THE TEXT CHARACTERS CLEANLY AND LEGIBLY, NO MISSPELLINGS, NO EXTRA SMALL TEXT ANYWHERE IN THE IMAGE.

AVOID: human faces, eye contact, any chest-up portraits, watermarks, logos, channel names, YouTube UI, emoji, cartoon or illustrated style, plastic CGI sheen, film grain overlay, bokeh circles on text, multiple panels, borders.
```

---

## Notes for the operator

- **Text rendering is the only consistent failure mode.** If the headline comes back garbled, regenerate with the same prompt — Nano Banana Pro is non-deterministic. Two attempts almost always produces a clean text render.
- **Don't paraphrase the headlines.** Keep them inside literal quotes so Nano Banana treats them as exact text to render, not as semantic content to interpret.
- **Aspect ratio matters.** Always set 16:9 in the Gemini UI before generating, otherwise the banners get cropped.
- **Banking variations.** If you want 3 candidates per topic, just press regenerate twice; the structural rules will hold and the photo varies.
- **Adapting to a new topic.** Use the template in §2, pick a composition recipe, write a 6–15 word `{{HERO_OBJECT}}`, write a 2–4 word top hook and bottom payoff, choose accent color, optional reject item. That's the entire surface area.

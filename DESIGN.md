---
name: CLAT
description: Early-writing assessment apps from UFG research, presented as a classroom of soft foam letter pieces.
colors:
  brand-blue: "#0277bd"
  brand-pink: "#e0114f"
  brand-green: "#187605"
  brand-orange: "#ef6c00"
  sun-yellow: "#ffd23f"
  ink: "#08243b"
  deep-blue: "#01579b"
  deep-pink: "#b00d42"
  syllable-orange: "#c25400"
  piece-white: "#ffffff"
  field-line: "#c9d8e5"
  muted-ink: "#3a5064"
typography:
  display:
    fontFamily: "Grandstander, Nunito, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 4.2vw + 1rem, 5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Grandstander, Nunito, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 2.4vw + 1.5rem, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Grandstander, Nunito, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1vw + 1.375rem, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.05
  tile-letter:
    fontFamily: "Grandstander, Nunito, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.4vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 1
  lead:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.4vw + 1rem, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.45
  body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 800
    lineHeight: 1.3
rounded:
  piece: "32px"
  piece-desktop: "40px"
  fold: "40px"
  fold-desktop: "56px"
  tile: "26%"
  step: "16px"
  button: "18px"
  field: "16px"
  small: "12px"
  pill: "999px"
spacing:
  section: "72px"
  section-desktop: "112px"
  fold: "40px"
  fold-desktop: "56px"
  nav-height: "72px"
  lead-gap: "56px"
components:
  button-primary:
    backgroundColor: "{colors.brand-pink}"
    textColor: "{colors.piece-white}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "14px 30px"
  piece-white:
    backgroundColor: "{colors.piece-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.piece}"
  piece-orange:
    backgroundColor: "{colors.brand-orange}"
    textColor: "{colors.piece-white}"
    rounded: "{rounded.piece}"
  piece-yellow:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.piece}"
  piece-blue:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.piece-white}"
    rounded: "{rounded.piece}"
  letter-tile:
    textColor: "{colors.piece-white}"
    typography: "{typography.tile-letter}"
    rounded: "{rounded.tile}"
    width: "clamp(64px, 8.5vw, 118px)"
  step-tile:
    textColor: "{colors.piece-white}"
    rounded: "{rounded.step}"
    width: "52px"
    height: "56px"
  trust-chip:
    backgroundColor: "{colors.piece-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  disclosure-pill:
    backgroundColor: "{colors.piece-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  scene-label:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.piece-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  nav-link:
    textColor: "{colors.piece-white}"
    rounded: "{rounded.small}"
    padding: "8px 12px"
  nav-link-active:
    backgroundColor: "{colors.piece-white}"
    textColor: "{colors.ink}"
  text-input:
    backgroundColor: "{colors.piece-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
---

# Design System: CLAT

## Overview

**Creative North Star: "Alfabeto móvel"**

The homepage is built from the soft foam (EVA) letter pieces of a Brazilian literacy classroom. Every section is a saturated sheet in one of the logo's colours, laid over the sheet above it with a rounded top edge, and content rests on those sheets as rounded, slightly rotated pieces with a short, soft resting shadow. The feeling is "brincadeira séria": childlike, loud in colour, but tidy, with short copy, generous vertical room, and the UFG research credibility within reach.

Density is low. Each section says one thing, in a large Grandstander heading and a short bold lead, then lets two to four pieces carry the content. Running text sits straight on the field; pieces hold the things a visitor acts on or looks at (the CLAT Pro call, the two paths, the illustration, the ethics note, the contact form). A strict container grid holds pieces that are each tilted by under two degrees, so the page reads as a tray of loose pieces in order, not as a template of cards.

Imagery is the risograph dictation scene (pencil-and-paper practice, cream paper keyed out) set on white pieces, with its dialogue and labels as live, translatable HTML text. The one signature move per page is the row of four foam tiles spelling C-L-A-T in the logo colours.

**Key Characteristics:**
- Saturated brand fields as ground; no neutral or beige page background anywhere.
- Rounded foam "pieces" with uneven corner radii and a tilt of 0.6 to 1.4 degrees.
- Sheets overlap: each section slides 40px (56px desktop) under the one above, top corners rounded to the same value.
- Grandstander 800 for every display moment; Nunito for everything read.
- One authored motion moment: the CLAT tiles drop and settle on load.
- Portuguese first, English through a PT/EN toggle that swaps text in place.

**Inner pages.** `privacidade.html`, `exclusao-de-dados.html`, `resultado_pais.html` and `resultado_professores.html` load `css/paginas.css`, which reuses the same fonts and tokens. Each page opens with a saturated cover band holding the title (blue for privacy, pink for data deletion, green for the parents survey, white with ink text for the teachers survey), then the reading text rests on one white sheet that slides over the band, as the homepage fields do. The menu is the blue bar with the logo on a white piece and a white pill linking back. The privacy summary is a yellow piece; tables use a light blue header row. The survey charts keep their own data colours from `css/estilo_resultados*.css` and set Nunito as their font. `percurso-da-pesquisa.html` only redirects to the homepage. `css/estilo.css` and `politica.css` are no longer loaded by any page.

## Colors

Five saturated brand colours used at full strength as whole-section fields, one deep navy ink, and white for pieces.

### Primary
- **CLAT Blue** (brand-blue): the hero field, the nav bar, the Publications field, the guardian's (CLAT app) path piece, focus ring on inputs. Blue is the colour of the CLAT child app's icon. The page background under everything is blue.
- **Marker Pink** (brand-pink): the "Do papel para a tela" and "Na mídia" fields, the primary action button (send e-mail), the C tile and first step tiles.

### Secondary
- **Pencil Orange** (brand-orange): the CLAT Pro call piece in the hero, the teacher's (CLAT Pro) path piece. Orange is not a section background. Orange is CLAT Pro's icon colour, so it marks the primary app wherever it appears.
- **Classroom Green** (brand-green): the About and Contact fields, the T tile, the last step tile.

### Tertiary
- **Sun Yellow** (sun-yellow): the "Para quem" and Team fields, the A tile, the ethics and award pieces, the video play tiles, the skip link, text selection. Added so the run of fields never repeats a neighbour.

### Neutral
- **Classroom Ink** (ink): all text on yellow, white pieces and the white Research field; scene labels; the video poster ground.
- **Piece White** (piece-white): text on blue, pink and green fields; the ground of white pieces, chips, news items, the language toggle's pressed state.
- **Deep Blue** (deep-blue): links inside white pieces and the A on the yellow tile.
- **Deep Pink** (deep-pink): news source lines and the "more news" summary on white; the tint of the primary button's shadow.
- **Syllable Orange** (syllable-orange): only the handwritten syllable marks ("pá", "tu") over the illustration on white.
- **Field Line** (field-line): the 2px stroke of form inputs.
- **Muted Ink** (muted-ink): only the small note under the contact form, on white.

### Named Rules
**The Whole Sheet Rule.** Every section is one saturated field from the brand set, and no two adjacent fields share a colour; Research and Team are the white exceptions. The shipped order is blue, yellow, pink, green, white (Research), blue, white (Team), pink, yellow, then the blue footer with white links.

**The Ink On Light Rule.** Text on yellow and on the white Research field is ink; text on blue, pink and green is white. Orange pieces (the CLAT Pro call, the teacher path, orange chips) carry white text, which is only 3.1:1 on brand orange, so every text inside them is bold and at least 19px (WCAG large text). Long running text never sits white on orange.

**The No Grey On Colour Rule.** Secondary text on a field is the field's own text colour at a lighter weight, never a grey. Muted ink exists only on white pieces.

## Typography

**Display Font:** Grandstander 800 (with Nunito, system-ui), self-hosted in `fonts/`, latin and latin-ext subsets.
**Body Font:** Nunito variable 200–1000 (with system-ui), self-hosted in `fonts/`.

**Character:** Grandstander is a round, bouncy marker letter close to the CLAT logo; Nunito is the rounded, calm reading face beside it. The display face does the play; the body face does the work.

### Hierarchy
- **Display** (800, clamp 2.75rem–5rem, line-height 1): the hero heading only.
- **Headline** (800, clamp 2.25rem–3.75rem, line-height 1.05): one per section, no label above it.
- **Title** (800, clamp 1.75rem–2.25rem): path headings, sub-section headings (Premiação, Apresentações, Apoio), the CLAT Pro call title; research stage names at clamp 1.375rem–1.75rem.
- **Tile letter** (800, clamp 3rem–5.75rem): the C-L-A-T tiles; step numbers use the same face at 1.875rem.
- **Lead** (Nunito 700, clamp 1.125rem–1.375rem, line-height 1.45, max 46ch): the one sentence under each section heading. The hero lead is larger (up to 1.625rem, max 24ch).
- **Body** (Nunito 400, 1.125rem, line-height 1.6, measure 44–60ch): running text. Step text and research summaries are bold (700) to stay readable on saturated fields.
- **Label** (Nunito 800, 0.9375rem–1rem): nav links, chips, scene labels, captions, news sources. Sentence case, never uppercase-tracked.

### Named Rules
**The Heading Stands Alone Rule.** No kicker, eyebrow or small label above any heading. The section heading opens the section.

**The Bold On Colour Rule.** Text that sits directly on a saturated field and is shorter than a paragraph is set at 700 or 800, so it holds up against the colour.

## Layout

A Bootstrap 4 `.container` holds every section (20px side padding below 576px). Sections pad 72px top and 72px plus the fold at the bottom on phones, 112px plus the fold from 768px up; the fold (40px, 56px from 768px) is how far the next sheet slides up over this one. The fixed nav is 72px tall; anchors scroll to just under it.

Grids are simple and few: hero text and art at 1fr / 1.05fr from 992px; the two paths side by side from 992px; the illustration's three scenes at 640fr / 540fr / 612fr from 768px so the drawing's line runs unbroken; research stages beside a 340px sticky ethics piece from 992px; team at 2 then 4 columns; news at 2 columns; presentations at 3. Under 768px the hero puts the C-L-A-T tiles above the heading and hides the hero illustration.

Vertical rhythm inside sections: heading, 20px, lead, 56px, content. Sub-sections open with 88px above their title. Research stages sit 48px apart, with a numbered tile in a 68px gutter.

Long research text shows a one-sentence summary per stage; the full paragraphs stay on the page inside "Ler mais" disclosures.

## Elevation & Depth

Depth is physical and soft: pieces rest on the field with one short, blurred, ink-tinted shadow, and sheets overlap by sliding under each other. There are no hard offset shadows, no glows, no glass.

### Shadow Vocabulary
- **Resting piece** (`box-shadow: 0 18px 32px -14px rgba(8, 36, 59, 0.45), 0 2px 6px rgba(8, 36, 59, 0.12)`): every piece, letter tile, video, news item and team photo.
- **Lifted piece** (`box-shadow: 0 26px 40px -16px rgba(8, 36, 59, 0.5), 0 4px 10px rgba(8, 36, 59, 0.14)`): a path piece on hover.
- **Small tile** (`box-shadow: 0 8px 14px -8px rgba(8, 36, 59, 0.6)`): step tiles and research stage numbers.
- **Chip** (`box-shadow: 0 6px 14px -8px rgba(8, 36, 59, 0.45)`): trust chips, app icons on pieces.
- **Pink button** (`box-shadow: 0 12px 20px -10px rgba(176, 13, 66, 0.8)`): the primary button, tinted with deep pink.

### Named Rules
**The Resting Foam Rule.** Shadows are always ink-tinted, offset downward, and blurred to a soft contact shadow. A piece looks set down on the sheet, never floating high and never stamped with a hard edge.

## Shapes

Everything is rounded and nothing is square. Pieces use 32px corners (40px from 768px), and the larger pieces use uneven radii per corner (for example 44px 36px 48px 34px) so they read as hand-cut foam. Pieces tilt by -1.4 to 1.4 degrees; small tiles tilt by up to 9 degrees. Letter tiles are near-square (aspect 0.94) with a 26% radius. Chips, scene labels, the language toggle and the disclosure pill are full pills. Team photos are 148px squircles (38% radius) with an 8px border in a brand colour. Section sheets have rounded top corners equal to the fold.

## Components

### Buttons
Chunky and toy-like.
- **Shape:** rounded rectangle (18px).
- **Primary:** brand pink, white Grandstander at 1.375rem, 14px 30px padding, pink-tinted shadow. Used for the contact form's send action.
- **Hover / Focus:** lifts 3px and tilts -1 degree over 250ms on the settle curve; focus shows a 3px ink outline at 3px offset.
- **Store badge:** the Google Play badge image is the install action inside the CLAT Pro call and each path piece.

### Pieces (containers)
- **Corner Style:** 32px / 40px, uneven per corner on large pieces.
- **Background:** white, yellow, orange or blue, chosen so the piece contrasts with its field.
- **Shadow Strategy:** resting piece; path pieces lift on hover (hover-capable devices with motion allowed).
- **Border:** none.
- **Internal Padding:** 28–64px depending on role (paths 36px 32px, 44px 48px desktop; contact 40px 28px, 56px 64px desktop).

### Chips
- **Style:** white pill, ink text at 800, a Font Awesome icon in a brand colour per chip. Used once, as the row of trust marks (no ads, nonprofit, ethics approval, privacy).

### Inputs / Fields
- **Style:** white, 2px field-line stroke, 16px radius, 14px 16px padding, 1.0625rem ink text; labels are 800 weight.
- **Focus:** stroke turns brand blue with a 4px blue halo at 20% opacity.

### Navigation
- **Style:** fixed blue bar, 72px; logo on a white 14px-rounded tile; links in white Nunito 800 at 1rem.
- **Hover / Active:** the link becomes a white 12px-rounded tile with ink text.
- **Language toggle:** two pills with flags, white 60% border; the active language is filled white with ink text (`aria-pressed`).
- **Mobile:** Bootstrap collapse under 992px with a white-bordered 12px toggler.

### Letter Tiles (signature)
Four foam tiles spelling C-L-A-T in pink, orange, yellow (deep-blue letter) and green, each with its own tilt and height offset, overlapping the bottom of the hero illustration. On load they drop 56px and settle over 900ms on `cubic-bezier(0.16, 1, 0.3, 1)`, staggered by 90ms; static under reduced motion. Hidden from assistive tech. Used once per page.

### Step Tiles
Small numbered tiles (52 by 56px, 16px radius, Grandstander 1.875rem) in brand colours, each tilted differently, leading each of the three steps in a path. The research timeline uses the same grammar at 46 by 50px.

### Illustration Piece
The risograph scenes sit on a white piece. Dialogue lines are italic Nunito 700 above each scene; what CLAT records is captioned below in a small coloured tile (blue, orange, green). In the hero, ink pill labels with a 1.5px pointer line name the parts of the drawing.

### Video (lite YouTube)
A 16:9 piece with the thumbnail; a yellow 72px rounded play tile, tilted -4 degrees, sits bottom-left and straightens and grows on hover. A click swaps in a youtube-nocookie player; without JS the link opens YouTube.

### Disclosure
"Ver mais" lists open from a white pill summary with a display-face plus sign; "Ler mais" in the research stages is an underlined bold text summary.

## Do's and Don'ts

### Do:
- **Do** set every section on one full brand field, and never place two fields of the same colour next to each other.
- **Do** use ink text on yellow and white; white text on blue, pink and green.
- **Do** put content that a visitor acts on or looks at on a rounded piece with the resting shadow, tilted under 1.5 degrees.
- **Do** let running text sit straight on the field, capped at 44–60ch.
- **Do** use Grandstander 800 only for headings, tile letters and step numbers; everything read is Nunito.
- **Do** keep CLAT Pro (orange) ahead of CLAT (blue) wherever the two apps appear.
- **Do** mark every translatable string with `data-i18n` (or its `-html`, `-alt`, `-aria` variants) so the PT/EN toggle reaches it.
- **Do** keep the one load animation and gentle hover lifts, and drop both under reduced motion.

### Don't:
- **Don't** place a kicker or eyebrow label above any heading.
- **Don't** use grey text on a coloured field, gradient text, or a coloured bar down one side of a box.
- **Don't** use a beige, cream or neutral paper ground for a section.
- **Don't** use hard, zero-blur offset shadows; depth is the soft resting shadow.
- **Don't** repeat the C-L-A-T tile row elsewhere on a page; elsewhere the tile grammar appears only as small step tiles.
- **Don't** wrap running text in boxes or nest pieces inside pieces.
- **Don't** reuse `css/estilo.css`, Poppins or Roboto for new surfaces.

# Design system: outside the obvious

## 1. Overview

**North star: "a darkroom"**

The site is built like a printed poem laid over photographs: one serif face, lowercase, lines that
indent and drift, and photographs with room around them. Fashion brands, magazines and art buyers
read it on a laptop between other portfolios, and people from a show open it on a phone after an
RFID or QR tap. The governing instinct is that the photograph comes first and every other element
earns its place.

The system rejects anything that could belong to another photographer: Squarespace templates,
full-bleed hero images with hamburger menus over stock photos, and any page that looks generated
by a portfolio builder.

## 2. Colors

Every value lives in the `:root` block at the top of `src/App.css`. Ratios are computed on
`--bg-primary` (#0a0a0a).

| Token | Value | Used for | Contrast on the ground |
| --- | --- | --- | --- |
| `--bg-primary` | #0a0a0a | Page ground | |
| `--bg-secondary` | #111111 | Alternate sections, the contact band | 1.05 to 1 |
| `--bg-accent` | #1a1a1a | One step of tone for raised panels | 1.14 to 1 |
| `--text-primary` | #f5f0e8 | Reading text, poems, headings | 17.45 to 1 |
| `--text-secondary` | #b8b0a0 | Labels, meta lines, button borders | 9.20 to 1 |
| `--text-muted` | #8a837c | Asides and quiet labels | 5.30 to 1 (5.05 to 1 on `--bg-secondary`) |
| `--accent` | #d4c4a8 | The named roles in "The Rationed Accent Rule" | 11.56 to 1 |
| `--accent-hover` | #e8dcc8 | Hover state of an accent role | 14.62 to 1 |
| `--border` | #2a2a2a | Hairline rules | 1.38 to 1 |

`--scrim` (rgba(10, 10, 10, 0.6)) darkens the page behind the open phone menu. It carries no text,
so it has no ratio.

### Named rules

- **The Darkroom Rule.** The ground is near-black (#0a0a0a to #1a1a1a), always: no light mode, no
  light section, no cool blue and no neon. Warmth comes from the sand accent and the serif, never
  from brightness. Source: `.impeccable.md`.
- **The Rationed Accent Rule.** The sand accent (`--accent`, with `--accent-hover` for its hover)
  has three roles and no others: the keyboard focus ring and the skip link; links inside copy,
  such as the email and Instagram links in a poem and the print room's inquire link; and one
  filled primary button per page. It is never a general hover color, a nav hover, a label color or
  a poem-word hover. Ruled by Julien, 2026-12-15. Rejected: `.nav-logo:hover`, `.poem-word:hover`,
  `.print-room-meta` and `.book-year` in the accent.
- **The AA Floor Rule.** Body text measures 4.5 to 1 or better on its ground; large text and the
  border of a control measure 3 to 1. Ruled by Julien, 2026-12-15. Rejected: `--text-muted` at
  #6b6560, which measured 3.45 to 1; it is now #8a837c.
- **The One Ground Rule.** No gradients, glow or frosted glass, on any element. Source:
  `.impeccable.md`. Rejected: the `linear-gradient` that fades the nav (`src/App.css:171`) and
  the glow `box-shadow` at `src/App.css:1281`.

## 3. Typography

| Face | Job | Sizes | Weight |
| --- | --- | --- | --- |
| Cormorant Garamond | Every job: poems, headings, reading text, labels, buttons | rem and `clamp()` only | 300 for reading and poems, 400 for headings, 500 for buttons |

One face does every job, and the face never changes. Source: `.impeccable.md`.

Letter spacing
opens up as text gets smaller: 0.02em for reading text, 0.1em to 0.15em for labels and buttons.
Components reach the face by inheriting it from `body`, never by naming the family.

**The Floor Rule.** No text is set smaller than 0.85rem. Cormorant Garamond has a small x-height,
so it reads small at any size. Ruled by Julien, 2026-12-15. Rejected: `font-size: 0.75rem` and
`0.8rem` in `src/App.css`.

## 4. Corners and depth

- **The Square Rule.** Every corner is 0: buttons, cards, panels, images, inputs. Ruled by Julien,
  2026-12-15. Rejected: the 4px radius at `src/App.css:683`.
- **The Flat Rule.** No resting shadow on anything. Depth comes from a 1px `--border` hairline and
  one step of tone (`--bg-primary` to `--bg-secondary` or `--bg-accent`). Ruled by Julien,
  2026-12-15. Rejected: `box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45)` at `src/App.css:1008`.

## 5. Components

- **Button** (`.cta-button`): transparent ground, `--text-primary` text, 1px `--text-secondary`
  border, square corners, padding 1rem by 2.5rem, weight 500, spacing 0.15em, lowercase.
- **Photograph:** no border, no frame, never cropped by the layout. Hover is a slight change of
  opacity or a minimal scale. Source: `.impeccable.md`.

## 6. Motion

Words in a poem fade in one by one, sections reveal on scroll, and the marquee scrolls. Transitions
run 0.3s with `ease`.

Every motion has a `prefers-reduced-motion` version: a crossfade or nothing. The reduced-motion
block in `src/App.css` stops the reveals, the poem fades, the poem images, the marquee, the hover
transitions and smooth scrolling.

## 7. Do and do not

**Do**

- Let the poem be the layout: lines scatter, indent and drift.
- Give each photograph room, and let white space be a choice.
- Keep every color, face, size, radius and shadow in the `:root` tokens.
- Compute contrast from the tokens in a test, and keep every ratio this file states true.
- Give each design rule a name, so a review can cite it.
- Fix emphasis, scanning and density in the style sheet, never by rewriting copy.

**Do not**

- No gradients, glow or frosted glass.
- No rounded cards with shadows as the default container.
- No emoji standing in for icons.
- No numbered section markers such as "01 · work".
- No full-width hero with a centered headline and two buttons, and no feeds, likes or counters.
- No decoration that tells the visitor nothing.
- No color literal in a component. Rejected: the five hex colors the error page held before
  2026-12-15.
- Never change the typeface.

## 8. Recorded design decisions

### Every corner is square and nothing casts a shadow

Julien chose square and flat on 2026-12-15, the recommended option, over a small radius with
hairlines and over soft cards. The site had one 4px radius and two shadows, one of them a glow
that `.impeccable.md` already banned.

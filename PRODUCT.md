# Product

## Register

The copy is an artist's voice with its own rules. The site is Julien Clifford's own space that
happens to take bookings and sell prints, so the copy reads as poems and plain first-person lines.

The writing
rules in `CLAUDE.md` hold for every word here, except the two breaks recorded under "Voice and
copy". The word list and the claim check hold everywhere, poems included.

## Users

- **Fashion brands, magazines, creative directors and art buyers** looking for a photographer
  who sees differently. They arrive from Instagram, word of mouth, or an RFID or QR tap at an
  event. They are visually sophisticated and can smell a template from across the room.
- **People who were at a show** and want prints or downloads of themselves from the print room.
- **Readers and collectors** who find the poetry books.

## Product purpose

The site shows the work, takes commissions for runway, backstage and editorial shoots, and sells
prints, downloads, books and merch. Success for a brand or a magazine is writing to
`contact@outsidetheobvious.com` with dates and a brief. Success for someone from a show is
finding themselves in the print room.

## Brand personality

**Outside the Obvious, in three words: artistic. punk rock. poetic.**

The voice is lowercase, irreverent and self-aware: e.e. cummings meets backstage at fashion week.
It is confident without arrogance, and the humor is dry, never slapstick. The work speaks; the
words keep it company.

## Anti-references

- **Squarespace templates:** anything that could be swapped onto another photographer's site.
- **Generic photography portfolios:** full-bleed hero images, hamburger menus over stock photos.
- **AI portfolio builders:** if a page looks generated, it is wrong.

## Design principles

1. **The poem is the interface.** Text is the layout: words scatter, indent and drift.
2. **Confidence over decoration.** Every element earns its place, and white space is a choice.
3. **Dark with warmth.** Sand accents on near-black, like a darkroom.
4. **Photography first.** The layout never crops a photograph or competes with one.
5. **Punk rock means no rules about rules.** Conventions are broken on purpose, never by accident.

## Voice and copy

This section governs every word on screen. The writing rules for everything else are in
`CLAUDE.md` under "Writing rules".

### Who we write for

Peers. A creative director or a magazine editor reads the site between other portfolios and knows
the trade's words; a person from a show is looking for one gallery. Write to both as people who
know what a lineup is.

### Approved specimens

Julien approved both on 2026-12-15 from candidates drafted to the rules in this file.

> i have worked runway and backstage
> since 2018
> (more than ninety shows
> in houston and new york)

> if you were at a show i photographed, find that show below and buy prints or downloads.

**Why these work:** The poem opens with a plain first-person statement a reader can check, and its
one number sits in the aside as a fact, never as a punchline. The plain line names the one reader
it is for, then gives that reader one action in the site's own words, with no wink and no hook.

### Words of the trade

Julien confirmed these on 2026-12-15. Use the trade's word; never the generic phrasing beside it.

| Use | In place of |
| --- | --- |
| backstage | "behind the scenes", "BTS" |
| runway | "catwalk", "fashion event" |
| lineup | "line of models" |
| fittings | "prep", "getting ready" |
| editorial | "photoshoot", "content" |
| brief | "project details", "requirements" |
| watch | "shift" |
| make ready | "prepare the ship" |
| haul lines | "pull ropes" |
| crew | "volunteer", "team member" |

### Person and case

- **First person, lowercase.** Julien speaks as "i" to the reader, and every word on screen is
  lowercase. Source: `.impeccable.md` and every page on the site. Specimen: "i shoot some of it on
  film / and develop it myself".

### Recorded breaks from the writing rules

Julien ruled these on 2026-12-15. Each one applies to poem copy only; plain copy such as the print
room cards, metadata and error messages follows `CLAUDE.md` in full.

1. **Poems may use fragments and break lines where grammar does not expect a break.** This sets
   aside writing rules 15, 18 and 19 inside a poem. Kept: "i shoot the hour / before the doors
   open / fittings, makeup, the lineup".
2. **Poems may carry a parenthetical aside or a wink.** This sets aside writing rule 12 inside a
   poem. Kept: "take one home(it was you anyway)".

Two rules hold inside poems too. Julien ruled on 2026-12-15 that a poem gets no exception from
writing rule 4 (no metaphor where the plain word exists) or rule 17 (no three-beat sentence).
Rejected: "someone pins a hem / someone finishes an eye / the lineup forms", three beats; "while
the after / is still getting dressed", a metaphor.

Brand lines get no exception from writing rules 2 and 16: no contrast line, no short closing
sentence. Ruled by Julien, 2026-12-15.

### Bans in product copy

Julien kept each of these in the veto pass on 2026-12-15.

1. **No decorative text.** Every line on screen tells the visitor something they need or asks
   them to do something. Test each line by asking why the reader cares.
2. **Name the contents.** A label says what the box holds, in the words a visitor would say.
   Rejected: "the wearables". Write: "shirts and hats".
3. **Show the role.** No brand-voice names for plain things. Rejected: "Behind the Lens" for a
   media section. Write: "media".
4. **A spinner shows text only when the text is real.** Rejected: "Places, everyone...". Kept:
   "Taking you to sign up."
5. **A message says what to do next.** An empty state or an error says what is missing and gives
   the next step. Rejected: "something went wrong" with no next step, on the error page. Write:
   "this page didn't load. reload it, or go back to the home page."
6. **A message states a cause only when the code knows the cause.** A guess sends the visitor to
   fix the wrong thing.
7. **One phrasing per event.** The same state reads the same on every page. Rejected: "coming
   soon", "gallery coming soon." and "merch shop coming soon." for one state.
8. **A page title picks out the reader** *(book)*. A title and a meta description say what the
   page holds, so the right reader stops. No specimen yet.
9. **No technical notation.** No routes, paths, field names, ids or code on screen. Rejected: the
   error page printing the JavaScript error and the component stack.
10. **No borrowed verbs.** Rejected: "unlocks", "empowers", "triggers", "surfaces", "drives".
11. **No internal jargon.** A term Julien coined is not a term the reader uses.
12. **No portfolio filler words.** "capture", "moments", "stunning", "content" and "creative" as a
    noun never appear on screen. Julien banned them on 2026-12-15 and kept "passion". Rejected:
    "capturing stunning moments". Write what the photograph shows: "the lineup at the curtain".
    The checker fails on each one through `tools/copy-check/house-words.json`, except "creative"
    as a singular noun: "creative director" is a reader's job title, so that one is read by hand.

### Claims the site never makes

Julien ruled all four on 2026-12-15. Each claim needs a source someone can open; with no source,
the line goes.

1. **No feeling.** Copy never says how a photograph or a shoot feels. Rejected: "effortless",
   "beautiful".
2. **No unmeasured number.** Every count comes from a record. "more than ninety runway shows"
   stays only while that count holds.
3. **No client or publication Julien has not worked with.** A brand, magazine or show is named
   only when Julien photographed for it.
4. **No place Julien did not shoot.** Houston, New York, Galveston and Lima appear because the
   work was made there.

### No decorative text

These kinds of line fail ban 1. Each has a specimen.

- **Tagline under the logo.** Rejected: the footer line "fashion & editorial photography" under
  "outside the obvious".
- **Audience list.** Rejected: "Media · Models · Producers · Crew" under a form.
- **Slogan as a heading.** Rejected: "The show runs through here."
- **Themed loading text.** Rejected: "Steaming the looks..."
- **Costume names.** Rejected: "the wearables" for shirts and hats.
- **Pitch in an empty state.** Rejected: "Your profile is your calling card."
- **A line that repeats a neighbor.** Rejected: "shirts, hats, etc." under "the wearables", above
  "the photographs, printed on shirts and hats".

When one instance is flagged, find the class of fault and sweep the whole surface for that class.

## Accessibility

WCAG 2.2 AA, ruled by Julien on 2026-12-15: body text at 4.5 to 1 or better, large text and the
borders of controls at 3 to 1, full keyboard use and a visible focus ring. People from a show
open the site on a phone after an RFID or QR tap at an event, so contrast and tap size on a phone
are working conditions on top of the floor. The tokens and their ratios are in
`DESIGN.md`.

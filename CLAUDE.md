# CLAUDE.md

This file tells every coding agent how to work in this repository. `AGENTS.md` points here.

## What is this

Outside the Obvious is the personal site of Julien Clifford, a fashion photographer in Houston.
The site shows Julien's backstage and runway work, photographs from the tall ship Elissa and three
books, and sells prints and merch.

Fashion brands, magazines, creative directors and art buyers read
it. The copy is an artist's voice with its own rules, set out in `PRODUCT.md`.

## Layout

```
public/gallery/    photographs, one folder per genre, numbered 1.jpg, 2.jpg, ...
public/images/     homepage and print room photographs
public/markdown/   camera reviews
src/pages/         one file per route; gallery/ holds the genre pages
src/components/    PoemCanvas, the galleries, RevealSection, ErrorBoundary
src/data/          homepage image lists, print room items, the merch shop address
src/App.css        every style, with the color tokens at the top
tools/copy-check/  the prose checker and the house word list
```

## Commands

```bash
npm ci                                   # install
npm start                                # dev server on port 3000
npm run build                            # production build into build/
node tools/copy-check/check.mjs <files>  # prose checker; exit 1 on any failure
tools/design-check/check.sh              # design gate; prints GATE PASS or one FAIL per rule
CI=true npx react-scripts test --watchAll=false src/design.test.js  # contrast test
npm run check                            # all three, over every file that holds copy
```

**Run `npm run check` locally before opening a pull request.** GitHub Actions does not run these
checks, so CI credits go to the deploy alone. Ruled by Julien, 2026-12-15.

A push to `master` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Writing rules

These govern everything written: site copy, documents, commit messages, pull request text and chat
replies. Run `node tools/copy-check/check.mjs <file>` before calling any copy clean, then read the
text against each rule below. A pass from the script is the floor.

Julien kept every rule below in the veto pass on 2026-12-15. Rules marked *(book)* come from
*Scientific Advertising* (Claude Hopkins, 1923) or *The Scribe Method*; each one gets a real
specimen from this site the first time Julien rejects a line under it. Poem copy on the site has two
recorded exceptions, listed in `PRODUCT.md` under "Voice and copy".

### Punctuation

**No em dashes and no double hyphens, anywhere.** That covers site copy, documents, commits, pull
requests and chat. Rebuild the sentence with a comma, a colon, a period or a parenthesis.
Rejected: "sophisticated — they can smell a template". Write: "sophisticated: they can smell a
template". Ruled by Julien, 2026-12-15, after a payment card shipped with one.

### Spelling

**American spelling everywhere: color, canceled, license, gray.** That covers site copy, alt text,
documents, commits, pull requests and chat. Rejected: "colour portrait" and "under a grey sky" in
`src/data/homeImages.js` alt text. Ruled by Julien, 2026-12-15.

### Chat

**The writing rules govern chat replies too.** A reply to Julien follows every rule in this
section, the em dash ban included. Ruled by Julien, 2026-12-15.

### Say what is true

1. **Report, do not perform.** State what happened and stop. Rejected: "so decisions came from
   data instead of opinion". Write: "added the metrics the team uses to judge funnel changes".
2. **No contrast for rhetoric, brand lines included.** No "X, not Y", no "not only X", no
   contrast pair built for effect. Julien ruled on 2026-12-15 that brand copy gets no exception.
   Rejected: "not a studio. a darkroom." Write the plain statement of what the place is.
3. **No unfalsifiable self-description.** Replace a pose with a fact a reader could check.
   Rejected: "the engineer a small team leans on for the hard calls". Write: "the senior engineer
   on a team of four".
4. **No metaphor where the plain word exists.** One metaphor is one too many when a noun does the
   job, and none is reused inside a document. Rejected: "a chain of rigid links". Write: "made of
   rigid links".
5. **No vague grandeur** *(book)*. Name the thing or cut the adjective. Rejected: "high-impact
   features", "best in the world".
6. **No totalizing claim.** State the scope and list the parts. Rejected: "from schema to deploy".
   Write: "back end, web, iOS, admin tool".
7. **No size statistics.** A count of commits, words or files says nothing about the work. Results
   stay. "more than ninety runway shows" stays, because a show is a result.
8. **Find the fact before writing** *(book)*. Read the site, the photographs and what clients said
   before the first sentence. No specimen yet.
9. **Measure the claim, then check the claim** *(book)*. Where a quantity word stands in for a
   number, get the number or cut the word. Then open the site and confirm each fact in the
   sentence. Every number needs a source someone can open. Rejected: "across many shows". Write:
   "across all their shows".
10. **A product does not act like a person.** A site, a page or a component is never the subject
    of a doing verb. Say what a person sees or does. Rejected: "a permission model that lets
    agencies share a show". Write: "under which agencies share a show".
11. **No clause that claims the result is good.** Say how the thing is made and stop. Rejected:
    "so the bend under a fish matches a real rod".
12. **No cute lines, no teasers.** A wink is a flourish, and a teaser withholds a fact. Rejected:
    "That is the whole toy." Poem asides are exempt; see `PRODUCT.md`.
13. **No pressure tactics** *(book)*. No invented deadline, no offer limited to flatter a group, no
    invented person signing the copy, no curiosity hook. Rejected: "good only for one week".
14. **No label for a state that will change.** The label goes stale. Rejected: a "Status: still
    being built" row on every item.

### Sentences and paragraphs

15. **No fragment as a label.** A verbless phrase welded to the end of a line reads as signage.
    Fold the fact into a sentence. Rejected: "...and check-in. Sole engineer." Poem lines are
    exempt; see `PRODUCT.md`.
16. **No stub for punch.** No trailing sentence under about nine words that exists to land a
    number. Fix emphasis in the layout. Julien ruled on 2026-12-15 that brand copy gets no
    exception. Rejected: "...an automated suite. Coverage went from zero to 85 percent."
17. **No three-beat sentence.** Three short clauses or three short sentences in a row is tagline
    rhythm. Rejected: "Draw a creature out of dots and springs. Give it muscles. Watch it walk."
18. **Vary sentence length.** Roughly 6 to 28 words with a median near 14. Uniform length is a
    tell. Rejected: five bullets of 17 words each.
19. **Two or three sentences to a paragraph** *(book)*. Split a longer paragraph where the subject
    changes. Rejected: the seven-sentence "Brand Personality" paragraph that `.impeccable.md` held.
20. **Prefer the short word** *(book)*. Names and the trade's own terms stay. The checker prints
    lowercase words of 13 letters or more as review lines.
21. **One technical term per clause.** No stack of appositives.
22. **Write the noun.** No "it" or "its" standing in for a thing. Rejected: "Three shows have run on
    it". Write: "a platform that has run three shows".
23. **Do not lean on "the".** Drop the article where speech would. Target under about one in
    eighty words.

### Each piece

24. **Say each fact once.** The title, the heading, the intro and the metadata do not repeat one
    sentence. Rejected: the print room card "the wearables", meta "shirts, hats, etc." and
    description "the photographs, printed on shirts and hats", three lines with one fact.
25. **Use the site's own words.** Text about the site uses the words the site shows.
26. **Each piece stands alone** *(book)*. A page, an email or a message makes sense to a reader who
    has seen nothing else. No specimen yet.
27. **Read each line aloud** *(book)*. When a person would not say a line that way, rewrite it.
    Rejected: "What sets off the charge". Write: "When you pay".
28. **Sweep the class.** When one line is flagged, name the class of fault and fix every member in
    the artifact. Rejected: patching the flagged line and leaving five more of the same class.
29. **The checker is the floor.** Run the checker before calling copy clean, then read the text
    against each rule here.

## Design and copy authority

`PRODUCT.md` and `DESIGN.md` are the single source for site copy and design. Read both before any
work on a page or on text a person reads. When sources disagree, those two files win over a
per-feature spec, and a per-feature spec wins over any tool's generic defaults.

## Where each rule is enforced

| Rule | Gate | Command |
| --- | --- | --- |
| Banned words and phrases, em dashes, double hyphens | `tools/copy-check/check.mjs` | `node tools/copy-check/check.mjs <files>` |
| Stubs, uniform sentence length, long paragraphs, long words | The checker's review lines | Same command; review lines never fail the run |
| Portfolio filler words | `tools/copy-check/house-words.json` | Read by the checker |
| Tokens only, one face, One Ground, Square, Flat, Floor, Rationed Accent | `tools/design-check/check.sh` | `tools/design-check/check.sh` |
| AA Floor, and every ratio `DESIGN.md` states | `src/design.test.js` | `CI=true npx react-scripts test --watchAll=false src/design.test.js` |

Rules with no gate: flourishes, contrast lines, metaphor, three-beat lines, claims a reader cannot
check, a product acting like a person, decorative text, "creative" as a singular noun, the claims
the site never makes, decoration that carries no reading, layout fixes over copy fixes, and the
reduced-motion version of each animation. Read the text and the pages against `PRODUCT.md` and
`DESIGN.md` for these.

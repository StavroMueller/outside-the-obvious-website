# Outside the Obvious website

The site of Julien Clifford, a fashion photographer in Houston: backstage and runway galleries,
photographs from the tall ship Elissa, three books, a print room and a merch shop. It is a
create-react-app site deployed to GitHub Pages on every push to `master`.

## Commands

```bash
npm ci                                   # install
npm start                                # dev server on port 3000
npm run build                            # production build into build/
node tools/copy-check/check.mjs <files>  # prose checker
tools/design-check/check.sh              # design gate
npm run check                            # prose checker, design gate and contrast test
```

## Rules

`CLAUDE.md` holds the writing rules, `PRODUCT.md` the voice and on-screen copy, and `DESIGN.md`
the design system. Read them before changing a page.

## Renaming the photos

Run this in a gallery folder to number its photographs 1.jpg, 2.jpg and so on:

`ls -v | cat -n | while read n f; do mv -n "$f" "$n.jpg"; done`

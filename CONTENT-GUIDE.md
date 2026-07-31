# Editing the site

Everything you can see on the page comes from **`data/profile.ts`**. You do not
need to open any other file to change the words.

## The one rule

Any string wrapped in square brackets is a placeholder:

```ts
location: "[Add current location, e.g. Eindhoven, the Netherlands]",
```

Placeholders render on the page with a visible tinted marker, and screen
readers announce them as unfinished. That is deliberate — nothing on this site
was invented, so anything not yet supplied is shown as missing rather than
filled with something plausible.

To complete one, replace the **whole** string including the brackets:

```ts
location: "Eindhoven, the Netherlands",
```

The marker disappears on its own. There is no other switch to flip.

## Editing safely

- Keep the quotation marks and the trailing comma.
- Use `’` or a typed `'` for apostrophes — both are fine.
- If a line contains a double quote, escape it: `\"like this\"`.
- Save, and the page in `npm run dev` reloads by itself.

---

## Section by section

### Identity — `person`

Name, professional title, location, education line, disciplines and the
earliest start date. `positioning` is written copy, not a quotation from you —
read it and change it if it does not sound like you.

### SEO — `site`

`site.url` must become the real domain before launch. It feeds the canonical
URL, the share card, the sitemap and robots.txt.

### Contact — `contact`

- `email` — until this is real, the mail links and the form's submit button
  stay switched off rather than pretending to work.
- `linkedin` — already set.
- `phone` — optional. Leave it as `""` and the contact grid shows your location
  in that slot instead.
- `cvUrl` — put the PDF in `public/` and point here, e.g. `"/casper-smits-cv.pdf"`.
  Until then the Download CV button is visibly inactive.

### Hero — `hero`

The headline is split in two so the second half can be set in the serif italic:
`headingLead` is the sans part, `headingAccent` the italic clause. Every section
heading works the same way. Keep the accent short — two or three words.

### Profile — `profile`

Three paragraphs. Add or remove entries in the array; the layout adapts.

### Interests — `interests`

Six entries. `connects` holds the ids of the fields each one overlaps with, and
that is the whole idea of the section — hovering a row underlines the fields it
runs into. Keep each list to two or three ids, and only use ids that exist:
`economics`, `sustainability`, `finance`, `technology`, `ai`, `environment`.

### Experience and education — `timeline`

Most recent first. `kind` is either `"education"` or `"work"` and sets the small
label above each entry. Add entries by copying the shape of an existing one.

Write the description in your own words rather than pasting LinkedIn: two
sentences on what you examined, contributed or learned. Avoid claiming a
quantified result you cannot evidence.

### Selected work — `projects`

Three empty shells, each with its questions written out. Fill them in, or set

```ts
export const projects: Project[] = [];
```

to remove the section from the page entirely until there is something real.
Suggested categories are listed in `projectCategoryIdeas` in the same file.

### Perspective — `perspective`

The statement and three principles. This is the section that tells a reader how
you think, so it is worth rewriting until it sounds like you rather than like a
consultancy.

### Where I hope to contribute — `looking`

Keep the list broad. It is meant to describe a direction, not to filter people
out — `looking.note` says so on the page.

### Contact — `contactSection`

Heading and introduction. The details grid and the form read from `contact`.

### Current thinking — `insights`

Hidden. When you have something real to publish, set `enabled: true` and add
entries. Do not add placeholder articles — an empty notes section says less
about you than no notes section at all.

### Images — `imagery`

Alternative text, caption and credit for each photograph. Alt text describes
what is in the picture for someone who cannot see it; the caption is the line
printed underneath. To add your portrait, put the file in `public/images` and
set `imagery.portrait.src` to `"/images/your-file.jpg"` — the marked
placeholder is replaced automatically.

To swap a photograph, drop the new file into `public/images`, update the path
in `data/images.ts`, and update the alt text and credit here.

---

## Things to check before launch

- [ ] No `[` remains anywhere on the rendered page.
- [ ] `site.url` is the real domain.
- [ ] The CV PDF opens, and it is the version you meant to publish.
- [ ] The email link opens a draft addressed to you.
- [ ] Every date, employer and qualification matches your CV exactly.
- [ ] `npm run build` finishes without errors.

## If you add analytics or a form backend later

`app/privacy/page.tsx` currently states, accurately, that the site sets no
cookies, runs no analytics and sends nothing anywhere. That page has to be
updated in the same change, or it becomes untrue.

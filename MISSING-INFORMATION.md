# What Casper still needs to supply

LinkedIn could not be read programmatically. `https://www.linkedin.com/in/casper-smits-3a4633208/`
returns **HTTP 999**, the status LinkedIn serves to automated requests, so no
profile data could be verified.

Nothing was filled in from guesswork. Every fact below is therefore a visible
placeholder on the page, and everything on the site that is *not* on this list
is written copy — positioning, section headings, interest descriptions,
principles — which you should read and change until it sounds like you.

All of it is edited in **`data/profile.ts`**.

---

## 1. Essential — the page is not ready to publish without these

| Field in `profile.ts` | What is needed |
| --- | --- |
| `contact.email` | Your email address. Until it is set, the mail links, the primary "Contact Casper" button and the form's submit button are all switched off. |
| `person.education` | Degree and university, as one line for the fact row. |
| `person.location` | Current location, e.g. "Eindhoven, the Netherlands". |
| `person.availableFrom` | Earliest start date, or "Available immediately". |
| `site.url` | The real domain. Wrong here means wrong canonical URL, share card, sitemap and robots.txt. |
| `timeline[]` | Every entry: degree or role, institution or employer, dates, a two-sentence description, and two or three themes. |

## 2. Strongly recommended

| Field | What is needed |
| --- | --- |
| `contact.cvUrl` | The CV as a PDF in `public/`, then the path here. The Download CV button stays inactive until then. |
| `imagery.portrait.src` | A photograph of you. No stand-in face was used — the slot currently states that a portrait is missing. See `IMAGE-BRIEF.md` for what works. |
| `projects[]` | Up to three real projects: title, context, central question, your role, approach, result or learning, fields. Or set `projects` to `[]` to hide the section until you have them. |

## 3. Optional

| Field | Note |
| --- | --- |
| `contact.phone` | Leave as `""` and the contact grid shows your location in that slot instead. |
| `person.languages` | Currently placeholders and **not rendered anywhere**. Either fill them in and add them to the profile fact row, or delete the field. |
| `insights` | Hidden. Turn on only when you have something real to publish. |

---

## Decisions worth making yourself

**The positioning line.** "Turning complex economic, technological and
environmental questions into clear, workable business decisions." This is
written copy, used as positioning. It is not presented anywhere as a quotation
from you, but you should still be comfortable standing behind it.

**The profile paragraphs.** They say you are early in your career and
comfortable saying so. That is an honest position that works well with
recruiters, but it is a claim about you, so check that you agree with it.

**The interests cross-references.** `connects` in each interest decides which
fields are shown as overlapping. They are a judgement, not a fact — adjust them
to match how you actually see the relationships.

**Structured data.** `app/layout.tsx` publishes only your name, job title, site
URL and LinkedIn profile as machine-readable data. No employer or qualification
is asserted, because none was verified. Once the timeline is real, `alumniOf`
and `worksFor` can be added there.

---

## Not verifiable, so deliberately absent

None of the following appears anywhere on the site, and none should be added
without a source:

- numerical achievements or percentages
- company names, job titles and employment dates
- degrees, grades and graduation dates
- certifications, awards and recommendations
- named technical skills or tools
- languages and proficiency levels

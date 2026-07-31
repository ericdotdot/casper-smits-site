# Photographs

The site uses two photographs and one empty portrait slot. That is deliberate:
each image has to carry an argument, and a third decorative one would only
dilute the two that do.

---

## What is currently in use

| File | Where | Why it is there | Source |
| --- | --- | --- | --- |
| `public/images/hero-wind-ridge.jpg` | Hero, right column, bleeding to the viewport edge | A gravel road crossing open upland towards a ridge of turbines. Infrastructure and landscape in one frame, warm enough to sit against the off-white background without fighting it. | Pexels — [photo 18829033](https://www.pexels.com/photo/18829033/) |
| `public/images/valley-mist.jpg` | Full-width band above the Perspective section | A wooded valley at sunrise with cultivated land at its edge — an economy and the system it depends on, in the same picture. | Pexels — [photo 37969396](https://www.pexels.com/photo/37969396/) |

Both are under the [Pexels licence](https://www.pexels.com/license/): free for
commercial and personal use, no attribution required. The credits are recorded
in `data/profile.ts` under `imagery` anyway, so the provenance stays traceable.

Alt text and captions live beside them in the same place. If you swap a file,
change the alt text with it — it describes what is in the picture, so it stops
being true the moment the picture changes.

---

## The portrait

**Do not use a generated or stock face.** The slot in the Profile section
currently states that a photograph is missing, which is honest and looks
intentional. A stand-in portrait would not be.

What works for this page:

- Daylight, preferably window light or overcast — no on-camera flash.
- Plain, quiet background: a wall, a window, a street out of focus.
- Head and shoulders, or head to mid-chest. Look at the camera.
- What you would actually wear to an interview in this field.
- Neutral or slightly muted colours; anything saturated will fight the palette.
- Portrait orientation, at least 1200px on the short edge.
- One frame, no filters, no heavy retouching.

To add it: put the file in `public/images`, then set
`imagery.portrait.src` in `data/profile.ts` to `"/images/your-file.jpg"`.

---

## If you want more photographs later

Only add one if it makes an argument the words cannot. Themes that suit this
site, roughly in order of usefulness:

1. **Grid or substation infrastructure in ordinary landscape** — energy as
   something built, not something abstract.
2. **Contemporary European civic or office architecture, exterior, overcast** —
   institutions where these decisions are actually taken.
3. **A working desk with real documents, charts or a screen, shot from the
   side** — analysis as work. Never a stock "team high-fives at a whiteboard".
4. **Port, freight or logistics infrastructure** — trade and material flows.
5. **Farmland meeting a town edge, shot flat and wide** — land use as an
   economic question.

What to avoid: glowing circuit boards, holograms, robots, brains made of light,
lens flare, people pointing at bar charts, anything with legible fake text.

Sources: [Unsplash](https://unsplash.com), [Pexels](https://www.pexels.com),
[Wikimedia Commons](https://commons.wikimedia.org) (check the licence per file).

---

## Prompts, if images are generated instead

Use these only for the editorial images — never for the portrait. Each is
written to read as a photograph rather than a render: real lens behaviour,
overcast or low-angle daylight, no invented text or logos.

**1. Energy infrastructure in landscape**

> Documentary landscape photograph of an electricity substation and pylon line
> at the edge of farmland, northern European autumn, flat overcast light, shot
> on a 50mm lens at f/8, natural muted colour, slight haze, no people, no text
> or signage, horizon level, generous sky, editorial reportage style.

**2. Civic architecture**

> Architectural photograph of a contemporary European institutional building in
> pale concrete and glass, exterior, seen from across an empty public square,
> overcast morning light, straight-on perspective with vertical lines corrected,
> 35mm lens, restrained neutral colour palette, no visible branding or text,
> quiet and formal.

**3. Analysis as work**

> Photograph of a wooden desk from a low side angle: printed charts, a notebook
> with handwriting too small to read, a pen, a cooling cup of coffee, a laptop
> turned away from the camera, daylight from a window on the left, shallow depth
> of field, natural colour, no faces, no readable text, no branding.

**4. Land use at a town edge**

> Wide documentary photograph of cultivated fields meeting the edge of a small
> European town, low afternoon sun, taken from slightly elevated ground, 35mm
> lens, natural colour with warm dry grass and muted greens, no people, no text,
> calm and even composition.

After generating: check hands, faces, signage and any repeating structure for
artefacts, and discard anything with garbled text. Write real alt text for
whatever you keep, and record in `imagery` that the image was generated.

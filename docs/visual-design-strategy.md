# Visual design strategy

Step 2 for Fathima Balika Muslim Maha Vidyalaya. Direction only. No components, pages, or motion were built.

Confirmed direction, kept from the project plan:

- Premium and elegant.
- Top information bar plus sticky main navigation.
- Homepage story: school-building hero and welcome, then the rest of the school. The hero stays.
- Advanced, restrained motion.
- Colours below.
- English, Sinhala, and Tamil.

Words marked **Sample** are stand-ins. They are not the school motto, history, or welcome. Replace them.

## Brand personality

Keywords: calm, official, spacious, photographic, precise.

The page should feel like a school publication. Ivory space, a maroon name, a green used with care, and gold only as a thin accent. One strong photograph is worth more than a grid of identical cards.

## Colour

| Role | Name | Hex |
|---|---|---|
| Primary | Deep maroon | `#641E32` |
| Secondary | Forest green | `#174B38` |
| Background | Warm ivory | `#F7F4ED` |
| Accent | Soft gold | `#C5A15A` |
| Ink, if maroon is too heavy for long text | Near-black maroon | `#2A1218` |

Contrast was calculated on 31 October 2026 with the WCAG 2.2 relative-luminance formula. “AA normal” means at least 4.5:1. “AA large” means at least 3:1 and under 4.5:1. This is arithmetic on the hex values, not a test of a built page.

| Pair | Ratio | Result for text |
|---|---:|---|
| Maroon `#641E32` on ivory `#F7F4ED` | 10.78 | AA normal |
| Green `#174B38` on ivory | 9.10 | AA normal |
| Ivory on maroon | 10.78 | AA normal |
| Ivory on green | 9.10 | AA normal |
| White on maroon | 11.84 | AA normal |
| White on green | 10.00 | AA normal |
| Ink `#2A1218` on ivory | 15.96 | AA normal |
| Gold `#C5A15A` on ivory | 2.22 | Fails AA, including large text |
| Gold on maroon | 4.86 | AA normal |
| Gold on green | 4.10 | AA large only |

Usage:

- Page background is ivory. Body text is maroon or the darker ink. Both clear AA on ivory.
- Green is for secondary headings, links that are not the main button, and small section labels.
- Gold is a hairline, a divider, or text that sits on maroon. Gold text on ivory fails contrast, so it is not used for names, notices, or small labels on the ivory background.
- Gold icon on ivory also fails the 3:1 figure for meaningful graphics (2.22 is below 3). Icons on ivory are maroon or green.
- Maroon fills the top bar or a single band. It does not become the background of every section.
- Focus rings are a 2px maroon or green outline on ivory, with a gap so the ring is visible on both colours. The exact token waits for Step 4.

The crest file is still missing. These hex values came from the planning decision. When the file arrives, compare them with the crest and adjust only with approval.

## Typography

### What was verified

Checked on 31 October 2026:

- [Noto Sans Sinhala](https://fonts.google.com/noto/specimen/Noto+Sans+Sinhala) is a sans for Sinhala. The Google Fonts page says it covers Sinhala, Basic Latin, and General Punctuation, and that Sinhala needs complex-script shaping.
- [Noto Serif Sinhala](https://notofonts.github.io/noto-docs/specimen/NotoSerifSinhala/) is the serif counterpart. The Noto specimen says the same three Unicode blocks. A third-party page claimed a larger glyph count. That larger count was not verified in the font file, so it is not used here.
- [Noto Sans Tamil](https://fonts.google.com/noto/specimen/Noto+Sans+Tamil) and [Noto Serif Tamil](https://fonts.google.com/noto/specimen/Noto+Serif+Tamil) are the Tamil pair. The Tamil sans page shows a multi-weight family. The OFL text for Noto Sans Tamil was seen at the Google Fonts repository: SIL Open Font License 1.1.
- Sinhala and Tamil are not in one font file. A Latin-only family cannot carry the other two scripts.

### Recommendation

Use the Noto set, because the scripts match and the license is OFL 1.1, which allows use on a website when the license notice is kept.

| Script | Headings | Text and interface |
|---|---|---|
| English | Noto Serif | Noto Sans |
| Sinhala | Noto Serif Sinhala | Noto Sans Sinhala |
| Tamil | Noto Serif Tamil | Noto Sans Tamil |

Noto Serif and Noto Sans for English are the Latin members of the same family. Step 4 should confirm the exact Latin files before they are loaded. This step did not open a separate Latin specimen page.

Load only the weights the pages use: regular and semibold. More weights wait until a screen needs them. `font-display: swap` so the text appears before the font finishes. Sinhala and Tamil files are larger than a basic Latin file, so they load with the language the visitor is actually reading.

The browser can fall through a stack when a glyph is missing: Latin serif, then Sinhala serif, then Tamil serif. A whole page still uses one language. The stack is only a safety net for a name or a numeral.

On a phone, body text stays at least 18px for Sinhala and Tamil. Those scripts need more height than Latin at the same pixel size. Line length stays near 65–75 characters in English, and a similar measure in the other scripts. Headings can be larger. They do not shrink into the gold-on-ivory failure above.

Italic is unreliable for Sinhala. Emphasis uses weight, not italic, in all three languages.

## Icon, surface, and grid

- Icons are simple strokes, 1.5px, maroon or green on ivory. They label a notice, a date, a place, or a download. They are not decoration in every corner.
- Cards are rare. A notice is a row: title, date, languages, file facts. A news story can be a row with one image. A gallery is the place for a real image grid.
- Borders are 1px, maroon or green at low emphasis. Shadows stay soft and short. Gold is the occasional rule between the school name and the section title.
- Desktop content width is about 1120–1200px, with a 12-column grid and 24px gutters. Text columns are narrower than the full width.
- Section padding is large on desktop and still generous on a phone. The first screen keeps the notice strip on screen with the hero.
- Touch targets are at least 44px by 44px.

## Photography

Real school photographs come first. Until a file exists, the frame is empty and labelled **Sample photograph frame**. No stock photo of another school, and no invented crest.

| Frame | Shape | Notes |
|---|---|---|
| Hero | Wide, about 16:9, taller on a phone if the building needs it | Building exterior. The welcome sits on ivory beside or below the photo, not as gold text across a busy sky |
| Section images | 4:3 or 3:2 | One image per band |
| Gallery | Consistent inside one album | Captions in the active language |
| Principal portrait | 4:5 | Only after approval |
| Crest | As supplied | Slot stays a text lockup until the file and permission exist |

Export guidance for later: WebP where possible, hero long edge around 2000px, no camera-original multi-megabyte files. People who can be identified wait for the school’s permission rule.

## Navigation

### Top information bar

A short maroon bar. Ivory text.

Left, when the school has approved them: locality or “Official school website”. Contact numbers stay out until they are confirmed.

Right: language control, written as **English**, **සිංහල**, **தமிழ்**. The current language is indicated, not only by colour. Gold is not the only cue.

If a current official notice exists, one line of it sits in this bar or in the strip under the menu: title, date, and “Read notice”. The line is ivory on maroon, which passes contrast. It links to that notice.

### Sticky main navigation

Ivory bar, school name in maroon, sticky after scroll. Logo slot is the name until the crest file exists.

Desktop links:

**Home · About · Academics · Student Life · News & Notices · Gallery · Contact**

About opens a short panel: School profile, History, Vision and mission, Principal’s message. Student Life opens: Sports, Clubs, Achievements. News & Notices opens: News, Notices, Downloads, Archive. Events and the Old Girls’ Association are inside their sections, not extra top-level names.

The current page is shown with weight and an underline in maroon or green, plus visually hidden text if needed for assistive tech. Step 4 writes the exact component.

Search is a button labelled **Search** that opens a field. It is not an icon alone.

### Phone

The same top bar remains, with the language names and the current-notice line. The section links move into a menu button labelled **Menu**, with a visible close control. News & Notices is near the top of that menu, directly under Home. The menu traps focus while open and can be closed with Escape. That behaviour is specified here and built later.

There is no Login item. A footer line can say **Staff** and go to the admin address. Reaching that address is not security.

## Homepage, band by band

The order is the confirmed story. The notice line in the top bar is how an urgent notice stays available while the hero remains.

### 1. Top information bar

- Purpose: language, and today’s notice.
- Content: language names. Notice title only when one is published. Contact only when approved.
- Layout: one line on desktop. On a phone, language and the notice can wrap to two lines. They stay at the top.
- Interaction: language switch and one notice link.
- Mobile: no hover. Full words, not flags alone.
- Assets: none.
- Also on inner pages: yes. The notice line is global while that notice is current.

### 2. Sticky navigation

- Purpose: the seven sections.
- Layout: name at the left, links at the right, search at the end.
- Mobile: Menu button.
- Assets: crest later. **Sample** lockup text: “Fathima Balika Muslim Maha Vidyalaya”.

### 3. Hero and welcome

- Purpose: show the school and say who the site is.
- Content: building photograph. Heading is the public name. Subline is **Sample**, to replace: “Welcome. School notices and information for students, parents, and the public.”
- Layout: photograph and text side by side on a wide screen, about 60/40. On a phone, photograph first, text immediately under it. The notice strip from the top bar is still on screen when the hero starts.
- Interaction: a text link, “Notices”, to the notices list. No autoplay video.
- Assets: building photo, pending. Frame is labelled sample.
- This band is homepage only.

### 4. Short introduction

- Purpose: one paragraph of who the school is.
- Content: `[Pending official confirmation]`.
- Layout: a narrow text column on ivory, no card.
- Mobile: same column, full width with page margins.
- Assets: none until the school writes the paragraph.

### 5. Identity and values

- Purpose: motto, values, and character, only from approved text.
- Content: heading “School identity”. Body stays pending. Islamic values appear here only after the school approves the sentences.
- Layout: a quiet band, green used as a small label, not a full green page.
- If the approved text is still empty at launch, this band is omitted. An empty heading is not shown.

### 6. Highlights

- Purpose: a few confirmed facts.
- Content: only numbers and labels the school has approved. Otherwise the band is omitted. No animated “1+”.
- Layout: up to three figures in a row, the number in maroon, the label in ink.
- Interaction: count-up only if the final number is already in the HTML and the visitor has not asked for reduced motion.

### 7. News and notices

- Purpose: the working part of the homepage.
- Content: up to three current notices and up to three news items. Each row: title, date, language or languages actually published.
- Layout: notices as rows. News as rows with an optional image.
- Interaction: the row links to the item.
- Mobile: rows stack. The date stays visible.
- Empty: **Sample** sentence, safe to keep as interface copy because it states an absence: “There is no current notice. The archive and the school contact details are linked below.” Do not insert a fake notice to fill the space.
- Full lists live on News & Notices.

### 8. Upcoming events

- Purpose: the next dated school events.
- Content: title, date, place. Up to three.
- Empty: “There are no upcoming events listed.” Link to the calendar page.
- Past events stay off this band.

### 9. Academics and student life

- Purpose: two ways in, not the whole handbook.
- Layout: two text columns on desktop, stacked on a phone. Each has a heading, two lines, and a text link.
- Content: `[Pending official confirmation]` until grades, mediums, and activities are approved.

### 10. Sports, clubs, and activities

- Purpose: show that the school has a life beyond the notice board.
- Layout: a short list of approved names. Photographs only when rights are clear.
- This can later fold into the Student Life page. On the homepage it stays short.

### 11. Gallery

- Purpose: a few approved pictures.
- Layout: up to four images, one caption language.
- Empty: the band is omitted. A row of grey boxes is not published.

### 12. Community and Old Girls’ Association

- Purpose: a path for past pupils and school development.
- Content: one paragraph, pending, and a link to the community page.
- Homepage length: short. The directory and history of the association live on their page.

### 13. Downloads

- Purpose: circulars a parent needs.
- Layout: three rows maximum. Each row shows title, date, language, file type, and size.
- Empty: omit the band and keep the Downloads link in the menu.

### 14. Contact

- Purpose: how to reach the school and where it is.
- Content: address, phone, email, and a map only after the school approves the public details. Until then, the heading and `[Pending official confirmation]`.
- A map embed is a later privacy decision. Step 3 can choose whether a static map image is enough.

### 15. Footer

- Purpose: legal name, languages, search, privacy, sitemap, staff entry.
- The registered name, CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya, appears here in full.
- Ivory on a maroon band, which passes contrast.

## Motion

Each pattern needs a reason. If it delays the notice or the school name, it does not ship.

| Pattern | Purpose | Restraint |
|---|---|---|
| Hero | The photograph fades and rises slightly as the page opens | Under half a second. The heading is readable immediately. On a phone, the photograph can simply be there |
| Sections | Bands ease in as they enter the viewport | Opacity and a short move. Once. No pin, no scroll hijacking |
| Notice strip | No motion | A current notice is information, not an effect |
| Navigation | The ivory bar gains a hairline after scroll | No colour animation that reduces contrast |
| News images | A slight scale on hover, desktop only | No hover dependency. Phones do not use hover |
| Gallery | Next image by control, not by a timer | A timed slideshow waits. If one is added later, it pauses and has visible controls |
| Statistics | Count toward the real number | Skip the count when reduced motion is on, and when the number is unconfirmed |
| Page change | A short fade between public pages | The new page’s title is available at once. No loading curtain over the content |
| Loading | A small maroon rule if a page is slow | The school name remains on screen |

`prefers-reduced-motion` turns these into instant changes. Continuous motion is not used. Gold does not pulse. The menu, search, and forms work by keyboard throughout.

## Responsive behaviour

- The notice line and the language names are in the first screen on a phone.
- The hero may be tall. It does not push the notice off the top, because the notice is in the top bar.
- Tables of downloads become rows, not sideways scrolling tables.
- Sinhala and Tamil headings wrap. The layout does not assume English word lengths. Buttons grow in height instead of shrinking the type.
- The sticky bar is one height. It does not cover the notice the visitor is trying to read. Inner pages leave clear space under the bar.

## Accessibility and performance

Target: WCAG 2.2 AA when the site is built. This document does not claim the future site already meets it.

- One heading order per page. The school name is not a skipped level.
- Focus is visible on ivory, maroon, and green.
- Language of the page is set in the document, and a passage in another language is marked only when a proper name requires it.
- The language control is a real control with an accessible name, not a row of unlabelled flags.
- Search has a label. Results announce how many items returned.
- Document links include type and size in the link text.
- Photographs have alt text in the active language. Decorative frames that are empty samples are hidden from assistive tech or labelled as sample.
- Contrast pairs above are the allowed text pairs.
- Keyboard path: top bar, menu, search, hero link, notices, footer.
- Performance: one hero image, compressed, no video on the first release, limited font weights, motion that uses transform and opacity.

## Risks

- Gold on ivory looks rich and fails contrast. The rule above is the guard.
- A tall hero can hide notices if the notice lives only under the photograph. The top bar prevents that.
- Sample sentences can be mistaken for official text. They stay labelled **Sample** until replaced.
- A crest drawn to “fill the slot” would invent a school mark. The slot stays typographic.

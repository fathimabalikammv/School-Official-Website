# Design system

Step 4 for Fathima Balika Muslim Maha Vidyalaya. Tokens, type, components, and motion rules. No pages, packages, or components were built.

This turns `docs/visual-design-strategy.md` into values a later build can follow. The menu, colours, and hero stay as already decided. Sample sentences stay samples.

## 1. Foundations

The page is a school publication: ivory ground, maroon name, green used in small doses, gold only as a thin line. Rows carry notices. Cards are rare. One real photograph is enough.

Breakpoints:

| Name | Width | Behaviour |
|---|---|---|
| Phone | under 720px | One column. Menu button. Hero photo above the welcome |
| Tablet | 720px to 1099px | One column still, with wider margins. Menu button remains |
| Desk | 1100px and up | 12 columns, 24px gutters, content width 1160px |

Page margin is 20px on a phone and 32px from tablet up. Text columns use a measure of about 68 characters, narrower than the full content width.

Spacing scale, in pixels: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section bands use 64px of vertical space on a phone and 96px on a desk. Touch targets are at least 44 by 44.

Corners stay at 2px. Rows and the hero frame are square. Shadows are one soft shadow on the open search panel and the phone menu only: a short drop, no glow.

Borders are 1px. On ivory they use maroon at low emphasis. The token for that line is maroon mixed to about 20% strength on ivory, so it is visible without looking like a grid of boxes. Gold lines are 1px and at most 48px long, used under a section title, never as text.

### Colour tokens

| Token | Hex | Use |
|---|---|---|
| `maroon` | `#641E32` | Name, top bar, footer, primary button, headings if the passage is short |
| `green` | `#174B38` | Secondary labels, text links, current-section underline alternative |
| `ivory` | `#F7F4ED` | Page background, text on maroon |
| `gold` | `#C5A15A` | Hairline on maroon, or a short rule. Not type on ivory |
| `ink` | `#2A1218` | Long reading text |
| `line` | maroon at low emphasis | Row separators and field borders |

Allowed text pairs are the ones already calculated in the visual strategy. In short: maroon, green, ink, and ivory may carry words in the pairs that pass AA. Gold on ivory fails, including large type, so gold is never a label, a notice title, or an icon that carries meaning on ivory. Gold on maroon passes for normal text and may be a short rule or a line of text inside the maroon bar. Gold on green is large text only, and this system does not use that pair.

Focus is a 2px solid `maroon` outline, offset by 2px, on ivory. On maroon (top bar, footer, primary button) the outline is `ivory`. The ring is always drawn. Colour of the control is not the only focus cue.

### Type

Checked on 31 October 2026.

[Noto Serif](https://fonts.google.com/specimen/Noto+Serif) is described on Google Fonts as the Latin, Cyrillic, and Greek serif meant to sit with the other Noto Serif families. The specimen lists Regular 400 and SemiBold 600.

[Noto Sans](https://fonts.google.com/specimen/Noto+Sans) is described the same way for the sans. The specimen lists Regular 400 and SemiBold 600.

Sinhala and Tamil files stay the ones named in the visual strategy: Noto Serif Sinhala, Noto Sans Sinhala, Noto Serif Tamil, Noto Sans Tamil. The license text for Noto Sans Tamil was already seen in Step 2 (SIL Open Font License 1.1). The Latin specimen pages did not include the license wording. When the files are added, keep the license that ships with them.

Load only 400 and 600, and only for the language of the page. `font-display: swap`. Italic is not loaded. Emphasis is semibold in every language.

Stacks:

- English headings: `"Noto Serif", "Noto Serif Sinhala", "Noto Serif Tamil", serif`
- English interface and body: `"Noto Sans", "Noto Sans Sinhala", "Noto Sans Tamil", sans-serif`
- A Sinhala page sets the Sinhala family first. A Tamil page sets the Tamil family first. The rest of the stack is only a fallback for a numeral or a name.

| Style | Desk | Phone | Weight | Notes |
|---|---|---|---|---|
| Display | 56px / 1.15 | 36px / 1.2 | 600 serif | School name in the hero. Wraps |
| Title | 40px / 1.2 | 30px / 1.25 | 600 serif | Page title |
| Heading | 28px / 1.3 | 24px / 1.3 | 600 serif | Section |
| Body | 18px / 1.6 | 18px / 1.65 | 400 sans | Sinhala and Tamil stay at 18px or larger |
| Small | 15px / 1.5 | 15px / 1.5 | 400 sans | Dates, file facts. Not below 15px |
| Label | 13px / 1.4 | 13px / 1.4 | 600 sans | Green eyebrow. Letterspacing only on English, and only slight |

The hero subline uses Body, not Display. Buttons use Small or Body at semibold, and they grow in height when the label wraps. They do not shrink the type.

## 2. Components

Each control has a visible name. Icons do not replace words. Stroke icons, when used, are 1.5px, maroon or green on ivory, ivory on maroon.

### Skip link

First focusable control. “Skip to content”. Visually hidden until focused, then ivory text on maroon.

### Top bar

Maroon band, ivory text, full width, not sticky by itself. The sticky piece is the main navigation under it.

Left: “Official school website” until the school approves a place name. No telephone until a number is approved.

Right: the language switch.

If a notice is current, a second line in the same maroon band shows the title, the date, and the words “Read notice”. That line does not move, fade, or scroll on its own. On a phone it wraps. It stays in the first screen.

### Language switch

Three text buttons: English, සිංහල, தமிழ். They are a group labelled “Language”. The active one is semibold, underlined, and marked current for assistive tech. The others are ivory at full strength, not dimmed below contrast. Gold is not the current-language cue.

### Main navigation

Ivory bar under the top bar. It sticks. A 1px `line` appears on its bottom edge after the page has scrolled. The bar does not change to maroon.

Left: the public English name, maroon, semibold, linking home. This is text until a crest file and permission exist. The image, when it exists, has an empty alt because the name remains beside it as text.

Desk links, in order: Home, About, Academics, Student Life, News & Notices, Gallery, Contact. Search is a button at the end, with the visible word “Search”.

Current page: semibold plus a 2px maroon underline, and the hidden word “Current”. The underline is green if the link already sits on a maroon surface. In this bar the surface is ivory, so the underline is maroon.

About, Student Life, and News & Notices open a panel of text links. The panel is ivory with a `line` border. Escape closes it and returns focus to the parent. Arrow keys move inside it.

Phone: those links go into a button labelled “Menu”. The open state is labelled “Close”. News & Notices is the second item, under Home. The panel covers the page below the bars, traps focus, and closes with Escape or Close. The top bar, including the notice line, stays visible above the panel.

### Buttons and links

| Kind | Look | Use |
|---|---|---|
| Primary | Ivory text on maroon, padding 12px by 20px | One main action in a form |
| Quiet | Green text, semibold, underlined when focused or hovered | “Notices”, “Read notice”, section links |
| Menu | Ivory or maroon text, 44px tall | Top bar and phone menu |

Hover on a desk darkens the maroon button slightly toward `ink`. It does not move the button. There is no hover style required on a phone.

### Search

“Search” opens a field with the visible label “Search the site”. The field is ivory, text is ink, border is `line`, focus uses the maroon ring. Submitting goes to `/:locale/search?q=`. Results start with a count: “3 results” or “No results”. Each row shows title, type, date, and language.

### Hero

Desk: photograph about 60% of the width, text about 40%, aligned to the top. Phone: photograph first, text directly under it. The welcome is on ivory, not set in gold across the picture.

The photograph is 16:9. Until a school file exists, the frame is a `line` box with the words “Sample photograph frame” in Small ink text. That frame is hidden from assistive tech, or exposed as sample text, so it is not announced as the school building.

Heading: public name, Display. Subline, sample, Body: “Welcome. School notices and information for students, parents, and the public.” Link: quiet link “Notices”.

### Section heading

Green label in Label style, then a serif heading, then an optional gold rule 48px wide. The gold rule is decorative and hidden from assistive tech.

### Notice row, event row, download row

A full-width row, not a card. Padding 16px vertical. A 1px `line` under the row. The whole row is one link, except a download row, which is a link whose text includes the file facts.

A notice row shows: title (Body semibold, ink), date (Small), and the languages actually published (Small), for example “English” or “English · සිංහල”.

An event row shows title, date, and place.

A download row shows title, date, language, type, and size inside the link text: “Circular title, 31 October 2026, English, PDF, 240 KB”.

### News row

The same row, with an optional image at 4:3 on the desk, at most 240px wide. On a phone the image sits above the title. If there is no image, the row is text only. No grey placeholder.

### Language gap

When the switcher lands on a missing translation, a short band on ivory says the page is not available in that language and offers the published ones. The English sample is in the information architecture. Sinhala and Tamil versions of that sentence are written by a person before those locales are offered. The band does not repeat the other language’s article as if it were a translation.

### Empty state

One sentence and a quiet link. “There is no current notice.” “There are no upcoming events listed.” No illustration, no sample notice, no card.

### Highlights

Up to three figures. The number is Heading, maroon, and is present in the HTML on first paint. The label is Small, ink, under it. If the school has not published a figure, the band is absent.

### Paths

Academics and student life on the home page are two text columns (stacked on a phone): a heading, two lines, a quiet link. They are not equal cards with icons.

### Gallery tile

Image with a caption in Small under it, in the active language. Up to four on the home page. An empty gallery band is omitted.

### Footer

Maroon band, ivory text, in this order:

1. Registered name: CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya
2. Public name
3. Quiet ivory links: Privacy, Sitemap
4. Language names, same behaviour as the top switch
5. “Staff”, linking to `/admin`

Ivory on maroon passes contrast. The Staff link is ordinary text, not a secret control.

### Fields

Label above the field, ink, Small semibold. The input is 48px tall, ivory, ink text, `line` border, maroon focus ring. Errors are a sentence under the field in maroon, not colour alone. The inquiry form asks for name, email, and message. It does not ask for a file.

### Admin, same materials

The admin uses these tokens at a tighter rhythm: 16px between rows, English chrome, the three language boxes stacked. Each box shows its status in words: Draft, Published, Unpublished, Withdrawn, or Missing. Missing is ink text, not a colour dot. Published may use green text. Withdrawn may use maroon text. The word is always present.

Primary button publishes the open language only. A second quiet control saves a draft. Preview is a quiet link and shows that language only.

## 3. Motion

Motion explains a change. It does not delay the school name or the current notice. Properties are opacity and transform only. There is no scroll hijacking, no pinned section, and no looping animation. Gold does not pulse.

| Token | Value |
|---|---|
| Distance | 12px |
| Short | 180ms |
| Settle | 400ms |
| Ease | ease-out, a curve that finishes calmly |

| Element | Motion | Reduced motion and phones |
|---|---|---|
| Hero photograph, desk | Opacity 0 to 1 and 12px upward, 400ms, on load | Phone: the photo is simply present. Reduced motion: present immediately. The heading is never delayed |
| Section bands | Once, as they enter, opacity and 12px, 400ms | Reduced motion: no movement. The top-bar notice is never in this group |
| Notice line | None | None |
| Navigation bar | The hairline appears after scroll. No colour fade | Instant |
| News image, desk hover | Scale to 1.03 in 180ms | No hover effect on a phone |
| Gallery | Changes only when a control is used | No autoplay |
| Highlight number | Counts to the number already in the HTML, within 400ms | Reduced motion, and any missing figure: show the final number or omit the band |
| Page change | Content opacity settles in 180ms. The new title is in the page at once | No full-screen curtain |
| Slow load | A 2px maroon rule at the top of the content. The school name stays | The rule does not block the page |

`prefers-reduced-motion: reduce` sets every duration to 0 and every transform to none.

## 4. What the build must not add

- A second palette, a dark theme, or a colourful template
- Gold labels on ivory
- Flags instead of language names
- A public Login item in the menu
- Placeholder notices, grey image boxes, or a drawn crest
- A video hero, a 3D scene, or a slider that moves by itself
- Italic Sinhala, or type under 15px

## 5. Hand-off

Step 5 is still the database rules. Step 6 builds these components on the public routes. Step 9 may tune the motion timings. It should not add patterns that this list leaves out.

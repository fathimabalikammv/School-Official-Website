# Fathima Balika Muslim Maha Vidyalaya — Official Website Plan

Saved before any design research, architecture work, or code.

Source of decisions: the planning conversation at [School Website Research](https://chatgpt.com/share/6ae58b27-3900-83e8-b25e-f9a543241e1a), reviewed in full on 31 October 2026.

This document is the working plan for the project. Later steps should follow it and update it when a decision changes. Nothing in this file invents school facts. Unverified details stay marked **Pending official confirmation**.

Refined on 31 October 2026 after review. Section 2 decisions are unchanged. New rules are labelled **requirement** or **recommendation**. A recommendation is not a decision until the school or the developer confirms it.

---

## 1. What this website is

An official public website for the school. It is a trusted information hub for students, parents, teachers, past pupils, and the public. It is not a student information system.

| Item | Decision |
|---|---|
| Public display name | Fathima Balika Muslim Maha Vidyalaya |
| Official registered name | CP/Denu/Udunuwara Fathima Balika Muslim Maha Vidyalaya |
| Primary goal | Official, professional, long-term school presence |
| Who manages content | One Management IT staff member |
| Technical owner | Developer (super admin) |
| Everyone else | Public viewers. No login |
| Budget preference | Moderate. Start on free hosting. Pay for the `.lk` domain |
| Launch standard | Accurate, approved content. Speed of launch does not override school approval |

### Success

The project is successful when:

- The school has an approved official site under a school-controlled `.lk` domain.
- Visitors can find notices, school information, and contact details on a phone.
- The IT staff member can publish news, notices, events, gallery items, and pages without a developer.
- English, Sinhala, and Tamil are supported, with English as the first-visit language.
- Student privacy is handled before any identifiable student photo is published.
- The school controls the domain and the important accounts.
- There is a backup and a written way for staff to publish and withdraw content.

---

## 2. Confirmed decisions

These are locked unless the school or the developer changes them in writing.

### Identity and audience

- Premium official school website. Elegant, trustworthy, modern. Not a colourful template and not a dark cinematic site.
- Audience: all school stakeholders and the public.
- Islamic values and school identity: yes, and only with officially approved wording.
- Motto, history, vision, mission, and similar identity text stay editable until the school confirms them.

### Languages

- English, Sinhala, and Tamil.
- English opens on the first visit.
- A visible language switcher.
- Remember the visitor’s language choice after they change it.
- Do not silently mix languages on one page.
- If a notice exists in only one language, say so.
- Machine translation is not enough for official notices. A competent person reviews each language version.

### Multilingual content management (requirement)

The three languages stay as decided above. This is how staff handle them. The screen should stay simple enough for one non-technical content manager: one item, three language boxes, each box saved on its own.

- Related translations belong to one content item (a translation group). News, notices, events, pages, gallery albums, and downloads work this way.
- Each language version has its own text and its own file where a file is needed, its own draft or published status, and its own publication date where a date applies.
- Missing translations are shown as missing. They are not filled by copying another language.
- Publishing an approved English version does not publish Sinhala or Tamil, and does not tell visitors those versions exist.
- A public notice shows which languages it is actually available in.
- The language switcher opens the same page or the same item when that translation exists. If it does not, the visitor gets a clear fallback: a short explanation, and a link to a language that does exist or back to the list. The other language’s text is not presented as a translation.
- Staff can edit, preview, correct, and publish one language at a time. Preview is that language only.
- Machine translation may help a private draft. It must not automatically become the official published translation. A person reviews it first.

### Brand colours

Taken from the school logo direction. The logo file itself has not been added to this project yet.

| Role | Colour | Hex |
|---|---|---|
| Primary | Deep maroon | `#641E32` |
| Secondary | Forest green | `#174B38` |
| Background | Warm ivory | `#F7F4ED` |
| Accent | Soft gold | `#C5A15A` |

Usage rules:

- Maroon is the signature colour. Do not flood every surface with it.
- Green supports maroon. It is not a second competing brand.
- Ivory is the main background, so the site feels spacious.
- Gold is a restrained accent. Do not use gold for small text on ivory unless contrast is checked.
- Check every text/background pair for WCAG 2.2 AA contrast before it is used for body text, buttons, navigation, or focus states.

### Look, navigation, and motion

- Design direction: **A — Premium and elegant.**
- Navigation: **C — small top information bar + sticky main navigation**, with a clear mobile menu.
- Homepage order: **D — combination.** Hero and welcome, then achievements, news and events, student life, gallery, and community.
- Hero: **A — large school-building photograph with a welcome message.** No background video for the first release.
- Animation: **B — advanced but elegant.** GSAP-style scroll reveals, interactive sections, animated statistics only where a real number exists, custom but restrained page transitions.
- No scroll hijacking. Respect `prefers-reduced-motion`. Essential content must be readable without waiting for animation.
- Prefer transform and opacity. Keep heavy motion off low-end phones.
- Photography: professional photos and ordinary phone photos. Real school photos come first. Placeholders must be obviously temporary.

### Public features (all in scope)

1. School profile and history
2. Vision and mission
3. Principal’s message
4. Academics
5. Staff directory (approved names only)
6. News and announcements
7. Notices and circulars
8. Events calendar
9. Student achievements
10. Sports, clubs, and extracurricular activities
11. Photo and video gallery
12. Downloads
13. Old Girls’ Association
14. Contact and location
15. Site search
16. English, Sinhala, and Tamil

---

## 3. Taken from the previous school website on 28 November 2026

These were copied from http://udunuwarafbmv.sch.lk/ and published in English. Dates, names, and numbers were kept. Only obvious English spelling was corrected. Sinhala and Tamil page versions were not written.

- Founded 15 July 1941 at Athalapitya. Founder: Sir Razik Fareed. Later land from the late A. R. Hamid Labbe.
- History, founders, and eleven past principals, ending with Mrs. M. A. Fairoza, 2005–2021.
- Vision and mission, including the mission sentence as published, which stops short.
- Motto in English and Tamil. Colours: maroon and green. Houses: Shums, Kamar, Noor. The Tamil school song.
- Current principal named on the management committee: Mrs. H. L. F. Mazeeya. Deputy: Mrs. S. A. S. Ameena, with her existing note. No new principal’s message was written.
- Crest, flag, and the portrait from the previous principal page.
- Profile figures: 875 students, 42 teachers, 13 grades, 24 classes, type 1C, examination number 12601, census number 03654.
- Address Muruthagahamula, telephone 0812 059 288, email fathimabalika03456@gmail.com.
- Primary and secondary subjects, the building list, uniform rules, and school rules.
- Academic staff, non-academic staff, and the management committee. Current students’ names were not republished.
- Scholarship, Ordinary Level, and Advanced Level tables as past records. Three news stories from 2021, dated, and not shown as current headlines.

## 3a. Still unconfirmed — do not invent these

Leave these as `[Pending official confirmation]` until the school supplies them:

- A signed message from the current principal
- Official Sinhala name and official Tamil name
- Achievements, clubs, sports, gallery albums, current notices, and current events
- Official logo permission beyond the crest already published on the previous website
- Student media rules before any new photograph in which a student can be recognised
- Domain name, legal registrant, and who pays renewal
- Who at the school is the content owner if the IT staff member is away
- Who may approve official notices, circulars, and sensitive announcements before publication. This is an organisational choice, not a new software role
- Written photo and student-media permission rules, image credits, and staff-directory publication consent
- Backup frequency, how long backups are kept, and any recovery targets the school wants. None are guaranteed in this plan
- Named school-side recovery contacts for the domain, hosting, and admin accounts. No person or email is assumed

---

## 4. Scope

### Phase 1 — build this

Public informational website plus a staff publishing system:

- Homepage and the pages in the sitemap below
- News, notices, events, gallery, downloads, and editable pages
- Draft, then publish
- Three languages
- Search
- Contact details and a simple inquiry method
- SEO basics, HTTPS, backups, and a short staff guide

### Phase 2 — later, only if the school asks

- Alumni directory with access controls
- Online event registration
- Publications archive
- A larger Old Girls’ Association section
- Inquiry inbox inside the admin
- Advanced search and archive filters

### Out of scope

Student profiles, marks, attendance, discipline records, a parent portal, fee collection, and any sensitive student database. Those would be a separate system with separate security requirements.

---

## 5. Sitemap and navigation

Top-level menu stays short:

**Home | About | Academics | Student Life | News & Notices | Gallery | Contact**

Events and School Community live inside relevant pages or dropdowns, not as extra top-level items. On mobile, Notices stays easy to reach.

| Section | Pages |
|---|---|
| Home | Highlights, latest notices, upcoming events |
| About | School profile, history, vision and mission, principal’s message, identity and motto |
| Academics | Overview, grades and subjects, language mediums, examination information, learning resources |
| Student Life | Sports, clubs and societies, competitions, achievements, activities |
| News & Notices | Latest news, official notices, circulars and downloads, archive |
| Events | Calendar, upcoming, past |
| Gallery | Events, sports, celebrations, development projects |
| School Community | Approved staff directory, Old Girls’ Association, past pupils, school development |
| Contact | Official contact details, location, inquiry |

Global utilities: language switcher, search, accessibility basics, privacy notice, sitemap.

Suggested homepage flow, top to bottom:

1. Top information bar (language, contact shortcut, important notice if one is current)
2. Sticky main navigation with the school name. Logo slot stays empty until the crest file arrives
3. School-building hero and welcome
4. Short school introduction
5. Identity and values, only with approved text
6. Highlights. Counters appear only when the school gives real numbers
7. Latest news and official notices
8. Upcoming events
9. Academics and student life
10. Sports, clubs, and activities
11. Gallery
12. Community and Old Girls’ Association
13. Useful downloads
14. Contact and location
15. Footer

No public Login item in the main menu. Staff receive the admin address directly. A small Staff link may sit in the footer. A hidden URL is not security.

The numbered flow above is the confirmed homepage story, including the school-building hero. It is not replaced by the priority list below.

### Content priority (recommendation)

What a visitor should be able to reach quickly, including on a phone:

1. Urgent or current official notices
2. Important school information
3. Circulars and downloads
4. Upcoming events
5. News and achievements
6. School identity and welcome
7. Student life and community
8. Gallery and other supporting content

This priority does not remove the hero. A large photograph or an animation must not be the only path to a current notice. The top information bar, or a compact notice strip that stays visible with the hero, carries urgent notices. The full list remains on News & Notices.

### Notices, search, documents, and empty pages (requirement)

- A notice has a publication date and an optional expiry date. After expiry it leaves the current list. It stays in the archive if the school still wants it public. Withdrawing it removes the public page and the public file.
- Search covers published pages, news, notices, events, and downloads. It does not return drafts, unpublished items, or withdrawn items. Each result shows its language.
- A download shows its title, date, language, file type, and file size before it is opened. Public documents should be readable on a phone. Where the school can supply a text PDF, that is preferable to a photograph of a printed page.
- If there is no current notice, the homepage says so in plain language and points to the archive or contact details. An empty events list does the same. Sample notices are not used as filler.
- On a phone, current notices are reachable without a difficult menu hunt. Tap targets are large enough. Text can resize. Language names are readable in each script.

---

## 6. Who can do what

| Role | Who | Can do |
|---|---|---|
| Super admin | Developer | Users, roles, settings, all content, technical administration |
| Management IT staff | One person | Create, edit, preview, and publish news, notices, events, gallery, downloads, and approved pages. Cannot manage roles or technical settings |
| Viewers | Everyone else | Read the public site. No dashboard |

Publishing path:

1. Staff open `/admin` and sign in.
2. Create a notice, news item, event, gallery album, download, or page.
3. Save as draft or preview.
4. Publish.
5. It appears on the public site in the languages that were actually written.
6. Expired notices leave the current feed and remain in the archive if the school still wants them public.

The software roles in the table are unchanged. There is still no separate approver login. The Management IT staff member can publish. The developer can also publish, correct, archive, unpublish, and withdraw. Viewers cannot.

| Action | Management IT staff | Super admin |
|---|---|---|
| Publish, unpublish, correct, archive, and withdraw content | Yes | Yes |
| Create administrator accounts, change roles, change technical settings | No | Yes |

Requirement: important publishing and account actions are recorded — who, what, and when. That includes publish, unpublish, correct, archive, withdraw, and role changes. How the history is stored is decided in the architecture stage, not here.

### Publishing governance (recommendation — pending school confirmation)

The school should name who may approve official notices, circulars, and sensitive announcements before they go public. That might be the Principal or another representative. This is an organisational decision. It is not confirmed, and it does not add a software role.

Suggested lightweight procedure, until the school confirms or rejects it:

- For official notices, circulars, and sensitive announcements, the IT staff member publishes only after the named person has approved the wording. The record can be simple, such as a note on the item or a kept copy of the approval.
- For ordinary news, gallery updates, and routine events, the IT staff member may publish directly, unless the school marks that item as sensitive.
- Either the IT staff member or the super admin may correct, archive, unpublish, or withdraw. Withdraw means the public page and the public file come down.
- A later request for a principal login would be a new decision. It is not part of this plan and it is not assumed under Phase 2.

---

## 7. Technology

WordPress was the first recommendation because staff need to edit content. It was dropped because the developer will build and maintain the site in Cursor and does not want to learn WordPress for this project.

### Stack

| Layer | Choice | Why |
|---|---|---|
| Public site and admin UI | React + Vite | Custom premium interface, built in Cursor |
| Auth | Supabase Auth | Staff login without running our own server |
| Content database | Supabase PostgreSQL | News, notices, events, pages, roles |
| Files | Supabase Storage | Approved images and PDFs |
| Hosting | Cloudflare Pages (free) | Static hosting, custom domain, HTTPS, CDN |
| Domain | School `.lk` domain | Official identity. This is the paid item |
| Code history | Git | So the project is not trapped on one computer |
| Motion | GSAP, used with restraint | Matches the confirmed animation level |
| Languages | Three locales in the app, one translation group per item | Staff can see what is translated and what is missing |

Cursor is the development tool. It is not the host and not the database.

### Admin security (requirement)

These are requirements. The exact controls are chosen in the architecture and security stages. They do not change the two administrator roles. A hidden `/admin` address is not one of the controls.

- Authorisation is enforced on the server and in the database, not only by hiding buttons.
- Least privilege for the two accounts follows the role table. The IT staff account cannot change roles, create administrators, or change technical settings.
- The super admin and the one staff account are created by the developer and handed over securely. There is no public registration for an administrator account.
- A staff user cannot grant themselves the super admin role. Role changes are limited to the super admin and are logged.
- Sessions end after a defined idle period, and signing out works. Account recovery does not depend on a single personal inbox that nobody else can reach. The method must match what the chosen authentication service actually supports. Multi-factor authentication is required for both administrator accounts, with a recovery path written down for the school.
- The public can read only content that was intentionally published, including files.
- Drafts, unpublished versions, withdrawn items, and restricted files must not be reachable by guessing an address or by an open storage policy.
- Uploads are checked for allowed type, size, and who is allowed to send them. The public cannot upload. Inquiry forms need spam protection. Executable and unexpected file types are rejected.
- Never put the Supabase service-role key in React or in the browser. The browser may use only the public anon key, and only with Row Level Security and storage policies that match the rules above.
- No shared passwords.
- Keep an independent backup of the database and uploaded files, as in section 11. A provider backup is not a substitute for that copy.

### Content types

| Type | Fields to plan for |
|---|---|
| Pages | One translation group. For each language: title, slug, body, image, status, publication date |
| News | One group. For each language: title, summary, body, category, date, cover, status |
| Notices | One group. For each language: title, notice number if any, published date, expiry, file, category, status. Public label of which languages exist |
| Events | One group. For each language: title, start, end, venue, description, image, visibility, status |
| Gallery | One group, album date, images. For each language: title, captions, category, status |
| Downloads | One group. For each language: title, date, file type, file size, file, status |

### Hosting choice

Free Cloudflare Pages is the start. Paid hosting does not put the school higher on Google, and it is not required for roughly a thousand people reading pages.

Paid hosting becomes relevant later only if the school needs a support contract, a formal uptime agreement, much larger file storage, or school email on the same plan. School email is a separate service either way.

What can still hit a limit on the free setup:

- Supabase database size, auth usage, and storage
- Large PDF downloads
- Very large unoptimised photos

Static page delivery on Cloudflare Pages is the strong part. Images should be compressed. Hero photos should be sized for the web, not uploaded as camera originals.

Vercel’s free hobby plan is a poor fit for an official school site because that plan is for personal, non-commercial use. Cloudflare Pages is the hosting choice.

### Money

Development labour is in-house. Recurring cost should stay small:

- `.lk` domain renewal (the required paid item)
- Optional later upgrades if storage or email is needed

Confirm who pays the domain renewal and who is the legal registrant before launch. Prefer the school or an authorised school officer, not only a personal account with no handover.

Planning allowance from the earlier specification, if the school later chooses paid managed hosting instead: roughly LKR 30,000–75,000 per year. That figure is an allowance, not a quotation, and it is not the current path.

---

## 8. Design quality bar

The site should feel like a carefully designed school publication: editorial typography, real photography, generous space, and a clear hierarchy. It should not look like a stack of identical cards.

- WCAG 2.2 AA is the accessibility target.
- Keyboard access, visible focus, and touch targets that work on a phone.
- Fonts must cover Sinhala and Tamil, not only Latin. Load them carefully so the first view is not blocked.
- Dates and contact details stay consistent across languages.
- No invented statistics, awards, founding dates, or student quotes.
- No identifiable student photo until the school has a written permission rule and has approved that photo.
- Do not draw or invent a crest. Leave a logo slot until the file is provided.

### Reference sites to study in the design step

These names were shortlisted in planning. They are candidates, not a ranking, not templates to copy, and not findings. This plan does not claim they were opened, measured, or checked for language support.

Candidates with addresses from that shortlist: [Visakha Vidyalaya](https://visakhavidyalaya.lk), [Trinity College](https://trinitycollege.lk), [Lyceum](https://lyceum.lk), [Royal College](https://royalcollege.lk), [Ranabima Royal College](https://ranabimaroyal.lk).

Also named, without a verified address in this plan: Kalutara Vidyalaya, Al-Hilal Central College, Royal Institute. Step 2 may include one only after its live address is confirmed.

### Step 2 research standard (requirement)

Use 5–8 references if the evidence is real. Fewer solid references are better than filled-in ones. For each reference that is actually used, record:

- Institution name, verified URL, and the date checked
- Which pages or views were examined, when they can be identified
- Desktop and mobile notes, only for viewports that were actually opened
- Language support only when it was seen
- How notices are found and how content is organised
- Visual hierarchy and typography, as observed
- Accessibility or performance notes only with evidence. No invented scores, rankings, or compliance claims
- A specific lesson for this school, and what not to copy
- What could not be verified

Observed facts and design recommendations must be written apart. If a site cannot be opened, say so and drop it. Do not reconstruct it from memory.

---

## 9. Build order

Do one step, review it, then start the next. Do not jump to pages before the design documents exist, and do not jump to deployment before roles and backups work.

| Step | Name | Status | Output |
|---|---|---|---|
| 0 | Master plan | Done | This file |
| 1 | Discovery | Done in the planning chat | Decisions in sections 2 and 3 |
| 2 | Research and visual design strategy | Done | `docs/design-research.md`, `docs/visual-design-strategy.md`, `docs/information-architecture.md`, `docs/asset-content-checklist.md` |
| 3 | Technology architecture | Done | `docs/architecture.md` — stack, schema, and route map. No application code |
| 4 | UI design system and motion rules | Done | `docs/design-system.md` — tokens, type, components, motion |
| 5 | Database and authentication design | Done | `docs/database.md` and `supabase/schema.sql`. Not applied to a live database |
| 6 | Public website | Done | React pages for the sitemap, with pending placeholders. No admin and no live database |
| 7 | Admin and roles | Done | `/admin` sign-in for both roles. Publishing screens are Step 8 |
| 8 | Content management | Done | Draft, preview, and publish each language of pages, news, notices, events, gallery, and downloads |
| 9 | Motion pass | Done | GSAP on the public pages, within the motion rules. Admin screens stay still |
| 10 | SEO, security, performance | Done | Page titles and descriptions, private-column review in `supabase/schema.sql`, picture weight, reduced motion. SQL is still not applied |
| 11 | Testing | Done | Phone, desktop, closed staff screens, languages, and sitemap links checked in Chrome. Signed-in roles wait for the database |
| 12 | Launch | Not started | Git host, Cloudflare Pages, `.lk` domain, staff guide, backup check |

Suggested calendar after content starts arriving, adjustable if approvals are late:

| Week | Focus |
|---|---|
| 1 | Steps 2–3. Research, visual strategy, architecture |
| 2 | Step 4. Design system and homepage structure |
| 3 | Steps 5–7. Data, auth, public pages, admin shell |
| 4 | Steps 8–11. Real content if approved, motion, QA |
| 5 | Step 12. Training, backup test, launch only after school sign-off |

Accuracy waits for the school. The date does not.

---

## 10. Content and assets to collect

| Asset | Need | Status |
|---|---|---|
| Logo / crest file and written permission to use it | Required | Colours known. File and usage approval missing. Do not draw a substitute crest |
| Official Sinhala name | Required | Pending. Stay editable |
| Official Tamil name | Required | Pending. Stay editable |
| School-building photographs for the hero | Required | Pending |
| Approved public address, phone, and email | Required | Pending |
| Approved identity text: motto, history, vision, mission, principal’s message | Required before those sections go live | Pending. Stay editable until the school confirms them |
| Sample notices and circulars | Required for a useful notices page | Pending |
| Staff names, roles, and publication consent | Required before a public directory | Pending |
| Student media permission rules | Required before any identifiable student photo | Pending |
| Credit and publication right for each public image | Required | Pending |
| Downloads a parent can read on a phone | Required for public files | Pending. Prefer a text document over a photo of paper when the school can supply one |
| Entrance or signage photo | Optional | Pending |
| Principal portrait, if the school wants it public | Optional | Pending approval |
| Grounds, classrooms, labs, library | Optional | Pending |
| Sports, clubs, and events photos | Optional | Pending approval if students are identifiable |
| Domain registrant and renewal payer | Required before launch | Pending. No person assumed |

Image guidance for later production: hero around a wide 16:9 or 21:9 crop, gallery images consistent within an album, WebP where possible, and no multi-megabyte originals on the public site. These sizes are guidance, not a claim that the photos exist.

---

## 11. Privacy, backups, and ownership

Before launch:

- HTTPS on the school domain
- Multi-factor authentication on both admin accounts, with a written recovery path
- Least privilege, as in the role table, enforced in the database
- A test that a public visitor can read published content only, and that the IT staff account cannot change roles
- Backup taken and a restore tried once, as below
- Spam protection on any inquiry form
- Privacy notice
- No student marks, addresses, or private phone numbers in public uploads
- Draft and withdrawn files checked so they are not publicly readable
- A named school-side contact if an account is compromised or a photo must be removed the same day. The name is pending

After launch:

- Weekly: publish approved updates, check the notice expiry dates
- Monthly: backups, storage, admin accounts
- Quarterly: page accuracy, old media, who still has access
- Yearly: domain renewal, a restore test, and a check that the school still controls the accounts

### Backup and recovery (requirement)

Provider-managed backups and independent backups are different. Cloudflare or Supabase may keep their own copies under their current plan. Those copies can change with the plan, and the school may not be able to restore them on its own. An independent backup is a copy the school side can reach: the database and the uploaded files, stored outside that single project.

Requirements:

- The database is backed up on an agreed schedule, and again before a large content change or a launch.
- Uploaded files have a matching recovery path. A database backup without the files is incomplete.
- Backups are kept for an agreed period, then removed. Access to them is limited to the super admin and a school-side recovery contact.
- A restore is tested before launch and then at least once a year. The test uses a copy, not the live site as the experiment.
- The developer is responsible for taking and testing backups while they are the technical owner. The school-side contact must be able to obtain the latest copies if the developer is unavailable.
- No recovery time or recovery point is promised here. If the school wants numeric targets, they are agreed later and written down. Until then they stay unset.

Suggested rhythm to discuss, not a guarantee: a database and file copy at least weekly, plus a copy before launch. Keep several of the latest copies. Confirm or replace this rhythm before launch.

If the staff account is compromised: the super admin disables it, checks what was published or changed, withdraws anything that should not be public, and replaces the credentials. If the developer account is compromised: the school-side recovery contact uses the ownership access below to remove that access, rotate keys, and compare the live site with the latest independent backup. Detailed click-by-click recovery steps belong to the security stage.

### School ownership and handover (requirement)

Before launch, the school approves a written ownership record. No individual and no email address is assumed in this plan. The school should keep practical control, including a way to recover access if the developer is away.

The record covers:

- Domain registration, registrant, and renewal
- DNS
- Cloudflare account and project
- Supabase project
- Git repository
- Recovery email and multi-factor recovery
- Who pays, and when each renewal is due
- An emergency contact, and how the developer hands the site over

Prefer school or authorised-officer control of the registrant and the recovery email, with the developer as technical admin rather than the only owner. The names are **pending official confirmation**.

---

## 12. Risks

| Risk | What we will do |
|---|---|
| Invented school facts | Placeholders until the school confirms them |
| Student photos without permission | No identifiable student image goes live without approval |
| Free-tier limits | Compress images, watch Supabase usage, upgrade only when a real limit appears |
| Only one staff publisher in the software | Role unchanged. School may still require organisational approval for notices. Write a short staff guide. Developer keeps emergency access |
| Accounts in a personal name only | Ownership record in section 11, with a school-side recovery contact. No person assumed yet |
| Draft or withdrawn files left public | Storage rules and a launch test. Guessable addresses are not protection |
| A reference written up without opening the site | Step 2 evidence rules. Drop what cannot be checked |
| Gold or maroon text that fails contrast | Test pairs before they are used for reading text |
| Animation that hides content | Reduced motion, no scroll lock, content visible without waiting |
| Scope drift into a student database | Refuse marks, fees, attendance, and parent portals in this project |

---

## 13. What happens next

Step 2 is research and visual design strategy only.

It produces four documents:

1. `docs/design-research.md`
2. `docs/visual-design-strategy.md`
3. `docs/information-architecture.md`
4. `docs/asset-content-checklist.md`

Step 2 follows the research standard in section 8. It does not choose a final component library, does not create the app, and does not deploy anything.

Step 6 is the public site in this folder: the sitemap routes, in English, with pending placeholders. Sinhala and Tamil routes explain that those translations are not written yet.

Step 7 is staff sign-in at `/admin`. The super admin and the IT staff member use that same address. The role is read after sign-in.

Step 8 is writing and publishing. Each language is saved on its own. A published English page does not publish Sinhala or Tamil. `supabase/schema.sql` is still not applied to a live database, so the screens do not save until that project and the anon key are in place.

Step 9 is the public motion. The school name and notice lines stay still. A desk-width hero photograph fades in. Section bands ease in once. Reduced motion and phones keep the photograph still.

Step 10 is metadata, the database access review, and picture weight. Each public page has a title and description. Pages that are still placeholders stay out of search indexing until they are published. Staff addresses are marked noindex, and `robots.txt` asks crawlers to skip `/admin`. Anonymous database access cannot read approval notes or account ids. Pictures are stored as WebP, with the long edge at most 2000 pixels. `supabase/schema.sql` is still not applied.

Step 11 checked the public site in Chrome on a desk and a phone, including reduced motion, the English sitemap, Sinhala and Tamil missing-language pages, and the closed staff form. A signed-in role check waits until the database exists.

### Launch checklist (short)

- Official name, colours, and contact details checked by the school
- Logo file in place, or an approved text lockup if the file is still delayed
- Notices, news, and downloads tested by the IT staff account
- A published English notice does not appear as Sinhala or Tamil. The switcher falls back clearly when a translation is missing
- Phone and desktop checked, including an empty notices state
- Staff cannot change users or roles. A visitor who is not signed in cannot read drafts, withdrawn items, or unpublished files. Reaching the admin address without a valid session does not grant access
- Independent backup restored once in a test. Provider backups are not counted as that test
- Ownership record completed, HTTPS on, staff shown how to publish and how to take a notice down

---

## 14. Revision note — 31 October 2026

Targeted updates only. No confirmed decision in section 2 was reversed.

| Topic | What changed |
|---|---|
| Languages | Added content-management rules: translation groups, separate status per language, visible gaps, no automatic official machine translation |
| Publishing | Software roles kept. Added a pending organisational approval recommendation for notices, circulars, and sensitive announcements. Removed the line that treated a principal login as a Phase 2 feature |
| Security | Expanded admin, session, file, and upload requirements. Stated that hiding `/admin` is not security |
| Backups | Separated provider copies from independent backups. Set duties and a restore test. Did not set a recovery-time guarantee |
| Ownership | Added a launch record for domain, DNS, Cloudflare, Supabase, Git, recovery, and billing. No person named |
| Public pages | Added a content-priority recommendation that keeps the hero, plus notice, search, download, empty-state, and mobile rules |
| Research | Step 2 must record evidence and must not invent findings. Existing school links stay candidates |
| Assets | Checklist now includes usage permission, both official names, consent, credits, and readable documents |

Still pending, not decided here: the school approver for sensitive notices, backup rhythm and any numeric recovery targets, and every unnamed owner, contact, and school fact in section 3.

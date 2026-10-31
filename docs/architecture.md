# Architecture

Step 3 for Fathima Balika Muslim Maha Vidyalaya. This confirms how the site is put together. It does not create the app, the database, or any hosting account.

The stack in the project plan is unchanged. Roles are unchanged: one super admin, one Management IT staff account, and the public with no login.

Step 5 writes the detailed table rules and storage policies before anything is applied. This note is the map those rules must follow.

## 1. Confirmed stack

| Layer | Choice |
|---|---|
| Public site and admin screens | React + Vite, one project |
| Sign-in | Supabase Auth |
| Content | Supabase PostgreSQL, with Row Level Security |
| Files | Supabase Storage, private bucket |
| Hosting | Cloudflare Pages |
| Domain | School `.lk` name, when registered |
| Code | Git |
| Motion, later | GSAP, after the pages exist |
| Languages | `en`, `si`, `ta` on one translation group |

The browser receives only the Supabase URL and the anon key. The service-role key stays off the website, off the Git repository, and off Cloudflare’s public build if a build does not need it. Phase 1 does not need that key in the hosted site at all.

Cursor is the editor. It is not part of the running site.

## 2. How a visit works

```
Visitor or staff
    → school domain, HTTPS, Cloudflare Pages
    → static React app
    → Supabase
         Auth          only the two staff accounts
         Postgres      published rows for the public; all content for staff
         Storage       files the database says are public
```

Cloudflare serves the built files. It does not hold notices or passwords. A page address such as `/si/notices/some-notice` is handled by the React app, so Pages needs a single-page fallback to `index.html`. That fallback is routing, not security.

The public read path is a database policy: anonymous visitors may read a translation only when its status is `published`. They may read a file only when the asset row tied to that file is marked public. A guessed storage address is denied when that mark is absent.

Staff read and write through the same anon key, after Auth has identified them. Policies look at their role. Hidden buttons are not the control.

## 3. Route map

Locales are `en`, `si`, and `ta`. The first visit with no saved choice goes to `/en/`. After a switch, the choice is remembered in the browser.

`/`, `/notices`, and any public path without a locale redirect to the same path under the remembered locale, or under `en`.

### Public

| Path | Page |
|---|---|
| `/:locale` | Home |
| `/:locale/about` | School profile |
| `/:locale/about/history` | History |
| `/:locale/about/vision` | Vision and mission |
| `/:locale/about/principal` | Principal’s message |
| `/:locale/about/identity` | Motto and values |
| `/:locale/academics` | Academic overview |
| `/:locale/academics/grades` | Grades and subjects |
| `/:locale/academics/mediums` | Language mediums |
| `/:locale/academics/examinations` | Examination information |
| `/:locale/academics/resources` | Learning resources |
| `/:locale/student-life` | Student life overview |
| `/:locale/student-life/sports` | Sports |
| `/:locale/student-life/clubs` | Clubs and societies |
| `/:locale/student-life/achievements` | Achievements |
| `/:locale/student-life/activities` | Activities |
| `/:locale/news` | News list |
| `/:locale/news/:slug` | One news item |
| `/:locale/notices` | Current notices |
| `/:locale/notices/:slug` | One notice |
| `/:locale/downloads` | Circulars and files |
| `/:locale/archive` | Expired notices and older news |
| `/:locale/events` | Upcoming events |
| `/:locale/events/calendar` | Calendar list |
| `/:locale/events/past` | Past events |
| `/:locale/events/:slug` | One event |
| `/:locale/gallery` | Albums |
| `/:locale/gallery/:slug` | One album |
| `/:locale/community` | School community |
| `/:locale/community/staff` | Approved staff directory |
| `/:locale/community/oga` | Old Girls’ Association |
| `/:locale/community/development` | School development |
| `/:locale/contact` | Contact, location, inquiry |
| `/:locale/search` | Search, query in `?q=` |
| `/:locale/privacy` | Privacy notice |
| `/:locale/sitemap` | Sitemap |

Switching language keeps the same path and slug when that translation is published. When it is not, the app shows the missing-translation message in the language the visitor asked for, with a link to a published language or to the list. English text is not presented as Sinhala or Tamil.

Fixed pages (about, academics, contact, privacy) are content rows with reserved slugs, so staff can edit them in the three language boxes. Empty identity pages stay unpublished until the school writes them. Interface sentences, such as “There is no current notice.”, live in the app’s own language files. Their Sinhala and Tamil lines are written by a person before those locales ship.

### Admin

The admin chrome is English. The two staff members edit Sinhala and Tamil inside the item. A trilingual admin is not required.

| Path | Who |
|---|---|
| `/admin` | Sign-in, then a short list of content types |
| `/admin/pages` | Both roles |
| `/admin/news` | Both roles |
| `/admin/notices` | Both roles |
| `/admin/events` | Both roles |
| `/admin/gallery` | Both roles |
| `/admin/downloads` | Both roles |
| `/admin/inquiries` | Both roles, read and mark handled |
| `/admin/audit` | Both roles see content history. Role changes are visible to the super admin |
| `/admin/account` | The signed-in person, for sign-out and multi-factor setup |

There is no public registration screen and no self-serve “create account” path. Creating the second staff user is done in the Supabase dashboard by the super admin, as in section 6. A website screen that creates users would need the service-role key on a server. Phase 1 does not add that server.

`/admin` in the footer is only a link. An unsigned visitor can open the sign-in form and nothing else.

## 4. Logical schema

One content item is the translation group. Each language is a child row with its own text, status, and publication time.

### profiles

Tied to `auth.users`.

| Column | Notes |
|---|---|
| id | Same as the Auth user id |
| role | `super_admin` or `content_manager` |
| display_name | |
| created_at | |

The public cannot read this table. A person cannot change their own role. Only `super_admin` can change a role, and that change is audited.

### content_items

| Column | Notes |
|---|---|
| id | |
| type | `page`, `news`, `notice`, `event`, `gallery`, `download` |
| created_by | profile id |
| created_at, updated_at | |

Shared facts that must not drift between languages live here, not on each translation:

| Type | Shared columns |
|---|---|
| notice | optional notice number; optional category; optional expiry time |
| event | start, end |
| gallery | album date; category |
| news | optional category |
| download | file type is stored on the asset, because each language can have its own file |

Expiry is shared so English does not stay “current” after Sinhala has expired. The publication time stays on each language. The clock times of an event stay on the item. The venue is translated, because the place name can differ by language.

This is a consistency rule. It narrows the earlier field list, which had allowed a start time on every language.

### content_translations

| Column | Notes |
|---|---|
| id | |
| item_id | |
| locale | `en`, `si`, or `ta` |
| title, slug, summary, body | Slug unique per type and locale |
| venue | Events only |
| status | `draft`, `published`, `unpublished`, `withdrawn` |
| published_at | Set when that language is published |
| updated_at, updated_by | |
| approval_note | Optional text. See section 5 |

Unique on `(item_id, locale)`.

There is no status called `archived`. A published notice whose shared expiry is in the past leaves the current list and appears in the archive. It is still public. `unpublished` takes it off the site and keeps it for staff. `withdrawn` takes the page and its files off the site. Both are audited.

### assets

| Column | Notes |
|---|---|
| id | |
| item_id | |
| translation_id | Null when the file is shared, such as a gallery image. Set when the file belongs to one language, such as a circular PDF |
| storage_path | Path inside the private bucket |
| mime_type, byte_size, original_name | |
| width, height | Images, when known |
| sort_order | |
| credit | |
| alt_text | For a shared image, alt text that differs by language lives in `asset_texts` |
| public_read | True only while the parent translation is `published`, or while a shared gallery image belongs to a published album translation |

### asset_texts

Caption or alt text per locale for a shared image. Unique on `(asset_id, locale)`.

### inquiries

| Column | Notes |
|---|---|
| id, created_at | |
| name, email, message | Essential fields only |
| locale | Language of the form they used |
| handled_at | |

The public can insert through one database function. They cannot read the table. Staff can read. Retention length is pending. Suggested target to agree later: keep for 12 months, then delete. That target is not a promise.

### audit_log

Append-only.

| Column | Notes |
|---|---|
| id, created_at | |
| actor_id | Null only if the account was already removed |
| action | `publish`, `unpublish`, `correct`, `withdraw`, `role_change`, plus create when a new item is first saved |
| entity_type, entity_id | |
| locale | Null for a role change |
| summary | Short human line, such as the title and the old and new status |

Clients cannot insert, edit, or delete these rows. Database triggers write them when a translation’s status or body changes, and when `profiles.role` changes. Content rows are readable by both staff roles. `role_change` rows are readable by `super_admin` only.

## 5. Publishing

Software path, unchanged:

1. Staff open `/admin` and sign in.
2. They create an item. English, Sinhala, and Tamil are three boxes on that item. Empty boxes stay empty.
3. They save a box as `draft` and preview that language only.
4. They publish that box. The other languages do not publish with it.
5. The public item lists only the languages whose status is `published`.
6. A notice past its expiry leaves the current list and stays in the archive while its status is still `published`.

Preview uses the staff session. It is not a secret public URL.

### Approval note (recommendation, pending)

The school has not named an approver, and there is no approver login. Until that organisational choice is confirmed, publish is allowed for the IT staff role.

The translation row has an optional `approval_note`. Staff can type who approved a notice and where that approval is kept. The software does not block publishing when the note is empty. If the school later confirms the lightweight procedure, Step 8 can require the note for notices and downloads only. That still would not add a principal account.

## 6. Authorisation

Signup is turned off in the Supabase project. The two accounts are created in the Auth dashboard.

Suggested first-time order:

1. Create the developer user in the dashboard.
2. Insert their profile with role `super_admin` using the dashboard SQL editor. That editor is not the website.
3. Create the IT staff user in the dashboard.
4. Insert their profile with role `content_manager`.
5. Turn on multi-factor authentication for both before the site is public.
6. Record recovery in the school ownership note. No particular person or inbox is assumed.

A trigger that auto-creates a profile must not grant `super_admin`. If a trigger is used, its default role is `content_manager`, and the developer row is promoted once, in the dashboard, with an audit entry.

| Action | Public | IT staff | Super admin |
|---|---|---|---|
| Read published translations and public files | Yes | Yes | Yes |
| Read drafts, unpublished, withdrawn | No | Yes | Yes |
| Create and edit content | No | Yes | Yes |
| Publish, unpublish, correct, withdraw | No | Yes | Yes |
| Upload a file | No | Yes | Yes |
| Read inquiries | No | Yes | Yes |
| Change roles, create users, technical settings | No | No | Yes, in the Auth dashboard for creating users |
| Read role-change audit | No | No | Yes |

Policies are written in SQL in Step 5. The website cannot widen them.

File checks before an upload is stored:

| Kind | Allowed | Reject |
|---|---|---|
| Pictures | JPEG, PNG, WebP | SVG, executables, archives |
| Documents | PDF | Office macros, HTML, ZIP |

Recommended size caps, to confirm before build: 5 MB for a picture, 15 MB for a PDF. The crest, if it arrives as SVG, is added by the super admin as a build asset, not through the staff uploader.

The public inquiry insert is rate-limited in the database function and rejects an empty message and a filled honeypot field. It does not accept file uploads.

## 7. Sessions

Supabase Auth supports email and password, and a time-based authenticator for multi-factor authentication. Both administrator accounts use that authenticator. Recovery codes are stored with the school ownership record, not only on one personal phone.

Recommended session targets, to agree before launch. They are not a guarantee of the vendor’s defaults:

- Access token about one hour.
- Refresh tokens rotated, and reuse of an old refresh token revokes the session.
- The app signs out after about eight hours without activity, and the refresh lifetime is set so a stolen browser session cannot run indefinitely.
- Sign-out calls Auth so the refresh token is revoked, not only cleared on the screen.

The idle clock in the browser is a convenience. The token lifetime is the control that still works if someone bypasses the screen.

If the staff account is compromised, the super admin disables it in the Auth dashboard, checks `audit_log`, and withdraws anything that should not be public. If the developer account is compromised, the school-side recovery contact uses the Supabase, Cloudflare, domain, and Git access from the ownership record to remove that user and rotate keys. Click-by-click recovery steps are written at the security stage.

## 8. Backups

Two different copies:

| Copy | What it is |
|---|---|
| Provider | Whatever Supabase or Cloudflare keeps under the plan at the time. Confirm it when the project is created. Do not treat it as the school’s copy |
| Independent | A database dump of the content tables and a copy of the storage bucket, kept somewhere the school can reach |

Recommended rhythm, still a target to agree: an independent copy at least weekly, and another copy before launch and before a large import. Keep several of the latest copies. Access matches the ownership record.

Before launch, restore one independent copy into a separate project or a local database and open a published notice from it. That test is the one the launch checklist counts.

No recovery-time or recovery-point number is set.

## 9. Search and homepage data

Search reads one database view of published translations only: title, summary, type, locale, slug, and date. Drafts and withdrawn rows are not in the view. The view is safe for the anon key to read.

The homepage is assembled from that published data: current notices, latest news, upcoming events, recent albums, and recent downloads. It is not a separate unpublished cache. Highlight numbers are a small `facts` row that staff publish only when the school has confirmed the figure. If no row is published, the band is omitted.

## 10. What stays pending

- Official school facts, names, photos, and contact details.
- Who, if anyone, must approve a notice before staff publish.
- Whether an empty approval note will later block notices.
- Backup rhythm, retention of inquiries, and any numeric recovery target.
- Picture and PDF size caps, if the school needs larger circulars.
- The `.lk` name and the account owners.

## 11. After this step

| Step | Uses this note for |
|---|---|
| 4 | Visual tokens and components. No database |
| 5 | SQL, Row Level Security, storage policies, triggers for `audit_log` and `public_read`. Still no public site |
| 6 onward | The route map and the schema. Application code waits until Step 5 is accepted |

Nothing in this step was applied to Supabase or Cloudflare, and no application files were created.

# Database and access rules

Step 5 for Fathima Balika Muslim Maha Vidyalaya. This explains `supabase/schema.sql`.

The SQL has not been applied. No Supabase project was created, and no account was signed in. The website still does not exist.

## What the SQL does

One content item is the translation group. English, Sinhala, and Tamil are separate rows on that item. Each row has its own text, status, and publication time. Publishing English does not publish the other two.

Shared facts stay on the item so the languages cannot disagree:

- A notice has one expiry time.
- An event has one start and one end. The place name is translated.
- A gallery album has one date.

A published notice whose expiry is in the past stays public and moves to the archive view. `unpublished` and `withdrawn` are not public. Withdrawn also clears public access to that language’s files.

Highlight numbers live in `facts`. Nothing is seeded there. If no fact is published, the homepage band is omitted. Draft page slots are seeded in English only, with empty bodies, so the menu has somewhere to write later. Those rows are drafts. They are not school history, and they are not public. Sinhala and Tamil pages are left missing.

## Who can do what

| Action | Public | IT staff | Super admin |
|---|---|---|---|
| Read a published translation or a public file | Yes | Yes | Yes |
| Read a draft, unpublished, or withdrawn row | No | Yes | Yes |
| Create and edit content, including publish | No | Yes | Yes |
| Upload JPEG, PNG, WebP, or PDF | No | Yes | Yes |
| Read inquiries, mark them handled | No | Yes | Yes |
| Change a role | No | No | Yes |
| Read role-change history | No | No | Yes |
| Insert, edit, or delete audit rows | No | No | No |

The public writes nothing except an inquiry, and only through `submit_inquiry`. A filled honeypot is ignored. An empty message is rejected. The brakes, until the school says otherwise, are 3 messages from one email in an hour and 30 messages in a minute. There is no file upload on the form.

New Auth users receive `content_manager`. The SQL never grants `super_admin` by itself. There is no insert policy a visitor can use to create a profile or to promote themselves.

An approval note can be stored. An empty note does not block publishing. That matches the pending school decision. It is not an approver login.

## Files

The bucket `school-media` is private. Allowed types are JPEG, PNG, WebP, and PDF. The bucket rejects anything larger than 15 MB. The asset row rejects a picture over 5 MB and a PDF over 15 MB. Those sizes are the targets from the architecture note, not a school ruling.

`public_read` is set by a trigger from the translation status. A staff update cannot force it true on a draft. Storage lets an anonymous visitor read an object only when that flag is true and the parent translation is still published. Knowing the path is not enough.

The crest, if it is an SVG, stays out of this bucket. It would be a build file, added by the super admin, not an upload.

## Audit

Triggers write the log when a translation is created, published, unpublished, withdrawn, or corrected, and when a role changes. The log cannot be updated or deleted through the table. Role-change lines are visible to the super admin only.

## Search

`public_search` lists published titles only. Drafts are not in it. The view runs with the caller’s permissions, so the row policies still apply. Title search uses trigram matching because Sinhala and Tamil are not served by an English full-text configuration.

## Before this SQL is run

Do these in the Supabase dashboard. The SQL file does not do them.

1. Create the project. Keep the service-role key out of the website and out of Git.
2. Turn off public sign-up.
3. Run `supabase/schema.sql` in the SQL editor.
4. Create the developer user. Their profile will be `content_manager`.
5. Promote that one row to `super_admin` in the SQL editor. The role-change trigger records it.
6. Create the IT staff user. Leave that profile as `content_manager`.
7. Turn on authenticator multi-factor for both accounts before the site is public.
8. Put recovery codes in the school ownership record. No person is named here.

Session length and the idle sign-out are Auth and app settings from the architecture note. They are not tables.

## Not in this step

No pages, no admin screens, and no hosting. Independent backups are still a launch task. Inquiry retention is still unset. Step 6 can build the public site against these rules once this file is accepted.

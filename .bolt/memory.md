# Project memory

## Product intent & audience

- School website built with Vite + React.
- Originally supported English, Sinhala, and Tamil; now English-only.
- Target audience: school community (students, parents, staff) accessing official school information.

## Brand personality & voice

- Formal, institutional tone appropriate for a school.
- English-only communication after language switcher removal.

## Visual design & UX direction

- App shell includes a top area (previously had an "Official school website" banner — removed), a header with search functionality (`onSearch`), and a footer.
- Footer previously contained a language switcher (English/Sinhala/Tamil buttons) — removed.
- Layout pattern: top bar → header with search → main content → footer.
- Search is a core navigation feature in the header.

## Decisions, constraints & rationale

- Removed all multi-language infrastructure (language switcher buttons, `switchLanguage` function) from both top bar and footer.
- Removed the "Official school website" top banner/header bar entirely.
- Kept the `onSearch` function intact after refactoring (it was temporarily lost during removal of `switchLanguage`).
- Build verified passing after changes.
- Leftover i18n-related utilities (e.g., `languageNames`, `storeLocale`) may still exist in codebase — check before further cleanup.

## Open questions & assumptions

- Assuming "Language Wired" = the language switcher UI (buttons for English/Sinhala/Tamil).
- Unknown whether i18n libraries or locale utilities still remain imported/unused elsewhere.
- Unknown if Sinhala/Tamil translation files or locale data should be fully deleted from the project.
- No `.bolt/prompt` exists yet, so no explicit global instructions or user constraints are documented.
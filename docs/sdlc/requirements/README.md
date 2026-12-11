# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK-001 · approved · source: requirements:stack

Technology stack approved by the product owner for this lightweight app.

- Backend: Flask 3.0.
- Frontend: Angular 22.
- Cloud: AWS — app is just static files (Angular bundle) served to a browser; AWS chosen to host and serve files over HTTPS cheaply and reliably for a free, no-account app with no ongoing server workload.
- Database: PostgreSQL 16 — named only because it's the one database option available; in this product it sits essentially unused since notes never leave the browser (stored in IndexedDB on-device instead).

### REQ-SERVICES-001 · approved · source: requirements:stack

Hosting approach described for the AWS cloud choice: static file storage plus a CDN for delivery.

- S3 for storing the static files (the Angular bundle).
- CloudFront for fast, responsive delivery worldwide.
- No server-side application workload planned; no note data is ever sent to or stored by these services — they only serve the static app files.

### REQ-SCOPE-001 · approved · source: requirements:scope

Defines what this lightweight delivery does and does not cover.

In scope: create/view/edit/delete a plain-text note; flat note list ordered by most recently edited; search notes by text; notes saved locally in browser IndexedDB on one device with no server; plain-text only (no formatting, images, attachments); single flat list (no folders/tags/categories); responsive web app for modern browsers (no native app); free with no payments/plans; no password lock; no backup/export/import.
Out of scope — explicitly not to be designed or built: cross-device sync / cloud access to notes; export/import of notes to a file.

### REQ-FEAT-OPENING · approved · source: requirements:functional:Opening the app

Requirements covering how the app opens and its cost/installation model.

- Open with no login: every feature usable immediately, no account, login or password lock.
- Free to use: creating, viewing, editing, deleting or searching notes never asks for payment, billing, subscription or plan.
- Responsive web app: delivered as a responsive web app for modern browsers; no native mobile or desktop app provided.

### REQ-FEAT-LIST-SEARCH · approved · source: requirements:functional:Note list & search

Requirements covering the note list ordering, empty state, and search behavior.

- Flat note list ordered by recent edit: single flat list, most recently edited at top, no folders/tags/categories.
- Empty list and create: when no notes exist, list shows empty and user can create a note.
- Search notes by text: typing a term filters list to matching notes; clearing search restores full list; a term matching nothing shows no notes.

### REQ-FEAT-WRITING · approved · source: requirements:functional:Writing notes

Requirements covering note creation, content restrictions, viewing, and editing.

- Create a plain-text note: user creates a note and types plain text; saved note contains exactly the text typed, appears in list, can be reopened.
- Plain text only: formatting, images, attachments or checklists are not stored if attempted.
- View a note's full text: selecting a note shows its full plain-text content exactly as last saved.
- Edit an existing note: user opens a note, changes text, saves; updated text replaces previous text; note moves to top of list as most recently edited.

### REQ-FEAT-DELETE · approved · source: requirements:functional:Deleting notes

Requirement covering note deletion.

- Delete a note: user deletes a note after confirming; note is permanently removed from list and local storage; does not reappear on reload; cannot be restored.

### REQ-FEAT-STORAGE · approved · source: requirements:functional:Local storage

Requirements covering local persistence and absence of sync/export.

- Notes saved locally: notes saved in the browser's local storage on the device, still present exactly as left when app is closed and reopened in same browser on same device.
- No sync or export: no way to sync notes to another device, no way to export or import notes to a file.

### NFR-001 · approved · source: requirements:nfr:NFR-001

Privacy: notes never leave the device.

All notes are stored only in the browser's local storage on the single device. Saving, editing, searching or deleting a note sends no note data to any server or cloud. Category: privacy.

### NFR-002 · approved · source: requirements:nfr:NFR-002

Compatibility: responsive layout across modern browsers and screen sizes.

The app runs in modern browsers and adapts responsively so the open note, the list and the search stay usable on small mobile screens and on larger desktop screens. Category: compatibility.

### NFR-003 · approved · source: requirements:nfr:NFR-003

Usability: immediate use without any setup.

The app loads straight into use with no account, login or password lock, so the user can create, view, edit, delete and search notes immediately. Category: usability.

### NFR-004 · approved · source: requirements:nfr:NFR-004

Availability (accepted risk): no backup means data loss is possible.

There is no backup, export or cloud copy of notes. If the browser's stored data for the app is cleared or the device/browser storage is lost, notes are gone and cannot be recovered. This risk is explicitly accepted in favour of simplicity. Category: availability, accepted risk.

### NFR-005 · approved · source: requirements:nfr:NFR-005

Security (accepted risk): no password lock protects notes on the device.

The app has no login, account or password lock, so anyone with access to the device and browser can open and read all notes. This is accepted for private, single-device use. Category: security, accepted risk.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Create a plain-text note, View a note's full text, Edit an existing note, Delete a note, Flat note list ordered by most recently edited, Search notes by matching text, Notes saved locally in the browser (IndexedDB) on one device, with no server, Plain-text notes only, no formatting, images or attachments, Single flat list with no folders, tags or categories, Responsive web app for modern browsers, no native mobile or desktop app, Free app with no payments or plans, No password lock on the app, No backup, export or import of notes

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | The app is just static files (the React bundle) served to a browser, so hosting needs are minimal — essentially somewhere to put the files and serve them over HTTPS. AWS (S3for the files, CloudFront for fast, responsive delivery worldwide) does this cheaply and reliably, which suits a free app with no accounts and no ongoing server workload. |
| database | PostgreSQL | Your notes are stored only in the browser's own storage (IndexedDB) on the single device, by design — there is no server-side database holding notes, and you accepted that notes live only on that device. PostgreSQL is named here only because it's the one database option available; in this product it would sit essentially unused, since no note data ever leaves the browser. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Note creation, viewing and editing

The core ability for the single user to create a plain-text note, open it to read its full text, and edit it. Notes are plain text only — no rich-text formatting, images, attachments or checklists.

### US-001: Create a plain-text note

**Priority:** critical

> As a personal notes user, I want to create a new plain-text note, so that I can capture something I want to remember.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the notes app with no note open | I choose to create a new note and type plain text into it | a new note is created containing exactly the text I typed |
| AC-002 | I am creating a note | I attempt to add rich-text formatting, an image, an attachment or a checklist | the note accepts plain text only and no formatting, image, attachment or checklist is stored (assumption: notes are plain text only) |
| AC-003 | I have typed text for a new note | the note is saved | it appears in the note list and can be reopened later |

### US-002: View a note's full text

**Priority:** high

> As a personal notes user, I want to open a note and read its full text, so that I can review what I previously wrote.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | a note exists in my list | I select that note | its full plain-text content is displayed as I last saved it |

### US-003: Edit an existing note

**Priority:** critical

> As a personal notes user, I want to edit the text of an existing note, so that I can correct or update it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have opened an existing note | I change its text and save | the note stores the updated text and the previous text is replaced |
| AC-006 | I have edited and saved a note | I return to the note list | the note moves to the top as the most recently edited note |

## EPIC-002: Deleting notes

The user can remove a note they no longer want. Because notes live only in local browser storage with no backup or export, deletion is final.

### US-004: Delete a note

**Priority:** high

> As a personal notes user, I want to delete a note I no longer need, so that my list only shows notes that matter to me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | a note exists in my list | I choose to delete it and confirm | the note is permanently removed from the list and from local browser storage |
| AC-008 | I have deleted a note | I reload the app | the deleted note does not reappear (there is no backup or restore) |

## EPIC-003: Flat note list and search

All notes appear in a single flat list ordered by most recently edited, with no folders, tags or categories. The user can search the list by matching note text (assumption).

### US-005: See all notes in a flat list ordered by most recently edited

**Priority:** high

> As a personal notes user, I want to see all my notes in one flat list with the most recently edited first, so that I can quickly find what I last worked on.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I have several notes | I open the app | all notes are shown in a single flat list ordered with the most recently edited note at the top |
| AC-010 | I am viewing the note list | I look at the list | there are no folders, tags or categories — only the flat list of notes (assumption) |
| AC-011 | I have no notes yet | I open the app | the list is empty and I am able to create a note |

### US-006: Search notes by matching text

**Priority:** high

> As a personal notes user, I want to search my notes by their text, so that I can find a specific note without scrolling the whole list.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I have several notes | I enter a search term | the list filters to show only notes whose text matches the term |
| AC-013 | I have an active search term | I clear the search | the full flat list of notes is shown again |
| AC-014 | no note text matches my search term | the search is applied | the list shows no matching notes |

## EPIC-004: Local device-only storage with no backup

Notes persist in the browser's local storage (IndexedDB) on the single device, with no server, no cloud sync, and no backup, export or import. The user has accepted the small risk of losing notes if browser data is cleared, in favour of simplicity. Cross-device sync and file export/import are out of scope.

### US-007: Notes persist locally on the device

**Priority:** critical

> As a personal notes user, I want my notes to be saved in the browser on this device, so that they are still there when I come back without needing an account or server.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I have created notes | I close and reopen the app in the same browser on the same device | my notes are still present exactly as I left them (stored in the browser's IndexedDB, assumption) |
| AC-016 | I am using the app | I save, edit or delete a note | the change is stored locally in the browser with no data sent to any server or cloud |

### US-008: Understand that there is no backup and clearing browser data loses notes

**Priority:** medium

> As a personal notes user, I want to know my notes exist only in this browser with no backup, so that I understand the accepted risk of loss and that there is no sync or export.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I am using the app | the browser's stored data for this app is cleared or the device/browser storage is lost | the notes are gone and cannot be recovered, because there is no backup, export or cloud copy (accepted risk) |
| AC-018 | I am using the app | I look for a way to sync to another device or export notes to a file | no such option is offered, as cross-device sync and export/import are out of scope |

## EPIC-005: Responsive, free web app with no sign-in

The app is delivered as a responsive web application for modern browsers (no native mobile or desktop app), is free with no payments or plans, and has no login, accounts or password lock.

### US-009: Use the app responsively in a modern browser

**Priority:** high

> As a personal notes user, I want the app to work well in my modern browser across screen sizes, so that I can use it comfortably on the device I have.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I open the app in a modern browser | I view it on a small (mobile) or larger (desktop) screen | the layout adapts responsively so notes, list and search remain usable |
| AC-020 | I want to use the app | I look for a native mobile or desktop app to install | none is provided — the app runs as a responsive web app in the browser (assumption) |

### US-010: Open the app with no login and no password lock

**Priority:** medium

> As a personal notes user, I want to use the app immediately without signing in or unlocking it, so that it stays simple for my private single-device use.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I open the app | it loads | I can use all features immediately with no account, login or password lock (assumption) |

### US-011: Use the app for free with no payments

**Priority:** low

> As a personal notes user, I want to use the app at no cost, so that I am never asked to pay or choose a plan.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I use any feature of the app | I create, view, edit, delete or search notes | no payment, billing, subscription or plan selection is ever requested (assumption) |
<!-- sdlc:auto:end epics -->

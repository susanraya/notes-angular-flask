# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

The product is a fully client-side, offline Angular SPA that stores notes only in browser IndexedDB on one device; there is no login and no note data ever leaves the browser.

Approved v1 architecture: single Angular 22 SPA handles create/view/edit/delete/search entirely in-browser against IndexedDB. No runtime backend serves notes. The approved Flask 3.0 + PostgreSQL 16 stack is retained as the official stack but holds no note data and is not deployed for this product. Hosting is a static Angular bundle in S3 served via CloudFront over HTTPS. Cross-device sync and file export/import are explicitly out of scope.

### ARCH-COMP-SPA · approved · source: architecture:component:spa

The Angular Notes SPA is the entire application logic layer, running in the browser.

Component: Angular Notes SPA (Angular 22). Renders the responsive UI; handles note create/view/edit/delete; orders the flat list by most recently edited; filters the list by search term. All logic executes client-side.

### ARCH-COMP-IDB · approved · source: architecture:component:idb

Browser IndexedDB is the sole persistence layer for notes, local to one device.

Component: Browser IndexedDB Store. Persists plain-text notes locally on the single device so notes survive app close/reopen in the same browser. Explicitly no server or cloud copy of note data.

### ARCH-COMP-CDN · approved · source: architecture:component:cdn

CloudFront delivers the static Angular bundle globally over HTTPS with caching.

Component: CloudFront Distribution (AWS CloudFront). Serves the compiled static Angular bundle worldwide over HTTPS, with caching, sitting in front of the S3 origin.

### ARCH-COMP-HOST · approved · source: architecture:component:host

S3 stores the compiled SPA files that CloudFront serves as origin.

Component: S3 Static Hosting (AWS S3). Stores the compiled Angular SPA files (HTML, JS, CSS) and acts as the origin for the CloudFront distribution.

### ARCH-PATH-001 · approved · source: architecture:critical_path:create_persist_note

Describes the create-and-persist flow for a note, entirely client-side.

Critical path: User types plain text; the SPA strips any non-text input; the note is written to IndexedDB with created/updated timestamps; the new note is shown at the top of the flat list (most-recently-edited ordering).

### ARCH-PATH-002 · approved · source: architecture:critical_path:search_filter

Describes the search/filter flow over the flat notes list.

Critical path: User enters a search term; the SPA filters notes whose text matches the term; clearing the search term restores the full, unfiltered list.

### ARCH-ENTITY-NOTE · approved · source: architecture:entity:note

The sole data entity in the system is a plain-text note with timestamps.

Entity: note — fields: id, text, created_at, updated_at. This is the only entity in the design; it lives exclusively in browser IndexedDB.

### ARCH-DEPLOY-TOPOLOGY · approved · source: architecture:deployment_nodes

Deployment is static-file hosting plus a CDN; all application logic and data run in the end user's browser.

Deployment nodes: (1) S3 Bucket — SPA origin, AWS S3, static file storage; (2) CloudFront Distribution — AWS CloudFront, global CDN over HTTPS; (3) User Browser — runs the Angular SPA and holds IndexedDB, modern web browser. No server-side application or database node is deployed for notes.

### ARCH-TECH-FRONTEND · approved · source: architecture:technology:frontend

Angular 22 was chosen for the frontend over React and Vue.

Technology decision: Frontend = Angular 22 (alternatives considered: React, Vue). Rationale given: Angular 22 builds the whole responsive SPA, holding all note logic, list ordering, search filtering and IndexedDB access client-side so the app runs with no backend.

### ARCH-TECH-BACKEND · approved · source: architecture:technology:backend

Flask 3.0 remains the approved backend stack but holds no note data and exposes no note endpoints in this design.

Technology decision: Backend = Flask 3.0 (alternatives considered: FastAPI, Django). Rationale given: Flask 3.0 is the approved backend; in this product it holds no note data and exposes no note endpoints, because all notes stay in the browser's IndexedDB per NFR-001.

**Related:** NFR-001

### ARCH-TECH-DB · approved · source: architecture:technology:database

PostgreSQL 16 is named as the approved database for completeness but stores no application data in this design.

Technology decision: Database = PostgreSQL 16 (alternatives: none needed for this product). Rationale given: PostgreSQL 16 is the approved database, named for completeness; no note data is stored server-side, so it holds no application data in this design.

### ARCH-TECH-CLOUD · approved · source: architecture:technology:cloud

AWS (S3 + CloudFront) was chosen for hosting over Netlify and Cloudflare Pages.

Technology decision: Cloud = AWS (alternatives considered: Netlify, Cloudflare Pages). Rationale given: AWS hosts the static Angular bundle in S3 and delivers it over HTTPS via CloudFront, which is cheap and reliable for a free app with no server workload.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Angular Notes SPA | Angular 22 | Renders the responsive UI, handles note create/view/edit/delete, orders the flat list by most recently edited, and filters by search term — all in the browser. | idb |
| idb | Browser IndexedDB Store | Browser IndexedDB | Persists plain-text notes locally on the single device so they survive app close/reopen in the same browser; no server or cloud copy. | — |
| cdn | CloudFront Distribution | AWS CloudFront | Serves the static Angular bundle worldwide over HTTPS with caching. | host |
| host | S3 Static Hosting | AWS S3 | Stores the compiled Angular SPA files (HTML, JS, CSS) as the origin for CloudFront. | — |

```mermaid
graph TD
  c_spa["Angular Notes SPA"]
  c_idb["Browser IndexedDB Store"]
  c_cdn["CloudFront Distribution"]
  c_host["S3 Static Hosting"]
  c_spa --> c_idb
  c_cdn --> c_host
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a note

User types plain text, the SPA strips any non-text input, writes the note to IndexedDB with timestamps, and shows it at the top of the flat list.

- **Components:** spa, idb
- **Modules:** note-editor.component, note.service, idb-repository
- **Key functions:** createNote(text), saveNote(note), putRecord(store, note), listNotesByUpdatedDesc()

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant S as NoteService
  participant D as IndexedDB
  U->>E: Type plain text and save
  E->>S: createNote(text)
  S->>S: Strip formatting, keep plain text only
  S->>D: put(note with created_at and updated_at)
  D-->>S: ok
  S->>D: list notes ordered by updated_at desc
  D-->>S: notes
  S-->>E: updated list
  E-->>U: New note shown at top
```

### Search and filter the flat list

User enters a search term, the SPA filters notes whose text matches; clearing the term restores the full list.

- **Components:** spa, idb
- **Modules:** note-list.component, search.pipe, note.service
- **Key functions:** searchNotes(term), filterByText(notes, term), clearSearch()

```mermaid
sequenceDiagram
  participant U as User
  participant L as NoteList
  participant S as NoteService
  participant D as IndexedDB
  U->>L: Enter search term
  L->>S: searchNotes(term)
  S->>D: read all notes
  D-->>S: notes
  S->>S: Filter where text contains term, keep updated_at desc order
  S-->>L: matching notes
  L-->>U: Filtered list - empty if none match
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| S3 Bucket (SPA origin) | AWS S3 | Static file storage | Managed by AWS | dev |
| CloudFront Distribution | AWS CloudFront | Global CDN over HTTPS | Managed by AWS edge | dev |
| User Browser | Angular SPA + IndexedDB | Modern web browser | Per device | dev |

| Source | Target | Protocol |
|---|---|---|
| CloudFront Distribution | S3 Bucket (SPA origin) | HTTPS |
| User Browser | CloudFront Distribution | HTTPS |

```mermaid
graph LR
  n_S3_Bucket__SPA_origin_["S3 Bucket (SPA origin)<br/>AWS S3"]
  n_CloudFront_Distribution["CloudFront Distribution<br/>AWS CloudFront"]
  n_User_Browser["User Browser<br/>Angular SPA + IndexedDB"]
  n_CloudFront_Distribution -->|"HTTPS"| n_S3_Bucket__SPA_origin_
  n_User_Browser -->|"HTTPS"| n_CloudFront_Distribution
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->

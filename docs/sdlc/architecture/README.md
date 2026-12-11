# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Fully client-side, offline notes app: an Angular 22 SPA stores plain-text notes in browser IndexedDB on one device with no runtime backend for notes.

All create/view/edit/delete/search operations run in the browser against IndexedDB; no note data leaves the browser. The approved Flask 3.0 backend and PostgreSQL 16 database are retained as approved stack but hold no note data and are not deployed as part of this product. The compiled Angular bundle is placed in Amazon S3 and delivered over HTTPS via Amazon CloudFront. Cross-device sync and file export/import are explicitly out of scope. Version 1, approved.

**Related:** REQ-STACK, REQ-SCOPE

### ARCH-COMP-SPA · approved · source: architecture:component:spa

Angular Notes SPA renders the responsive UI and handles all note operations in the browser.

Angular 22 SPA renders the responsive UI, handles note create/view/edit/delete, orders the flat list by most recently edited, and filters by search term -- all in the browser.

**Related:** REQ-FUNC-LIST-SEARCH, REQ-FUNC-WRITE, REQ-FUNC-DELETE

### ARCH-COMP-IDB · approved · source: architecture:component:idb

Browser IndexedDB persists plain-text notes locally on the single device.

Persists plain-text notes locally on the single device so they survive app close/reopen in the same browser; no server or cloud copy.

**Related:** REQ-FUNC-STORAGE, NFR-001

### ARCH-COMP-CDN · approved · source: architecture:component:cdn

CloudFront serves the static Angular bundle worldwide over HTTPS with caching.

AWS CloudFront Distribution serves the static Angular bundle worldwide over HTTPS with caching.

**Related:** REQ-STACK

### ARCH-COMP-HOST · approved · source: architecture:component:host

S3 stores the compiled SPA files as the CloudFront origin.

AWS S3 Static Hosting stores the compiled Angular SPA files (HTML, JS, CSS) as the origin for CloudFront.

**Related:** REQ-STACK

### ARCH-PATH-CREATE · approved · source: architecture:critical_path:create_and_persist

Creating a note: SPA strips non-text input, writes to IndexedDB with timestamps, shows it at top of list.

User types plain text, the SPA strips any non-text input, writes the note to IndexedDB with timestamps, and shows it at the top of the flat list.

**Related:** REQ-FUNC-WRITE

### ARCH-PATH-SEARCH · approved · source: architecture:critical_path:search_and_filter

Searching: SPA filters the in-browser note list by matching text; clearing restores the full list.

User enters a search term, the SPA filters notes whose text matches; clearing the term restores the full list.

**Related:** REQ-FUNC-LIST-SEARCH

### ARCH-ENTITY-NOTE · approved · source: architecture:entity:note

Single entity: note, with id, text, created_at and updated_at.

note: id, text, created_at, updated_at -- stored client-side in IndexedDB.

**Related:** REQ-FUNC-WRITE, REQ-FUNC-STORAGE

### ARCH-DEPLOY-NODES · approved · source: architecture:deployment_nodes

Three deployment nodes: S3 bucket as SPA origin, CloudFront as global CDN, and the user's browser running the SPA with IndexedDB.

- S3 Bucket (SPA origin): AWS S3, static file storage.
- CloudFront Distribution: AWS CloudFront, global CDN over HTTPS.
- User Browser: Angular SPA + IndexedDB, modern web browser.

**Related:** ARCH-COMP-HOST, ARCH-COMP-CDN

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decision:frontend

Angular 22 chosen to build the whole responsive SPA, holding all note logic client-side.

Angular 22 (alternatives considered: React, Vue). Angular 22 builds the whole responsive SPA, holding all note logic, list ordering, search filtering and IndexedDB access client-side so the app runs with no backend.

**Related:** REQ-STACK

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decision:backend

Flask 3.0 retained as approved backend but holds no note data or endpoints.

Flask 3.0 (alternatives considered: FastAPI, Django). Flask 3.0 is the approved backend. In this product it holds no note data and exposes no note endpoints, because all notes stay in the browser's IndexedDB per NFR-001.

**Related:** REQ-STACK, NFR-001

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decision:database

PostgreSQL 16 named as approved database but stores no application data in this design.

PostgreSQL 16 (no alternatives needed for this product). Named for completeness; no note data is stored server-side, so it holds no application data in this design.

**Related:** REQ-STACK, NFR-001

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decision:cloud

AWS (S3 + CloudFront) chosen to host and deliver the static bundle cheaply and reliably.

AWS (alternatives considered: Netlify, Cloudflare Pages). AWS hosts the static Angular bundle in S3 and delivers it over HTTPS via CloudFront, which is cheap and reliable for a free app with no server workload.

**Related:** REQ-STACK, ARCH-COMP-HOST, ARCH-COMP-CDN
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

<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- None needed for this product

## Decision Outcome

Chosen option: PostgreSQL 16, because PostgreSQL 16 is the approved database, named for completeness. No note data is stored server-side, so it holds no application data in this design.

## Consequences

It would sit unused; the real store is the browser's IndexedDB, which is where every note lives on the single device.
<!-- sdlc:auto:end adr -->
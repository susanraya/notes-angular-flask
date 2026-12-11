<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- FastAPI
- Django

## Decision Outcome

Chosen option: Flask 3.0, because Flask 3.0 is the approved backend. In this product it holds no note data and exposes no note endpoints, because all notes stay in the browser's IndexedDB per NFR-001.

## Consequences

The backend is effectively inert here; retaining it adds no value for this offline app but is kept because it is the approved stack.
<!-- sdlc:auto:end adr -->
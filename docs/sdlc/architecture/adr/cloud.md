<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Netlify
- Cloudflare Pages

## Decision Outcome

Chosen option: AWS, because AWS hosts the static Angular bundle in S3 and delivers it over HTTPS via CloudFront, which is cheap and reliable for a free app with no server workload.

## Consequences

S3+CloudFront requires a little more setup than a one-click static host, but fits the approved AWS choice and scales globally with no servers to manage.
<!-- sdlc:auto:end adr -->
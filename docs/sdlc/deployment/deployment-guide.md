# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| S3 Bucket (SPA origin) | AWS S3 | Static file storage | Managed by AWS | dev |
| CloudFront Distribution | AWS CloudFront | Global CDN over HTTPS | Managed by AWS edge | dev |
| User Browser | Angular SPA + IndexedDB | Modern web browser | Per device | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://pf1e306317c43.dshared.amplifyapp.local

**Backend URL:** https://f1e306317c43.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_f1e306317c43

**Version:** e69c346fd902

**Commit:** `e69c346`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_S3_Bucket__SPA_origin_["S3 Bucket (SPA origin)<br/>AWS S3"]
  n_CloudFront_Distribution["CloudFront Distribution<br/>AWS CloudFront"]
  n_User_Browser["User Browser<br/>Angular SPA + IndexedDB"]
  n_CloudFront_Distribution -->|"HTTPS"| n_S3_Bucket__SPA_origin_
  n_User_Browser -->|"HTTPS"| n_CloudFront_Distribution
```
<!-- sdlc:auto:end topology -->

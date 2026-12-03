---
name: reference-domene-dns
description: aprikosventure.com — domenet er registrert hos Hostinger, nettsiden hostes på Netlify; DNS må peke til Netlify
metadata:
  type: reference
---

- **Domene:** registrert hos Hostinger (utløper 2027-06-19), navneservere `ns1/ns2.dns-parking.com` (Hostinger DNS).
- **Nettside:** hostes på Netlify (prosjekt `aprikosventure`, `aprikosventure.netlify.app`). Netlify har gyldig Let's Encrypt-sertifikat for `aprikosventure.com`.
- **Riktige DNS-poster:** apex `A` → `75.2.60.5` (Netlify load balancer), `www` `CNAME` → `aprikosventure.netlify.app`.

**Hendelse 2026-12-03:** «Tilkoblingen din er ikke privat» på aprikosventure.com. Årsak: DNS pekte til Hostingers egen CDN (`92.113.x.x`, `www` → `*.cdn.hstgr.net`), som serverte en gammel Hostinger-side fra 2024 med sertifikat utløpt 2025-03-07. Koden/Netlify var i orden.

**Rotårsak:** Hostinger-kontoen har fortsatt et gammelt webhotell «aprikosventure.com» (PHP/HTML, Cloud Startup, opprettet 2022-06-19) med Hostinger-CDN slått på. Det var CDN-en som skrev `…cdn.hstgr.net`-postene. Rettet 2026-12-03: apex `ALIAS @` → `apex-loadbalancer.netlify.com`, `www` `CNAME` → `aprikosventure.netlify.app`, CDN slått av på webhotellet. **Trykk aldri «Connect domain» på det webhotellet i hPanel**, for da kommer Hostinger-postene tilbake.

**Slik feilsøkes det:** `dig +short A aprikosventure.com` og `curl -sI -k https://aprikosventure.com` — headeren `platform: hostinger` betyr at DNS peker feil. Rett i Hostinger hPanel → DNS-sone, og slå av Hostinger-hosting/CDN for domenet.

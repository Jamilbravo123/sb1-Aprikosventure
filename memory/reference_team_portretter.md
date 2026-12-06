---
name: reference-team-portretter
description: Teamportrettene har felles bakgrunn og utsnitt, laget med scripts/team-portrait.swift — bruk samme skript for nye medlemmer
metadata:
  type: reference
---

Teamkortene (`src/components/sections/team/team.data.ts`) bruker bilder i `src/assets/images/team/`
som alle har samme midnattsblå bakgrunn (radial gradient `2c3a52` → `0f141d`; brun `4a443d` ble forkastet av brukeren) og samme utsnitt
(ansiktet ~20 % av høyden, sentrert ~34 % fra toppen, 640×800 = kortets 4:5-format). Innført 2026-12-06
fordi originalene hadde vidt forskjellige bakgrunner (gate, kjøkken, kontor).

**Hvordan:** `swift scripts/team-portrait.swift <original> src/assets/images/team/<navn>.jpg 2c3a52 0f141d`
— macOS Vision fjerner bakgrunnen lokalt (ingen opplasting til tredjepart), ansiktsgjenkjenning styrer utsnittet.
Originalene ligger fortsatt i `src/assets/images/hero/`.

**Hvorfor dette er verdt å vite:** Ikke legg inn et nytt portrett rått — da brytes det ensartede uttrykket.
Liggende/lavoppløste originaler (som Roberts) får kroppen tonet ut nederst; det skjules av kortets tekstgradient.
Ingen `object-top`-unntak per person trengs lenger i `TeamMemberCard.tsx`.

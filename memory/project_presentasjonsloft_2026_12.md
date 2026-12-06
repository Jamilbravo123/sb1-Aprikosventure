---
name: project-presentasjonsloft-2026-12
description: Presentasjonsløft av hjemmesiden 2026-12-06 — ensartede logoer, status+bevis på venture-kort, bevislinje i hero, tekstbytter; åpne punkter (gamle nyheter, markedsfortelling)
metadata:
  type: project
---

# Presentasjonsløft 2026-12-06

Etter en designgjennomgang («er vi på internasjonalt høyt nivå?») ble svaret «nesten — mangler bevis og
konsistens, ikke stil». Gjort, i prioritert rekkefølge:

**Portefølje (`PortfolioSplit.tsx`)**
- Alle logoer vises i én lys tone (CSS-filter) og får egne farger ved hover. Høyder per logo i `logoHeight`.
  Nye logoer: `venturetoken-mark-line.svg` (strekversjon — 3D-ikonet blir en klump i én tone),
  `mashwara-wordmark-trimmed.png`, `aprikosmedical-logo-white.svg` (fra aprikosmedical.com; den gamle PNG-en var 128×72).
- Kortene viser statusmerkelapp (`statusText`/`launchDate`) + ett bevispunkt (`proof`) + markedskoder (`regions`).
  **Ikke emoji-flagg** — Windows viser dem som bokstaver. Nayapaisa har bevisst tom `regions` (NOC-hensyn).
- Kategorier med ett venture hver (PropTech + Brands) deler én rad på desktop (`groupForDesktop`).
- Bevispunktene er hentet fra eksisterende data/nyheter — legg aldri inn bevis som ikke kan dokumenteres.

**Hero:** bevislinje «MiCA-notified token (Venturetoken) · Licensed distributor, Punjab (Mashwara MED · Pakistan) ·
MDR-certified devices (Aprikos Medical) · BaFin tied agent (ShippingX)» (`PROOF_POINTS` i `HeroProof.tsx`) — skal alltid
matche det kortene sier. Jamil 2026-12-06: Pakistan-lisensen skal med, og samme selskap skal ikke stå to ganger
(«Listed on NBX» ble byttet ut). Skrivemaskinen starter med «CO-FOUND»
ferdig skrevet (aldri tom boks). Scroll-indikatoren er fjernet.

**Tekst:** generiske fraser byttet ut (VentureModel «One Playbook, Every Venture», portefølje-, team-, nyhets- og
kontaktundertekster). US-staving («license»). Undertekst-farge byttet fra blågrå `slate-400` til nøytral `neutral-400`.
**«How we work»:** de skrå eventbildene er fjernet (lav kvalitet, «scrapbook»).

**Åpne punkter (brukerens valg):**
- ✅ Markedsfortelling avklart 2026-12-06: «Two Markets»-tittelen fjernet; «6 Markets» → fjernet fra forsiden (byene i hero sier det); investorsiden (`RegisterLanding`) viser «3 Countries» = Oslo | Berlin | Lahore.
  «6» hadde ingen dokumentert kilde. Berlin er forankret i ShippingX Platform GmbH (Tyskland). Dubai er ute.
- ✅ Teamtitler ryddet 2026-12-06: Farooq og Vishal «Partner & Venture Builder», Robert «Venture Builder».
- BMCP vises som tekst — logo kun hvis BMCP selv sender den (regulert selskap, krever tillatelse).

Relatert: [[project-portefolje-oktober-2026]], [[copy-hero-tagline]], [[reference-team-portretter]]

## Nyhetsutkast og forhåndsvisning (2026-12-06)
- Utkast legges i `src/data/news-drafts.local.json` (git-ignorert via `*.local.json`). `useNews` fletter dem inn
  **kun i `npm run dev`** — aldri i prod-bygg. Publisering = insert i Supabase `news` med `is_published=true`.
- Lokal forhåndsvisning med ekte nyheter krever `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` som env ved oppstart
  (den offentlige anon-nøkkelen ligger i prod-bundlen; skriv den ikke til fil).
- Venture-merket på en nyhet utledes av tittelen (`ventureFromTitle` i `News.tsx`): «Aprikos Venture» → Aprikos Venture (siste fallback).
- Jamil 2026-12-06: TomErik-nyheten skal **bare** si pilot hos utvalgte kunder — ikke Fjord, eierandel eller beløp.
- Jamil 2026-12-06: **ikke skriv «investor day»** om Nayapaisa-relaterte presentasjoner — kall det presentasjon for partnere. Nayapaisa skal likevel nevnes i tittelen (Jamil: «for generell» uten). Endelig tittel: «Jamil Rehman Presents Nayapaisa to Partners at NBX» (ikke «potential» i tittelen; står i teksten).
  Nayapaisa skal ikke markedsføres mot investorer før NOC. Bilder med lesbare Nayapaisa/Pakistan-lysbilder får bakgrunnen gjort uskarp.
- ✅ Publisert 2026-12-06: Sara CEO, TomErik-pilot, Nayapaisa-partnerpresentasjon 19.11 (med bilde), NBX-JV + NOC 09.11
  (NewsWeb 685987). Insert gikk via Supabase CLI (`supabase db query --linked`, prosjektet er linket) — MCP-OAuth trengtes ikke.

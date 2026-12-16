# Slik bidrar du til NAViger

Takk for at du vil hjelpe. Alt foregår på norsk, og alt foregår her —
i dette repoet, åpent, så andre kan bygge videre på det du gjør.

## Før du begynner

- Les [LICENSE.md](LICENSE.md). Bidrag gis til fellesskapet i dette repoet.
- Les advarselen i [README.md](README.md): innholdet er ikke faglig godkjent.
- Aldri legg inn ekte saker eller personopplysninger. Kun syntetiske eksempler.

## Melde feil eller komme med innspill

Bruk issue-malene. Velg riktig type:

- **Feil i kode** — hva skjedde, hva ventet du, hvordan gjenskape det
- **Språk** — tekst som er uklar, tung eller feil, med forslag til bedre ordlyd
- **Faglig innspill** — krever kilde (lov, forskrift, rundskriv, nav.no).
  Uten kilde kan innspillet diskuteres, men aldri merkes som godkjent
- **Tilgjengelighet** — hva du brukte (enhet, hjelpemiddel), hva som stoppet deg

## Sende inn endring (pull request)

1. Fork repoet eller opprett en gren.
2. Gjør én avgrenset endring. Små pull requests vurderes raskest.
3. Kjør testene: `cd app && node test.mjs` — alle skal bestå.
4. Beskriv på norsk: hva, hvorfor, og hvilken kilde eller test som dekker det.
5. `main` er beskyttet. Ingen kan pushe direkte — alt går via pull request
   med godkjenning fra Reite Media.

## Fagtekster og akuttstier — strengere regler

- Faglig innhold godkjennes kun av navngitt fagkontrollør sammen med
  Reite Media. En pull request alene godkjenner ingenting faglig.
- Akuttstiene røres ikke uten eget vedtak. De inneholder i dag kun
  identifikatorer — ingen nødtekst, numre eller råd — og slik blir det
  til fagkontrollen er på plass.
- Er du i tvil om noe er faglig innhold: spør i en issue først.

## Kode — husregler

- Publisert versjon er statisk, offline og uten LLM. Forslag som bryter
  det, avvises — det er et bevisst produktvedtak, ikke en mangel.
- Ingen nye avhengigheter uten begrunnelse i pull requesten.
- Ingen nettverkskall, ingen lagring av brukerdata.

## Oppførsel

Vi mistenker ikke onde hensikter med en gang. Vær saklig, anta god vilje,
og kritiser tekst og kode — ikke folk. Folk som bruker NAViger er ofte i en
vanskelig situasjon; det preger hvordan vi skriver og snakker her.

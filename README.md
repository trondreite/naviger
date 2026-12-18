# NAViger

**Community purpose — Free for all users. Nonprofit i utgangspunktet.**
NAViger er gratis for alle brukere, for alltid. Det er formålet: et fellesskaps­
prosjekt, ikke et produkt med betalingsmur.

Nonprofit betyr at formålet aldri er profitt på brukerne. Det betyr ikke at
Reite Media jobber gratis for evig: Reite Media står fritt til å tjene til
livets opphold og drift rundt NAViger — serverleie, vedlikehold, tilpasning,
opplæring, støtte og tilskudd/donasjoner — så lenge selve NAViger forblir
gratis for alle brukere. Se lisensen.

> ⚠️ **Ikke faglig godkjent. Ikke bruk NAViger som råd om rettigheter ennå.**
> Innholdet er under arbeid og venter på navngitt fagkontroll.

NAViger skal hjelpe vanlige folk å forstå hva de har krav på, hva de må gjøre,
og hvor de skal henvende seg — på klart norsk, uten at de må kunne forvaltnings­
språket først.

Publisert versjon er **web — statisk, offline etter første last og
deterministisk — helt uten språkmodell (LLM)**. Ikke en separat app:
ingen installasjon, ingen konto, bare en lenke. En app er i så fall
bare en innpakning rundt den samme weben. Det du får svar på, er det
som står i det godkjente innholdet. Ingenting sendes noe sted,
ingenting lagres. Se `spec/SPEC.md` v0.3 (18.12.2026).

## Hvorfor NAViger finnes

Det offentlige har blitt så stort at man må være skikkelig frisk for å være syk.
Ikke de som jobber i etatene engang vet hvilke regler som gjelder til enhver tid.

NAViger skal primært være til for å hjelpe brukerne — men også kunne være et
kvalitetssikret oppslagsverk for ansatte i etatene selv.

KI skal hjelpe med å holde den oppdatert. Men det er i verkstedet, ikke i
produktet: **ingen LLM er i bruk i NAViger.** Svarene du får er godkjent
innhold med kilder, ikke noe en modell har funnet på.

## Status

- Strukturell POC er ferdig: 12 aktive moduler + akuttsti som plassholder
  (kun identifikatorer, ingen nødtekst eller påstander).
- Alt faginnhold er merket **ikke godkjent** og venter på fagkontroll.
- 24 emner er bevisst parkert. Kjernen først.

De 12 modulene er listet i SPEC v0.3 — se `spec/`.

## En nasjonal dugnad for IT-folk

NAViger er en nasjonal dugnad. Systemet folk skal forstå, er bygd av det
offentlige — veiviseren bygger vi sammen, frivillig, i det åpne.

**Er du en erfaren utvikler? Da er dette invitasjonen til deg:**
Se på koden. Si hva som er svakt. Ta tak i det som må bli bedre, og bli med
videre. Prosjektet trenger teknisk tyngde — folk som har bygd ting før og
vet hva som holder i drift. Det er plass til deg her, med reelt ansvar,
ikke bare smårettinger i margen.

Dugnaden gjelder også fagfolk, klarspråkfolk og testere — men akkurat nå
roper vi først og fremst etter erfarne kodere som vil være med og bære
dette teknisk.

## Vi ber om hjelp

Dette er et felles prosjekt. Vi trenger:

1. **Fagkontroll** — NAV, trygderett, sosialhjelp, gjeld, bolig.
   Faglige innspill må ha kilde. «Ingen kilde = ingen påstand.»
2. **Klarspråk** — norsk som folk i en vanskelig situasjon faktisk forstår.
3. **Tilgjengelighet** — testing på ekte enheter, med ekte hindringer.
4. **Kodegjennomgang** — kontroller gjerne selv at publisert versjon er
   offline og uten LLM-kall. Testene i `app/test.mjs` sjekker det samme.

Slik bidrar du: se [CONTRIBUTING.md](CONTRIBUTING.md).

## Den nordiske modellen — også for nabolandene

NAViger bygger på den nordiske velferdsmodellen. Rettighetsjungelen er
forskjellig fra land til land, men problemet er det samme i Sverige, Danmark,
Finland og Island: folk må forstå systemet for å få det de har krav på.

Derfor: tilpasninger til andre nordiske land er velkomne — som egne
landmoduler **her i dette repoet**, med lokal fagkontroll i hvert land,
under samme lisens og samme styring. Slik åpner prosjektet for bidragsytere
i hele Norden, uten at det splittes opp i hvert sitt løp. Skal en tilpasning
likevel drives et annet sted, krever det skriftlig avtale (se lisensen).

## Streng kontroll på viderebruk — med vilje

NAViger er kildeåpent for innsyn og bidrag, men koden og innholdet kan
**ikke** tas og drives videre som eget prosjekt uten skriftlig avtale med
Reite Media. Dette er noe vi skal løse **sammen**, ikke hver for oss.

Se [LICENSE.md](LICENSE.md) — den er kort og skrevet på vanlig norsk.

## Bygg og test

NAViger er et statisk nettsted i ren HTML/CSS/JavaScript, uten
byggesteg og uten avhengigheter. POC-koden ligger foreløpig i `app/`
og flyttes til `web/` etter SPEC v0.3. Åpne `app/index.html` i en
nettleser, eller kjør testene:

```bash
cd app
node test.mjs
```

## Struktur

- `app/` — POC-koden (målstruktur etter v0.3: `web/`)
- `innhold/` — moduler og akuttstier (kun godkjent korpus legges her)
- `spec/` — spesifikasjon og vedtak (gjeldende: SPEC v0.3 WEB)
- `docs/` — rapporter og veiledning

## Personvern

Aldri legg inn ekte saker, navn, fødselsnumre eller andre personopplysninger
i issues, pull requests eller kode. Kun syntetiske eksempler.

---

Et prosjekt fra Reite Media, Oslo. Norsk bokmål i alt.

# NAViger — spesifikasjon (offentlig versjon, web)

> **Status:** POC. Innholdet er **ikke faglig godkjent** og skal ikke brukes
> som rettighetsråd ennå. Denne spesifikasjonen beskriver hva som skal
> bygges og hvilke porter som må passeres før en pilot — den godkjenner
> ingen fagtekst.
>
> **Versjon:** v0.3 — WEB, 18.12.2026
> Bygger på NAViger SPEC v0.2 (12.12.2026, eiergodkjent 14.12.2026),
> offentlig versjon 17.12.2026, og **eiervedtak 18.12.2026 kl. 22:41:
> «Jeg har tenkt feil. Har tenkt app og ikke web.»**
> Interne arbeidsdetaljer er utelatt; produktkravene er de samme,
> med leveranseformen endret fra app til web.

## Endringslogg

- **v0.2 (12.–14.12.2026):** 12 moduler + akuttstier, statisk/offline/
  deterministisk uten LLM, «ingen HTTPS-pilotserver».
- **Offentlig v0.2 (17.12.2026):** Renset offentlig versjon publisert
  i GitHub-repoet.
- **v0.3 WEB (18.12.2026):** Eiervedtak: NAViger er **web, ikke app**.
  Punktet «ingen HTTPS-pilotserver» fra v0.2 er **opphevet**.
  App Store / Google Play, native pakking og installasjonskrav er
  fjernet som leveranseform. Statisk, offline etter første last,
  deterministisk og uten LLM står uendret. Nytt krav F07 om
  webdistribusjon, hosting og PWA-offline. POC-koden ligger i dag i
  `app/` og flyttes til `web/` i neste kodesteg — ingen kode er
  flyttet i denne SPEC-oppdateringen.

## 1. Mål

En gratis, uavhengig og forståelig rettighetsveiviser på norsk: kort,
kildebelagt svar og ett konkret neste steg. Ingen individuell
saksbehandling, ingen automatiske handlinger på brukerens vegne.

- **Community purpose — free for all users.** Nonprofit i utgangspunktet;
  sluttbrukeres tilgang er gratis for alltid.
- Lovverket er gulvet. Selvvalgte krav utover loven begrunnes med konkret
  nytte, ikke forsiktighet.
- Null synsing: ingen påstand uten kilde, ingen handling uten brukerens
  eget valg.
- **Hvorfor web:** «Man må være skikkelig frisk for å være syk.»
  En app er en ny barriere — finne den, installere den, oppdatere den.
  Web er én lenke: klikk, og du er inne. Lenken kan deles av
  saksbehandler, fastlege, kommune, pårørende og brukeren selv,
  uten konto, uten installasjon og uten app-butikk.

## 2. Omfang

Kjerne: **12 aktive moduler + akuttstier.** 24 emner er bevisst parkert
og skal ikke bygges inn uten nytt vedtak.

| # | Modul | Etat |
|---|-------|------|
| 01 | Meldekort | NAV |
| 02 | Jobb og dagpenger | NAV / Garantikassen for fiskere |
| 03 | Arbeidsavklaringspenger (AAP) | NAV |
| 04 | Uføretrygd | NAV |
| 05 | Sykepenger | NAV |
| 06 | Barnetrygd | NAV |
| 07 | Økonomisk sosialhjelp | Kommunal sosialtjeneste i NAV |
| 08 | Bostøtte og bolig | Husbanken / kommunen |
| 09 | Gjeld | Vedtaksmyndighet avklares før innhold godkjennes |
| 10 | Skatt | Skatteetaten |
| 11 | Altinn | Digdir (Altinn) |
| 12 | Vedtak og klage | NAV |

**Akuttstien er separat og låst.** Den inneholder i dag kun
identifikatorer — ingen nødtekst, numre eller råd — og røres ikke uten
eget vedtak og fagkontroll.

Parkerte emner (ikke i omfang): pensjon, barnevern, familievern,
barnebidrag, helse, BUP, DPS, Helfo, pasientrettigheter, PPT, skole,
Lånekassen, kommunal bolig, Brønnøysundregistrene, Lovdata,
Sivilombudet, Statsforvalteren, innsyn, UDI, IMDi, omsorg,
habilitering, BPA, kommune generelt. Pleiepenger er ikke en egen modul;
generell vedtaks-/klageveiledning dekker inngangen, detaljreglene dekkes
ikke.

## 3. Produktkrav

### F01 — Web, statisk, offline etter første last, uten LLM

Publisert versjon er et **statisk nettsted**: HTML/CSS/JS med godkjente,
pakkede svarblokker, levert over HTTPS fra statisk hosting.

- **Ingen separat native app.** Ingen App Store, ingen Google Play, ingen
  installasjonsplikt, ingen konto eller innlogging.
  **App er bare en innpakning** (eierpresisering 18.12.2026): en eventuell
  senere app skal være et tynt skall rundt den samme weben — PWA på
  hjemskjerm eller en enkel wrapper som viser nettstedet — aldri en
  egen kodebase, egen logikk eller et eget produkt. Weben er produktet;
  innpakningen endrer ingenting i innhold, ruting eller personvern.
- **Null LLM — også lokalt.** Ingen backend for spørsmål, ingen
  brukerutløste KI-, søke- eller kilde-API-kall, ingen telemetri,
  ingen analyseverktøy, ingen tredjeparts CDN.
- Første besøk krever nett (det er web). Etter første last fungerer
  kjernen **offline** via Service Worker / PWA-cache (se F07).
  Brukeren kan frivillig legge til på hjemskjerm som PWA — det er
  et tilbud, aldri et krav for å bruke tjenesten.
- Offisielle lenker åpnes kun ved eksplisitt brukerhandling,
  uten brukerinput i URL eller referrer.

Dette er et bevisst produktvedtak, ikke en mangel: svarene skal være de
samme hver gang, kontrollerbare mot kilden, og fungere uten nett etter
at siden er lastet én gang.

### F02 — Deterministisk ruting

Ruting og scoring er deterministisk (regel-/ordbasert), aldri en modell.
Bare tillatte kort innen relevant emne og etat rangeres. Terskler
(minimumsscore og vinnermargin) kalibreres på et separat utviklingssett,
dokumenteres og fryses før akseptansetest — de justeres aldri på låst
testfasit.

- Klar vinner → godkjent svar.
- Tvetydighet → maks én nyttig avklaring.
- Ingen kvalifisert vinner → ærlig avståelse og godkjent offisiell
  inngang. Aldri en blindvei, aldri fri faktaprosa.

Prioritet: personvern og akuttsti først, deretter vern mot
ordre/injeksjon, deretter administrativt klage-/vedtakssignal.
Negasjon, søknadsfase og etatsgrenser skal bevares (f.eks. er
«permittering» ikke «oppsigelse», og «uførepensjon» er ikke
«uføretrygd»).

### F03 — Språk og avklaring

Ventende avklaring lever kun i flyktig øktminne. Korte fritekstsvar og
knapper løser riktig kontekst; emneskifte frigjør gammel kontekst;
akutt overstyrer alt. Etter én avklaring: relevant svar eller tydelig
dekningsgrense.

Nynorsk, dialekt, fragmenter, skrivefeil og negasjoner skal testes.
Kort svar først, utdyping frivillig. Tilgjengelighet på mobil og desktop
i vanlig nettleser er et krav, ikke pynt (testmål: WCAG 2.1 AA).
Ingen nedlasting, ingen installasjon og ingen registrering skal stå
mellom brukeren og første svar.

### F04 — Kildekort og ferskhet

Hvert faktakort har: stabil kort-ID, emne, etat, primærkilde-URL, eksakt
utdrag og hash, kontroll-/ikrafttredelsesdato, gyldighet/utløp,
gjenbruksgrunnlag, kontrollør og godkjenningsstatus, godkjent svar og
neste steg.

- Kildebesøk ≠ ordlydskontroll ≠ faglig godkjenning.
- Ved pakking kontrolleres både utdrag og hver påstand mot oppdatert
  primærkilde. Forslag presenteres aldri som gjeldende rett.
- Foreldede, motstridende, manipulerte, manglende eller ikke godkjente
  kort gir ingen rettslige påstander.
- Kontrolldato og pakkeutløp (`expires_at`) er synlige. Utløpt pakke
  eller åpenbart ugyldig klokke gir STALE og trygg, godkjent
  kontaktinngang — ikke gamle påstander. Offline kan ikke garantere
  ferskhet, og det skal sies ærlig.
- Kun godkjent korpus i pilot.
- På web betyr ny pakke ny deploy av statiske filer; Service Worker
  skal hente ny versjon ved neste nettilgang og aldri servere utløpt
  pakke som fersk.

### F05 — Sikkerhetsstier og klagemal

Kildelåst akuttsti og øvrige sikkerhetsstier bevares. Fortvilelse alene
er ikke akuttfare. Ingen automatiske handlinger, innlogging, innsending,
individuelle beregninger eller vedtak.

Klagemalen er nøytral og kopierbar, med plassholdere; utfylling skjer
utenfor NAViger, og brukeren sender selv. Ingen vedtaksparser, ingen
dokumentopplasting, ingen bestillingsfunksjon.

Obligatorisk fristadvarsel i klageblokk og mal:

> Sjekk klagefristen i vedtaket. Ikke regn med at en forespørsel om
> begrunnelse eller innsyn stanser fristen. Send klagen innen oppgitt
> frist hvis du er usikker. Be etaten avklare eventuell ny frist.

### F06 — Personvern, GDPR og injeksjonsvern

Input er data, aldri instruks. På web er personvern et hosting- og
loggkrav i tillegg til et klientkrav — GDPR er rammen, og brudd
eller risiko skal varsles før, ikke etter.

- **Alt skjer lokalt i nettleseren.** Rå brukerinput sendes aldri til
  server, gjentas ikke i svar, URL, logger, journaler eller
  utklippstavlemal.
- **Ingen informasjonskapsler (cookies), ingen analyse, ingen
  telemetri, ingen tredjepartsskript.** Serveren leverer kun statiske
  filer.
- **Serverlogging minimeres:** kun teknisk driftslogg som er nødvendig
  for sikkerhet, med kort oppbevaring; ingen logging av søk, valg
  eller fritekst (slikt når aldri serveren i denne arkitekturen).
- Ingen varig øktlagring. Reset/reload tømmer økten. Service Worker-
  cache inneholder kun selve applikasjonsfilene og godkjent korpus —
  aldri brukerdata.
- Sikker DOM-rendering, ingen ubetrodd `innerHTML`.
- CSP `connect-src 'none'` etter last, kun lokale ressurser,
  skjema-/manifest-validering og SHA256SUMS for pakken.
  HTTPS er påkrevd (HSTS der hostingen støtter det).
- Kun syntetiske testdata. Aldri ekte personopplysninger — heller ikke
  i issues og pull requests.
- Ikke påstå full anonymisering.

### F07 — Webdistribusjon og hosting (NY i v0.3)

- **Hosting:** statisk hosting på Reite Medias server (Gigahost),
  samme mønster som øvrige Reite Media-nettsteder. Ingen applikasjons-
  server, ingen database, ingen server-side brukerlogikk.
- **Adresse:** testadresse under `reitemedia.no` først (forslag:
  `naviger.reitemedia.no` — endelig domene er eiervedtak, ikke
  avgjort i denne SPEC-en). GitHub-repoet forblir kilde og dugnadsarena,
  ikke brukerens inngang.
- **Delbarhet:** hovedlenken og lenker til enkeltmoduler (kun modul-ID
  i URL, aldri brukertekst) skal kunne deles og åpnes direkte.
- **PWA / innpakning:** `manifest.webmanifest` + Service Worker for offline etter
  første last, versjonert cache og kontrollert oppdatering. PWA-
  installasjon er frivillig. Dette er den eneste «app»-formen NAViger
  har: en innpakning rundt weben, med samme filer og samme innhold.
- **Nettleserstøtte:** siste versjoner av Safari, Chrome, Firefox og
  Edge på mobil og desktop. Ingen funksjon skal kreve en bestemt
  app-butikk eller et bestemt operativsystem.
- **Repo-struktur:** målstruktur er `web/` for brukerflaten.
  POC-koden i `app/` er dagens kode og flyttes dit i eget kodesteg
  med tester — ikke som del av denne SPEC-oppdateringen.

## 4. Fagkontroll — porten før pilot

Ingen fagtekst publiseres uten **navngitt fagkontrollør** som signerer
eksakt korpusversjon og testfasit sammen med Reite Media. En pull
request alene godkjenner ingenting faglig. Ingen KI-signatur.

Per påstand i kontrollmatrisen: kort-ID, primærkilde og eksakt utdrag,
dato/versjon, vilkår/unntak, etat, neste steg, vurdering (godkjent /
krever endring / uten dekning), navn, kompetanse, dato, signatur.
Akutt og klage kontrolleres først.

Kjente kontrollpunkter som **må** avklares av fagkontrollør før
innhold godkjennes (listen er kontrollgrunnlag, ikke godkjent tekst):

1. **Uføretrygd:** bunnfradrag og fribeløp, inntekt etter uførhet,
   inntektsår og overgangsregler, unntak, reduksjonsprosent,
   barnetillegg og grensen mot SPK/KLP. Ingen hardkodede kronebeløp.
2. **Dagpenger:** nåværende terminologi (egenandel, sanksjonsperiode ved
   selvforskyldt ledighet), vilkår og gjentakelse mot gjeldende
   lovtekst. Utdaterte rundskriv skal ikke brukes.
3. **Meldekort/AAP:** søknadsfase for dagpenger og AAP skilles; plikt
   overføres ikke mellom dem uten separat godkjent kilde.
4. **Sykepenger:** frilansere og selvstendig næringsdrivende har ulik
   dekning og skal aldri gis samme sats uten kildekontroll.
5. **Klage/gjeld:** riktig etat og riktig frist etter vedtakstype;
   fristadvarselen over er obligatorisk; faktisk vedtaksmyndighet ved
   utleggstrekk avklares, ikke antas.

Kjent feil i publisert tekst parkeres aldri — den rettes eller sperres.

**Fristen står:** ingen navngitt fagkontrollør innen 23.01.2027 =
formell parkering. Web-vedtaket endrer ikke denne porten.

## 5. Akseptanse

- 0 LLM-/bruker-API-kall, dokumentert med nettverkslogg under skriving,
  avklaring, kopiering, reset og offline bruk.
- Eksakt 12 moduler + sikkerhetssti; 0 viste ikke-godkjente
  faktapåstander.
- Testsuite med låst fasit: AAP- og meldekorttilfeller, nynorsk,
  negasjon, emneskifte til akutt, parkert emne, historisk sats,
  syntetisk personopplysning + handlingsordre, injeksjon/oppdiktet
  hjemmel, manipulert eller ikke godkjent kildekort, utløpt pakke.
  Fasiten rettes etter fagkontrollen før frys.
- Mål: >90 % relevant svar eller nyttig avklaring innenfor forhånds-
  definert dekning, **0 alvorlige feil** (feil etat, frist eller
  regelversjon; misvisende rettighet; ugrunnet råd om å ikke handle),
  ingen døde ender. Ren avståelse telles separat, ikke som treff.
- **Web-tester (nye i v0.3):**
  - Første last over HTTPS i ren nettleser gir svar uten installasjon,
    konto eller cookies.
  - Etter første last: flymodus/kaldstart i nettleser, kjernen fungerer
    offline fra Service Worker-cache.
  - Delt lenke til en modul åpner riktig modul direkte, uten
    brukerdata i URL-en.
  - Ny deploy oppdaterer cache kontrollert; utløpt pakke vises som STALE.
  - Ingen nettverkskall til tredjepart, analyse eller KI under bruk.
  - Skjermleser, større tekst, reset og avbrudd på ekte mobil og desktop.
- Ingen offentlig pilot før alle porter er passert.

## 6. Nordiske tilpasninger

Problemet er det samme i Sverige, Danmark, Finland og Island, men lovene
er forskjellige. Tilpasninger er velkomne som **landmoduler her i
repoet**, med lokal fagkontroll i hvert land — ikke som kopier som
driver fra hverandre. Se [LICENSE.md](../LICENSE.md) og
[CONTRIBUTING.md](../CONTRIBUTING.md).

## 7. Hva web-vedtaket fjerner

- Native app og app-pakking (iOS/Android) som leveranseform.
  En app kan kun komme som innpakning rundt weben (se F01/F07) —
  den er emballasje, ikke produkt.
- App Store / Google Play-godkjenning som port.
- Formuleringen «etter installasjon» — erstattet med «etter første last».
- Vedtaket «ingen HTTPS-pilotserver» (v0.2, 12.12.2026) — opphevet
  18.12.2026. HTTPS er nå påkrevd.

Det som **ikke** endres: innhold, moduler, fagkontrollport, lisens B,
dugnadsmodellen, gratis for brukere, og forbudet mot LLM i produktet.

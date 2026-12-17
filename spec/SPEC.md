# NAViger — spesifikasjon (offentlig versjon)

> **Status:** POC. Innholdet er **ikke faglig godkjent** og skal ikke brukes
> som rettighetsråd ennå. Denne spesifikasjonen beskriver hva som skal
> bygges og hvilke porter som må passeres før en pilot — den godkjenner
> ingen fagtekst.
>
> Bygger på NAViger SPEC v0.2 (12.12.2026, eiergodkjent 14.12.2026) og
> eiervedtakene 12.12 og 16.12.2026. Interne arbeidsdetaljer er utelatt;
> produktkravene er de samme.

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

### F01 — Statisk, offline, uten LLM

Publisert versjon er statisk HTML/CSS/JS med godkjente, pakkede
svarblokker. **Null LLM — også lokalt.** Ingen backend for spørsmål,
ingen brukerutløste KI-, søke- eller kilde-API-kall, ingen telemetri,
ingen CDN. Offisielle lenker åpnes kun ved eksplisitt brukerhandling,
uten brukerinput i URL eller referrer. Etter installasjon fungerer
kjernen offline.

Dette er et bevisst produktvedtak, ikke en mangel: svarene skal være de
samme hver gang, kontrollerbare mot kilden, og fungere uten nett.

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
Kort svar først, utdyping frivillig. Tilgjengelighet på mobil er et krav,
ikke pynt (testmål: WCAG 2.1 AA).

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

### F06 — Personvern og injeksjonsvern

Input er data, aldri instruks.

- Lokal personvernsperre. Rå brukerinput gjentas ikke i svar, URL,
  logger, journaler eller utklippstavlemal.
- Ingen varig øktlagring. Reset/reload tømmer økten.
- Sikker DOM-rendering, ingen ubetrodd `innerHTML`.
- CSP `connect-src 'none'`, kun lokale ressurser, skjema-/manifest-
  validering og SHA256SUMS for pakken.
- Kun syntetiske testdata. Aldri ekte personopplysninger — heller ikke
  i issues og pull requests.
- Ikke påstå full anonymisering.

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
- Fysisk enhetstest av eksakt pilotpakke: flymodus/kaldstart,
  skjermleser, større tekst, reset og avbrudd.
- Ingen offentlig pilot før alle porter er passert.

## 6. Nordiske tilpasninger

Problemet er det samme i Sverige, Danmark, Finland og Island, men lovene
er forskjellige. Tilpasninger er velkomne som **landmoduler her i
repoet**, med lokal fagkontroll i hvert land — ikke som kopier som
driver fra hverandre. Se [LICENSE.md](../LICENSE.md) og
[CONTRIBUTING.md](../CONTRIBUTING.md).

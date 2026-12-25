# VOG-controle

Controleert een digitale VOG bij GAAV (validatie.nl) en leest de gegevens uit de pdf..

## Gebruik in Next.js

`app/api/vog/route.ts`:

```ts
import { maakVogRoute } from 'vog-controle';

export const POST = maakVogRoute({
  account: async req => /* ingelogde zorgverlener: { id, voornaam, achternaam, geboortedatum } of null */,
  bewaar: async (id, uitslag) => { /* status, kenmerk en datum opslaan, niet de pdf */ },
  magNu: async id => /* bijvoorbeeld maximaal 5 pogingen per uur */
});
```

De pagina stuurt de pdf als `file` in een formulier. Het antwoord is `{ status, reden, ouderDanDrieMaanden, gegevens }`.
De bronbestanden zijn TypeScript. Zet in Next.js `transpilePackages: ['vog-controle']` en `serverExternalPackages: ['pdfjs-dist']`.

## Uitkomsten

| Status | Wanneer | Wat de zorgverlener doet |
| --- | --- | --- |
| `goedgekeurd` | Echt, ongewijzigd en de naam klopt | Niets |
| `origineel_nodig` | GAAV kent het bestand niet, bijvoorbeeld een scan | De originele pdf uploaden |
| `afgekeurd` | Aangepast na uitgifte of ongeldige handtekening | De originele pdf uploaden |
| `later_opnieuw` | Storing of geen antwoord | Later opnieuw proberen |
| `handmatig` | Echt, maar naam, geboortedatum of tekst klopt niet of is niet leesbaar | Wachten op controle door een medewerker |

## Anders dan de oude code

- De controle en het oordeel lopen op de server. In de oude opzet kwam de uitslag uit de browser en was die te vervalsen.
- Een foto zonder echtheidscode telt niet meer als geldig.
- Een storing (code -1, 3, 4, 5, 7) is geen afwijzing meer.
- De naam en geboortedatum worden vergeleken met het account.
- Meer voornamen en een kenmerk met spaties blijven heel.
- De geboortedatum kan niet meer voor de uitgiftedatum worden aangezien.
- Datums verschuiven niet meer een dag, en 31 januari plus een maand wordt 28 februari.
- De tekst komt uit de pdf zelf. OCR is alleen een reserve (`leesOcr`).
- De route controleert inlog, bestandstype en grootte (5 MB), en wacht hoogstens 50 seconden op validatie.nl. Geef de route zelf 60 seconden (`maxDuration`).

## Getest met de echte dienst

Op 25 december 2026 antwoordde `https://validatie.nl/api/valideer/` zonder sleutel. Een gewone pdf gaf via deze module code 2 (niet bekend), zoals bedoeld. Adres en codes staan in de [API-specificatie van Justid](https://validatie.nl/static/files/API-specificatie%20GAAV%20v1.0.pdf).

Let op: een zelfgemaakte, heel kale pdf gaf bij GAAV een serverfout (500). De module noemt dat `later_opnieuw`. Bied na enkele mislukte pogingen handmatige controle aan.

## Nog te controleren

1. Of een echte VOG een leesbare tekstlaag heeft en de labels zo heten. De tests gebruiken verzonnen tekst volgens de tabel in de oude code. Draai op je eigen computer `npm run proef -- pad/naar/vog.pdf`. Die toont alleen welke velden zijn gevonden, niet de inhoud.
2. Welke voorwaarden en limieten Justid stelt aan geautomatiseerd gebruik door een bedrijf (info@justid.nl).

## Testen

In de hoofdmap: `npm install`, daarna `npm test` en `npm run typecheck`. Node 22.18 of nieuwer.

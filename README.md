# careguide

Klikbaar prototype van een zorgplatform: particulieren en organisaties plaatsen opdrachten, zorgverleners reageren. Alle personen en organisaties in het prototype zijn verzonnen.

| Map | Inhoud |
| --- | --- |
| `public/` | Het prototype (HTML, CSS en JavaScript, zonder bouwstap). Gegevens blijven in de browser. |
| `api/vog.ts` | Serverfunctie die een VOG laat controleren door validatie.nl en de gegevens leest. De pdf wordt niet opgeslagen of gelogd. |
| `vog-controle/` | De controle zelf, met tests en uitleg. |

## Op Vercel

Importeer deze repository en klik op Deploy. Alle instellingen staan in `vercel.json`. Elke wijziging op `main` komt daarna vanzelf online.

## Testen

Node 22.18 of nieuwer: `npm install`, dan `npm test` en `npm run typecheck`.

Zet nooit een echte VOG in deze repository. Pdf's worden door `.gitignore` overgeslagen.

## Bronnen

De kaart van Nederland (`public/kaart.js`) is een vereenvoudigde versie van [@svg-maps/netherlands](https://www.npmjs.com/package/@svg-maps/netherlands), gebaseerd op [MapSVG](https://mapsvg.com/maps/netherlands), licentie [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

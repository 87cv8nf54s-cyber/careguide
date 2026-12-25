import { leesDatum } from './datum.ts';

/** Gegevens uit de tekst van een VOG. Wat niet gevonden is, blijft leeg of null. */
export interface VogGegevens {
  kenmerk: string;
  achternaam: string;
  tussenvoegsel: string;
  voornamen: string;
  geboortedatum: string | null;
  uitgifteDatum: string | null;
  profiel: string;
  /** 'onbekend' betekent niet gelezen. Dat is geen afwijzing. */
  uitkomst: 'geen_bezwaar' | 'onbekend';
}

// Elke rij op de VOG heeft een Engels en een Nederlands label en daarna de waarde.
const LABELS = {
  kenmerk: /our\s*reference|ons\s*kenmerk/gi,
  tussenvoegsel: /prefix(?:es)?\s*to\s*surname|(?:voor|tussen)voegsels?/gi,
  achternaam: /surname|geslachtsnaam/gi,
  voornamen: /given\s*names?|voorna(?:a?m|\(a\)m)(?:\s*\(?en\)?)?/gi,
  geboortedatum: /date\s*of\s*birth|geboortedatum/gi,
  uitgifteDatum: /\bdate\b(?!\s*of\s*birth)|\bdatum\b/gi
} as const;
type Veld = keyof typeof LABELS;
// Volgorde telt: 'prefix to surname' bevat ook 'surname'.
const VOLGORDE: Veld[] = ['kenmerk', 'tussenvoegsel', 'achternaam', 'voornamen', 'geboortedatum', 'uitgifteDatum'];

const schoon = (s: string) => s.replace(/[\s|]+/g, ' ').replace(/^[\s:/_]+|[\s:/_]+$/g, '');
const heeft = (regel: string, veld: Veld) => regel.search(LABELS[veld]) !== -1;
const veldVan = (regel: string): Veld | undefined => VOLGORDE.find(v => heeft(regel, v));

function waarden(regels: string[]): Partial<Record<Veld, string>> {
  const uit: Partial<Record<Veld, string>> = {};
  regels.forEach((regel, i) => {
    const veld = veldVan(regel);
    // Een label midden in een lopende zin is geen tabelrij.
    if (!veld || uit[veld] || regel.trim().search(LABELS[veld]) > 3) return;
    let waarde = schoon(regel.replace(LABELS[veld], ' '));
    const volgende = regels[i + 1];
    // Staat de waarde op de volgende regel? Een voorvoegsel mag leeg zijn, dus daar kijken we niet verder.
    if (!waarde && veld !== 'tussenvoegsel' && volgende && !veldVan(volgende)) waarde = schoon(volgende);
    if (waarde && waarde.length < 120) uit[veld] = waarde;
  });
  return uit;
}

function leesProfiel(regels: string[]): string {
  const i = regels.findIndex(r => /volgende\s+profiel/i.test(r));
  if (i === -1) return '';
  const zelfde = schoon(regels[i]!.replace(/^.*volgende\s+profiel(?:en)?/i, ''));
  // OCR laat soms een los teken achter op de regel van het label.
  const waarde = zelfde.length > 2 ? zelfde : schoon(regels[i + 1] ?? '');
  const nederlands = waarde.split('/')[0]!.trim();
  return nederlands.length < 100 ? nederlands : '';
}

export function leesVogTekst(tekst: string): VogGegevens {
  const regels = tekst.split(/\r?\n/).map(r => r.trim()).filter(Boolean);
  const w = waarden(regels);
  const doorlopend = tekst.replace(/\s+/g, ' ');
  return {
    kenmerk: w.kenmerk ?? '',
    achternaam: w.achternaam ?? '',
    tussenvoegsel: w.tussenvoegsel ?? '',
    voornamen: w.voornamen ?? '',
    geboortedatum: leesDatum(w.geboortedatum ?? ''),
    uitgifteDatum: leesDatum(w.uitgifteDatum ?? ''),
    profiel: leesProfiel(regels),
    uitkomst: /justi[s]?\b.{0,200}?\bgeen\b.{0,30}?\bbezwa/i.test(doorlopend) ? 'geen_bezwaar' : 'onbekend'
  };
}

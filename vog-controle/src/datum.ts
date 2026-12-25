/** Datums zijn overal 'jjjj-mm-dd', zonder tijd. Zo kan een tijdzone de dag niet verschuiven. */

const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const twee = (n: number) => String(n).padStart(2, '0');
const dagenIn = (jaar: number, maand: number) => new Date(Date.UTC(jaar, maand, 0)).getUTCDate();

function maakIso(jaar: number, maand: number, dag: number): string | null {
  if (jaar < 100) jaar += 2000;
  if (jaar < 1900 || jaar > 2100 || maand < 1 || maand > 12 || dag < 1 || dag > dagenIn(jaar, maand)) return null;
  return `${jaar}-${twee(maand)}-${twee(dag)}`;
}

/** Vindt de eerste datum in een tekst: '16 juli 2024', '16-07-2024', '16. 07. 2024' of '2024-07-16'. */
export function leesDatum(tekst: string): string | null {
  const iso = /\b(\d{4})-(\d{1,2})-(\d{1,2})\b/.exec(tekst);
  if (iso) return maakIso(+iso[1]!, +iso[2]!, +iso[3]!);
  const cijfers = /\b(\d{1,2})\s?[-./]\s?(\d{1,2})\s?[-./]\s?(\d{4}|\d{2})\b/.exec(tekst);
  if (cijfers) return maakIso(+cijfers[3]!, +cijfers[2]!, +cijfers[1]!);
  const woorden = /\b(\d{1,2})\s+([a-z]+)\s+(\d{4}|\d{2})\b/i.exec(tekst);
  if (!woorden) return null;
  const naam = woorden[2]!.toLowerCase();
  const maand = Math.max(MAANDEN.indexOf(naam), MONTHS.indexOf(naam)) + 1;
  return maand ? maakIso(+woorden[3]!, maand, +woorden[1]!) : null;
}

/** 31 januari plus 1 maand wordt 28 of 29 februari, niet begin maart. */
export function plusMaanden(iso: string, maanden: number): string {
  const [j, m, d] = iso.split('-').map(Number) as [number, number, number];
  const totaal = j * 12 + (m - 1) + maanden;
  const jaar = Math.floor(totaal / 12);
  const maand = (totaal % 12) + 1;
  return `${jaar}-${twee(maand)}-${twee(Math.min(d, dagenIn(jaar, maand)))}`;
}

/** De datum van vandaag in Nederland. */
export const vandaagNL = (nu = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(nu);

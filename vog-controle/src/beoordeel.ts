import { plusMaanden } from './datum.ts';
import type { Echtheid } from './gaav.ts';
import type { VogGegevens } from './lees.ts';

export interface Account { voornaam: string; achternaam: string; geboortedatum?: string | null }

export type Status = 'goedgekeurd' | 'origineel_nodig' | 'afgekeurd' | 'later_opnieuw' | 'handmatig';
export type Reden = 'echt' | 'aangepast' | 'geen_originele_pdf' | 'storing' | 'gegevens_onleesbaar' | 'naam_wijkt_af' | 'geboortedatum_wijkt_af' | 'datum_in_toekomst';

export interface Oordeel { status: Status; reden: Reden; ouderDanDrieMaanden: boolean }

/** Aydın, AYDIN en aydin zijn gelijk; streepjes en spaties tellen niet mee. */
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/[ıİ]/g, 'i').replace(/ø/gi, 'o').replace(/ł/gi, 'l').replace(/ß/g, 'ss').toLowerCase().replace(/[^\p{L}]/gu, '');

function naamKlopt(v: VogGegevens, a: Account): boolean {
  const vol = norm(a.achternaam);
  // Is het voorvoegsel niet gelezen, vergelijk dan zonder: 'de Vries' en 'Vries'.
  const kaal = v.tussenvoegsel ? vol : norm(a.achternaam.trim().replace(/^(?:(?:van|von|de|den|der|het|ten|ter|te|in|op|aan|el|al|la|le|du|'t|'s)[\s-]+)+/i, ''));
  const achternaam = !!norm(v.achternaam) && [vol, kaal].some(n => n === norm(v.tussenvoegsel + v.achternaam) || n === norm(v.achternaam));
  // Roepnaam en officiele voornaam verschillen vaak (Sam, Samuel). Een van de eerste letters moet kloppen.
  const letter = norm(a.voornaam)[0];
  return achternaam && !!letter && v.voornamen.split(/[\s-]+/).some(n => norm(n)[0] === letter);
}

/** Bepaalt de uitkomst. Twijfel gaat naar een mens; alleen een aangepast bestand wordt afgekeurd. */
export function beoordeelVog(echtheid: Echtheid, v: VogGegevens | null, account: Account, vandaag: string): Oordeel {
  const uit = (status: Status, reden: Reden, ouderDanDrieMaanden = false): Oordeel => ({ status, reden, ouderDanDrieMaanden });
  if (echtheid === 'aangepast') return uit('afgekeurd', 'aangepast');
  if (echtheid === 'onbekend_document') return uit('origineel_nodig', 'geen_originele_pdf');
  if (echtheid === 'storing') return uit('later_opnieuw', 'storing');
  if (!v || !v.achternaam || !v.voornamen || !v.uitgifteDatum || !v.kenmerk || v.uitkomst !== 'geen_bezwaar') return uit('handmatig', 'gegevens_onleesbaar');
  if (v.uitgifteDatum > vandaag) return uit('handmatig', 'datum_in_toekomst');
  const oud = plusMaanden(v.uitgifteDatum, 3) < vandaag;
  if (!naamKlopt(v, account)) return uit('handmatig', 'naam_wijkt_af', oud);
  if (v.geboortedatum && account.geboortedatum && v.geboortedatum !== account.geboortedatum) return uit('handmatig', 'geboortedatum_wijkt_af', oud);
  return uit('goedgekeurd', 'echt', oud);
}

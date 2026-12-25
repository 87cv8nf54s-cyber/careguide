/**
 * Echtheidscontrole via GAAV (validatie.nl), beheerd door Justid.
 * GAAV zegt alleen of het bestand echt en ongewijzigd is. De gegevens zelf komen uit de pdf.
 * Adres en codes: API-specificatie GAAV v1.0, https://www.validatie.nl/informatie
 */
export const GAAV_URL = 'https://validatie.nl/api/valideer/';

/** storing = we weten het nog niet. Dat mag nooit als afwijzing tellen. */
export type Echtheid = 'echt' | 'aangepast' | 'onbekend_document' | 'storing';

export function echtheidVanCode(code: number | null): Echtheid {
  switch (code) {
    case 0: return 'echt';
    case 1: case 6: return 'aangepast'; // 6 = handtekening ongeldig
    case 2: return 'onbekend_document';
    default: return 'storing'; // 3, 4, 5, 7 en alles wat we niet kennen
  }
}

/** Leest de code uit het antwoord: een los getal, of json met code of response_code. */
export function leesGaavCode(tekst: string): number | null {
  const t = tekst.trim();
  if (/^\d+$/.test(t)) return Number(t);
  try {
    const json: unknown = JSON.parse(t);
    if (typeof json === 'number') return json;
    if (json && typeof json === 'object') {
      const { code, response_code } = json as Record<string, unknown>;
      const waarde = code ?? response_code;
      if (typeof waarde === 'number') return waarde;
      if (typeof waarde === 'string' && /^\d+$/.test(waarde)) return Number(waarde);
    }
  } catch { /* geen json */ }
  return null;
}

/** GAAV antwoordt soms pas na ruim een halve minuut. De limiet van de route (maxDuration) en van de pagina moeten hoger zijn. */
export interface GaavOpties { fetch?: typeof fetch; url?: string; timeoutMs?: number }

export async function vraagGaav(pdf: Uint8Array<ArrayBuffer>, o: GaavOpties = {}): Promise<{ echtheid: Echtheid; code: number | null }> {
  const form = new FormData();
  // Vaste bestandsnaam: de eigen naam van het bestand kan persoonsgegevens bevatten.
  form.append('file', new Blob([pdf], { type: 'application/pdf' }), 'document.pdf');
  try {
    const res = await (o.fetch ?? fetch)(o.url ?? GAAV_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(o.timeoutMs ?? 50_000) });
    if (!res.ok) return { echtheid: 'storing', code: null };
    const code = leesGaavCode(await res.text());
    return { echtheid: echtheidVanCode(code), code };
  } catch {
    return { echtheid: 'storing', code: null };
  }
}

import type { Account } from './beoordeel.ts';
import { controleerVog, type ControleOpties, type VogUitslag } from './controleer.ts';

export const MAX_BYTES = 5 * 1024 * 1024;

export interface RouteOpties extends ControleOpties {
  /** Geeft het account van de ingelogde gebruiker, of null. Neem naam en id nooit uit het verzoek over. */
  account: (req: Request) => Promise<(Account & { id: string }) | null>;
  /** Bewaar de uitslag. De pdf zelf krijg je hier bewust niet. */
  bewaar: (accountId: string, uitslag: VogUitslag) => Promise<void>;
  /** Optioneel: rem op het aantal pogingen per account. */
  magNu?: (accountId: string) => Promise<boolean>;
}

const fout = (status: number, melding: string) => Response.json({ melding }, { status });

/** Maakt een POST-handler met Request en Response, zoals een route in Next.js. */
export function maakVogRoute(o: RouteOpties) {
  return async (req: Request): Promise<Response> => {
    const account = await o.account(req);
    if (!account) return fout(401, 'Log eerst in.');
    if (o.magNu && !(await o.magNu(account.id))) return fout(429, 'Te veel pogingen. Probeer het later opnieuw.');
    // Ruimte voor de formulierranden; de echte grens volgt hieronder.
    if (Number(req.headers.get('content-length') ?? 0) > MAX_BYTES + 10_000) return fout(413, 'Het bestand is te groot. Maximaal 5 MB.');
    let file: FormDataEntryValue | null;
    try { file = (await req.formData()).get('file'); } catch { return fout(400, 'Geen bestand ontvangen.'); }
    if (!file || typeof file === 'string') return fout(400, 'Geen bestand ontvangen.');
    if (file.size > MAX_BYTES) return fout(413, 'Het bestand is te groot. Maximaal 5 MB.');
    const pdf = new Uint8Array(await file.arrayBuffer());
    if (new TextDecoder('latin1').decode(pdf.subarray(0, 5)) !== '%PDF-') return fout(415, 'Dit is geen pdf. Upload de originele pdf uit je Berichtenbox.');
    const uitslag = await controleerVog(pdf, account, o);
    await o.bewaar(account.id, uitslag);
    const { status, reden, ouderDanDrieMaanden, gegevens } = uitslag;
    return Response.json({ status, reden, ouderDanDrieMaanden, gegevens: status === 'goedgekeurd' ? gegevens : null });
  };
}

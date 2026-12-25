/**
 * Serverroute voor de testversie op Vercel. Er is daar nog geen inlog, dus naam en geboortedatum komen uit het formulier.
 * Gebruik in het echte platform maakVogRoute uit src/route.ts, met het account van de ingelogde gebruiker.
 * De pdf blijft in het geheugen en wordt nergens opgeslagen of gelogd.
 */
import '../vog-controle/pdfjs-server.ts';
import { controleerVog, leesDatum } from '../vog-controle/src/index.ts';

const MAX = 4 * 1024 * 1024;
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request): Promise<Response> {
  const herkomst = req.headers.get('sec-fetch-site');
  if (herkomst && herkomst !== 'same-origin') return json({ melding: 'Gebruik de aanmelding op deze site.' }, 403);
  if (Number(req.headers.get('content-length') ?? 0) > MAX + 10_000) return json({ melding: 'Het bestand is te groot. Maximaal 4 MB.' }, 413);
  let form: FormData;
  try { form = await req.formData(); } catch { return json({ melding: 'Geen bestand ontvangen.' }, 400); }
  const file = form.get('file');
  const veld = (k: string) => { const v = form.get(k); return typeof v === 'string' ? v.slice(0, 100) : ''; };
  if (!file || typeof file === 'string') return json({ melding: 'Geen bestand ontvangen.' }, 400);
  if (file.size > MAX) return json({ melding: 'Het bestand is te groot. Maximaal 4 MB.' }, 413);
  const pdf = new Uint8Array(await file.arrayBuffer());
  if (new TextDecoder('latin1').decode(pdf.subarray(0, 5)) !== '%PDF-') return json({ melding: 'Dit is geen pdf. Kies de originele pdf uit je Berichtenbox.' }, 415);
  return json(await controleerVog(pdf, { voornaam: veld('voornaam'), achternaam: veld('achternaam'), geboortedatum: leesDatum(veld('geboortedatum')) }));
}

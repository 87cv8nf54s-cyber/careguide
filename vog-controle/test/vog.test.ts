import assert from 'node:assert/strict';
import { test } from 'node:test';
import { beoordeelVog, controleerVog, echtheidVanCode, leesDatum, leesGaavCode, leesVogTekst, maakVogRoute, MAX_BYTES, plusMaanden, vandaagNL, type VogUitslag } from '../src/index.ts';

// Verzonnen tekst, opgebouwd volgens de tabel die de oude code beschrijft. Geen echte VOG.
const TEKST = `Verklaring Omtrent het Gedrag
Date  Datum  3 november 2026
Our reference  Ons kenmerk  0000 1234 5678
De naam samengesteld uit
Surname  Geslachtsnaam  Vries
Prefix to surname  Voorvoegsels  de
Given names  Voorna(a)m(en)  Samuel Johannes
Date of birth  Geboortedatum  8 september 1992
Er is bij deze screening uitgegaan van het volgende profiel:
Gezondheidszorg/Health care
Uit de screening van Justis blijkt dat er geen bezwaren zijn.`;
const SAM = { voornaam: 'Sam', achternaam: 'de Vries', geboortedatum: '1992-09-08' };
const VANDAAG = '2026-12-25';
const PDF = new TextEncoder().encode('%PDF-1.7 verzonnen');
const gaav = (antwoord: string, status = 200) => ({ fetch: (async () => new Response(antwoord, { status })) as typeof fetch });

test('datums: schrijfwijzen, onzin en maandeinden', () => {
  for (const s of ['16 juli 2024', '16-07-2024', '16. 07. 2024', '2024-07-16', '16 juli 24']) assert.equal(leesDatum(s), '2024-07-16');
  assert.equal(leesDatum('31 februari 2024'), null);
  assert.equal(leesDatum(''), null);
  assert.equal(plusMaanden('2026-01-31', 1), '2026-02-28');
  assert.equal(plusMaanden('2026-11-30', 3), '2027-02-28');
  assert.equal(plusMaanden('2026-12-01', 12), '2027-12-01');
  assert.equal(vandaagNL(new Date('2026-07-15T22:30:00Z')), '2026-07-16');
});

test('leest alle velden, ook meer voornamen en een kenmerk met spaties', () => {
  assert.deepEqual(leesVogTekst(TEKST), { kenmerk: '0000 1234 5678', achternaam: 'Vries', tussenvoegsel: 'de', voornamen: 'Samuel Johannes', geboortedatum: '1992-09-08', uitgifteDatum: '2026-11-03', profiel: 'Gezondheidszorg', uitkomst: 'geen_bezwaar' });
});

test('leest met enkele spaties, een leeg voorvoegsel en waarden op de volgende regel', () => {
  const v = leesVogTekst('Our reference Ons kenmerk 123\nSurname Geslachtsnaam\nDemir\nPrefix to surname Voorvoegsels\nGiven names Voornamen Noor');
  assert.deepEqual([v.kenmerk, v.achternaam, v.tussenvoegsel, v.voornamen], ['123', 'Demir', '', 'Noor']);
  assert.equal(v.uitkomst, 'onbekend');
});

test('de geboortedatum wordt nooit de uitgiftedatum', () => {
  assert.equal(leesVogTekst('Date of birth Geboortedatum 8 september 1992').uitgifteDatum, null);
});

test('leest de code van GAAV in elke vorm', () => {
  assert.equal(leesGaavCode(' 0\n'), 0);
  assert.equal(leesGaavCode('{"code":1}'), 1);
  assert.equal(leesGaavCode('{"response_code":"6"}'), 6);
  assert.equal(leesGaavCode('<html>fout</html>'), null);
});

test('een technische fout is nooit een afwijzing', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7, -1, 99, null].map(echtheidVanCode), ['echt', 'aangepast', 'onbekend_document', 'storing', 'storing', 'storing', 'aangepast', 'storing', 'storing', 'storing', 'storing']);
  assert.equal(beoordeelVog('storing', null, SAM, VANDAAG).status, 'later_opnieuw');
});

test('alleen een echte VOG met kloppende gegevens wordt goedgekeurd', () => {
  const v = leesVogTekst(TEKST), oordeel = (a = SAM, w = v) => { const o = beoordeelVog('echt', w, a, VANDAAG); return [o.status, o.reden]; };
  assert.deepEqual(oordeel(), ['goedgekeurd', 'echt']);
  assert.deepEqual(oordeel({ ...SAM, achternaam: 'Jansen' }), ['handmatig', 'naam_wijkt_af']);
  assert.deepEqual(oordeel({ ...SAM, voornaam: 'Lisa' }), ['handmatig', 'naam_wijkt_af']);
  assert.deepEqual(oordeel({ ...SAM, geboortedatum: '1990-01-01' }), ['handmatig', 'geboortedatum_wijkt_af']);
  assert.deepEqual(oordeel(SAM, { ...v, uitkomst: 'onbekend' }), ['handmatig', 'gegevens_onleesbaar']);
  assert.deepEqual(oordeel(SAM, { ...v, uitgifteDatum: '2027-01-01' }), ['handmatig', 'datum_in_toekomst']);
});

test('namen met accenten en Turkse letters komen overeen', () => {
  const v = { ...leesVogTekst(TEKST), achternaam: 'AYDIN', tussenvoegsel: '', voornamen: 'ELİF' };
  assert.equal(beoordeelVog('echt', v, { voornaam: 'Elif', achternaam: 'Aydın' }, VANDAAG).status, 'goedgekeurd');
});

test('een niet gelezen voorvoegsel is geen afwijkende naam', () => {
  const v = { ...leesVogTekst(TEKST), tussenvoegsel: '' }, op = (achternaam: string) => beoordeelVog('echt', v, { ...SAM, achternaam }, VANDAAG).status;
  assert.equal(op('de Vries'), 'goedgekeurd');
  assert.equal(op('Vries'), 'goedgekeurd');
  assert.equal(op('de Vriesema'), 'handmatig');
});

test('drie maanden: de laatste dag telt nog mee', () => {
  const op = (d: string) => beoordeelVog('echt', { ...leesVogTekst(TEKST), uitgifteDatum: d }, SAM, VANDAAG).ouderDanDrieMaanden;
  assert.equal(op('2026-09-25'), false);
  assert.equal(op('2026-09-24'), true);
});

test('leest de pdf pas als hij echt is, en gebruikt OCR alleen als reserve', async () => {
  let gelezen = 0;
  const leesTekst = async () => { gelezen++; return ''; };
  assert.equal((await controleerVog(PDF, SAM, { gaav: gaav('1'), leesTekst })).status, 'afgekeurd');
  assert.equal(gelezen, 0);
  assert.equal((await controleerVog(PDF, SAM, { gaav: gaav('0'), vandaag: VANDAAG, leesTekst })).status, 'handmatig');
  assert.equal((await controleerVog(PDF, SAM, { gaav: gaav('0'), vandaag: VANDAAG, leesTekst, leesOcr: async () => TEKST })).status, 'goedgekeurd');
  assert.equal((await controleerVog(PDF, SAM, { gaav: gaav('0', 503) })).status, 'later_opnieuw');
});

test('een server die niet antwoordt wordt afgekapt', async () => {
  const traag = ((_: unknown, i: RequestInit) => new Promise((_ok, nee) => i.signal!.addEventListener('abort', () => nee(new Error('te laat'))))) as typeof fetch;
  // Houdt node wakker; de timer van AbortSignal doet dat niet.
  const wakker = setTimeout(() => {}, 2000);
  assert.equal((await controleerVog(PDF, SAM, { gaav: { fetch: traag, timeoutMs: 20 } })).status, 'later_opnieuw');
  clearTimeout(wakker);
});

test('route: weigert zonder inlog, zonder pdf en te grote bestanden, en bewaart de uitslag', async () => {
  const bewaard: [string, VogUitslag][] = [];
  const maak = (ingelogd: boolean) => maakVogRoute({ account: async () => ingelogd ? { ...SAM, id: 'a1' } : null, bewaar: async (id, u) => { bewaard.push([id, u]); }, gaav: gaav('0'), vandaag: VANDAAG, leesTekst: async () => TEKST });
  const post = (inhoud?: Uint8Array<ArrayBuffer>) => { const f = new FormData(); if (inhoud) f.append('file', new Blob([inhoud]), 'x.pdf'); return new Request('https://voorbeeld.nl/api/vog', { method: 'POST', body: f }); };
  assert.equal((await maak(false)(post(PDF))).status, 401);
  assert.equal((await maak(true)(post())).status, 400);
  assert.equal((await maak(true)(post(new Uint8Array([1, 2, 3, 4, 5])))).status, 415);
  assert.equal((await maak(true)(post(new Uint8Array(MAX_BYTES + 1)))).status, 413);
  assert.equal(bewaard.length, 0);
  const res = await maak(true)(post(PDF));
  assert.equal(res.status, 200);
  assert.equal(((await res.json()) as VogUitslag).status, 'goedgekeurd');
  assert.equal(bewaard[0]![0], 'a1');
});

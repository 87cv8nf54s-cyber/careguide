import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leesVogTekst, pdfTekst } from '../src/index.ts';

/** Een kleine, geldige pdf met tekst op vaste plekken. */
function maakPdf(stukjes: [number, number, string][]): Uint8Array<ArrayBuffer> {
  const inhoud = stukjes.map(([x, y, t]) => `BT /F1 11 Tf ${x} ${y} Td (${t.replace(/[()\\]/g, '\\$&')}) Tj ET`).join('\n');
  const delen = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>', `<</Length ${inhoud.length}>>stream\n${inhoud}\nendstream`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];
  let uit = '%PDF-1.4\n';
  const plek = delen.map((d, i) => { const p = uit.length; uit += `${i + 1} 0 obj${d}endobj\n`; return p; });
  const start = uit.length;
  uit += `xref\n0 6\n0000000000 65535 f \n${plek.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`;
  return new TextEncoder().encode(uit);
}

test('leest een tabel uit de tekstlaag van een echte pdf, ook als de stukjes door elkaar staan', async () => {
  const pdf = maakPdf([[300, 700, '12345678'], [50, 700, 'Our reference'], [170, 701, 'Ons kenmerk'], [50, 680, 'Surname'], [170, 680, 'Geslachtsnaam'], [300, 680, 'Demir'], [50, 660, 'Prefix to surname'], [170, 660, 'Voorvoegsels'], [50, 640, 'Given names'], [170, 640, 'Voorna(a)m(en)'], [300, 640, 'Noor'], [50, 720, 'Date'], [170, 720, 'Datum'], [300, 720, '1 december 2026']]);
  const v = leesVogTekst(await pdfTekst(pdf));
  assert.deepEqual([v.kenmerk, v.achternaam, v.tussenvoegsel, v.voornamen, v.uitgifteDatum], ['12345678', 'Demir', '', 'Noor', '2026-12-01']);
  assert.equal(pdf[0], 0x25, 'het origineel blijft bruikbaar');
});

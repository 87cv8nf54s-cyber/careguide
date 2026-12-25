/** Proef met een echte VOG op je eigen computer: npm run proef -- pad/naar/vog.pdf. De pdf gaat alleen naar validatie.nl. */
import { readFile } from 'node:fs/promises';
import { leesVogTekst, pdfTekst, vraagGaav } from './src/index.ts';

const pad = process.argv[2];
if (!pad) throw new Error('Geef het pad naar de pdf op.');
const pdf = new Uint8Array(await readFile(pad));
console.log('GAAV:', await vraagGaav(pdf));
const tekst = await pdfTekst(pdf);
console.log(`Tekstlaag: ${tekst.length} tekens`);
// Alleen of een veld gevonden is, zodat je deze uitvoer veilig kunt delen.
for (const [veld, waarde] of Object.entries(leesVogTekst(tekst))) console.log(`${veld}: ${waarde && waarde !== 'onbekend' ? 'gevonden' : 'NIET gevonden'}`);

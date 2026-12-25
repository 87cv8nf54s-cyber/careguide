/** Leest de tekstlaag van de eerste pagina, regel voor regel. Leeg als de pdf alleen een plaatje bevat. */
export async function pdfTekst(pdf: Uint8Array): Promise<string> {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  // pdf.js neemt het geheugen over, dus geef een kopie.
  const taak = getDocument({ data: pdf.slice(), verbosity: 0 });
  try {
    const pagina = await (await taak.promise).getPage(1);
    const { items } = await pagina.getTextContent();
    const rijen: { y: number; delen: { x: number; t: string }[] }[] = [];
    for (const item of items) {
      if (!('str' in item) || !item.str.trim()) continue;
      const x = item.transform[4] as number, y = item.transform[5] as number;
      // Stukjes op (bijna) dezelfde hoogte horen bij een tabelrij.
      let rij = rijen.find(r => Math.abs(r.y - y) < 3);
      if (!rij) rijen.push(rij = { y, delen: [] });
      rij.delen.push({ x, t: item.str });
    }
    return rijen.sort((a, b) => b.y - a.y).map(r => r.delen.sort((a, b) => a.x - b.x).map(d => d.t).join('  ')).join('\n');
  } finally {
    await taak.destroy();
  }
}

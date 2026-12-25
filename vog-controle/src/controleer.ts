import { beoordeelVog, type Account, type Oordeel } from './beoordeel.ts';
import { vandaagNL } from './datum.ts';
import { vraagGaav, type GaavOpties } from './gaav.ts';
import { leesVogTekst, type VogGegevens } from './lees.ts';
import { pdfTekst } from './pdf.ts';

export interface VogUitslag extends Oordeel { gegevens: VogGegevens | null }

export interface ControleOpties {
  gaav?: GaavOpties;
  vandaag?: string;
  leesTekst?: (pdf: Uint8Array) => Promise<string>;
  /** Alleen nodig als blijkt dat een echte VOG geen tekstlaag heeft, bijvoorbeeld met tesseract.js. */
  leesOcr?: (pdf: Uint8Array) => Promise<string>;
}

const LEEG = (v: VogGegevens) => !v.achternaam || !v.kenmerk;

/** Draai dit op de server. Een uitslag uit de browser is te vervalsen. */
export async function controleerVog(pdf: Uint8Array<ArrayBuffer>, account: Account, o: ControleOpties = {}): Promise<VogUitslag> {
  const { echtheid } = await vraagGaav(pdf, o.gaav);
  let gegevens: VogGegevens | null = null;
  // Eerst echtheid, dan pas lezen. Van een onbekend bestand hoeven we niets te weten.
  if (echtheid === 'echt') {
    for (const lees of [o.leesTekst ?? pdfTekst, o.leesOcr]) {
      if (!lees || (gegevens && !LEEG(gegevens))) continue;
      try { gegevens = leesVogTekst(await lees(pdf)); } catch { /* dan volgt handmatige controle */ }
    }
  }
  return { ...beoordeelVog(echtheid, gegevens, account, o.vandaag ?? vandaagNL()), gegevens };
}

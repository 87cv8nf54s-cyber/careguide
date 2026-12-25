/** Maakt pdf.js klaar voor de server. Importeer dit voor de eerste pdf wordt gelezen. */
import * as worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs';

// Wij lezen alleen tekst. pdf.js verwacht deze tekenklassen wel bij het laden, maar gebruikt ze dan niet.
const g = globalThis as Record<string, unknown>;
g.DOMMatrix ??= class DOMMatrix {};
g.ImageData ??= class ImageData {};
g.Path2D ??= class Path2D {};
// Zo hoeft pdf.js de worker niet zelf als los bestand te zoeken.
g.pdfjsWorker = worker;

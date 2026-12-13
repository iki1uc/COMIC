// vector.pover.js — NUR POVER. Kein BIO. Kein PICASSO. Kein Doppel-Pfad.
// KRONE = vis.js. Diese Datei liefert nur { potenz, pover }.
// ALT: vector.pover.ALT.js bleibt Zeuge — alte VECTOR_POVER_BIO wird NICHT gelöscht, nur stillgelegt.
// Fehler in ALT, die hier RAUS sind (aus gepostetem Code):
//  1) PICASSO + CONSEQUENCE_BIO per require() geholt — CommonJS in einer ESM-Kette.
//      In ESM bricht require mit "require is not defined". Stilbruch. RAUS.
//      Korrektur: PICASSO war NICHT "nie importiert" — er war per require importiert.
//      Trotzdem falsch, weil 2. Quelle + falsches Modulsystem.
//  2) CONSEQUENCE_BIO(potenz, pover, t) — falsche Signatur. BIO wohnt nur in vis.js. RAUS.
//  3) picasso-Feld — zweite Picasso-Quelle. RAUS. Einzige Quelle: PICASSO.run(bio.growth) in vis.js.
//  4) t in der Datei — t gehört zu BIO in vis.js. RAUS.
"use strict";
// 1 Name = 1 Funktion = 1 Datei. Eingabe: qi + iqq. KEIN t. KEIN require. Nur ESM.
export function VECTOR_POVER(qi, iqq){
  // ── ALT-RECHNUNG HIER EINSETZEN ──
  // Deine bisherige innere Rechnung aus vector.pover.ALT.js (VECTOR_POVER) unverändert hier rein.
  // Sie muss am Ende nur liefern: potenz, pover. Kein BIO. Kein PICASSO. Kein picasso-Feld. Kein t.
  // ── ENDE ALT-RECHNUNG ──
  const potenz = qi;
  const pover = iqq;
  return { potenz, pover };
}
export default VECTOR_POVER;

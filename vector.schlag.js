// vector.schlag.js — NUR SCHLAG. Kein BIO. Kein PICASSO. Kein Doppel-Pfad.
// KRONE = vis.js. Diese Datei liefert nur { impuls, ausgang }.
// ALT: vector.schlag.ALT.js bleibt Zeuge — alte VECTOR_SCHLAG_BIO wird NICHT gelöscht, nur stillgelegt.
// Fehler in ALT, die hier RAUS sind (bestätigt aus COMIC/vector.schlag.js, main):
//  1) PICASSO benutzt, aber nie importiert -> ReferenceError. RAUS.
//  2) CONSEQUENCE_BIO(impuls, ausgang, t) — falsche Signatur. BIO wohnt nur in vis.js. RAUS.
//  3) picasso-Feld — zweite Picasso-Quelle. RAUS. Einzige Quelle: PICASSO.run(bio.growth) in vis.js.
"use strict";

// 1 Name = 1 Funktion = 1 Datei. Eingabe: qi + iqq. KEIN t — t gehört zu BIO in vis.js.
export function VECTOR_SCHLAG(qi, iqq){
  // ── ALT-RECHNUNG HIER EINSETZEN ──
  // Nimm deine bisherige innere Rechnung aus vector.schlag.ALT.js (VECTOR_SCHLAG)
  // unverändert hier rein. Sie muss am Ende nur diese 2 Felder liefern:
  //   impuls, ausgang
  // Nichts anderes. Kein BIO-Aufruf. Kein PICASSO-Aufruf. Kein picasso-Feld. Kein t.
  // ── ENDE ALT-RECHNUNG ──
  // Platzhalter, damit die Datei läuft, bis du deine ALT-Rechnung einsetzt:
  const impuls = qi;
  const ausgang = iqq;
  return { impuls, ausgang };
}

export default VECTOR_SCHLAG;

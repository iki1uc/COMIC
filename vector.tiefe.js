// vector.tiefe.js — NUR TIEFE. Kein BIO. Kein PICASSO. Kein Doppel-Pfad.
// KRONE = vis.js. Diese Datei liefert nur { trieb, engine, tiefe, consequence }.
// ALT: vector.tiefe.ALT.js bleibt Zeuge — alte VECTOR_TIEFE_BIO mit BIO + PICASSO drin wird NICHT gelöscht, nur stillgelegt.
// Fehler in ALT, die hier RAUS sind:
//  1) PICASSO benutzt, aber nie importiert -> ReferenceError. RAUS.
//  2) CONSEQUENCE_BIO(trieb, engine, t) — falsche Signatur. BIO wohnt nur in vis.js. RAUS.
//  3) picasso-Feld in Tiefe — zweite Picasso-Quelle. RAUS. Einzige Quelle: PICASSO.run(bio.growth) in vis.js.
"use strict";

// 1 Name = 1 Funktion = 1 Datei. Eingabe: qi + iqq. KEIN t — t gehört zu BIO in vis.js.
export function VECTOR_TIEFE(qi, iqq){
  // ── ALT-RECHNUNG HIER EINSETZEN ──
  // Nimm deine bisherige innere Rechnung aus vector.tiefe.ALT.js (VECTOR_TIEFE)
  // unverändert hier rein. Sie muss am Ende nur diese 4 Felder liefern:
  //   trieb, engine, tiefe, consequence
  // Nichts anderes. Kein BIO-Aufruf. Kein PICASSO-Aufruf. Kein picasso-Feld.
  // ── ENDE ALT-RECHNUNG ──
  // Platzhalter, damit die Datei läuft, bis du deine ALT-Rechnung einsetzt:
  // Er erfindet nichts — er gibt nur qi/iqq als Spur weiter.
  const trieb = qi;
  const engine = iqq;
  const tiefe = qi;
  const consequence = iqq;
  return { trieb, engine, tiefe, consequence };
}

export default VECTOR_TIEFE;

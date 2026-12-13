// vis.js — NEU. 1 Quelle, 1 Kette, HALT = ZIEL.
// Entscheidungen: a) picasso aus tiefe RAUS — PICASSO.run(bio.growth) ist einzige Quelle.
// b) n6 NUR DURCHREICHEN — ware..wette = Anhang, keine Verrechnung mit qi/iqq/tiefe.
// c) iqq bleibt NUR in VECTOR_TIEFE_PICASSO. Zweiter consequence = bio_consequence.
// d) Umbau, nicht nur Bild. 1 Klick = 1 Schritt. Kein Auto-Loop. ALT bleibt Zeuge.
"use strict";
import VECTOR_TIEFE_PICASSO from "./vector.tiefe.js";
import CONSEQUENCE_BIO from "./consequence.bio.js";
import PICASSO from "./PICASSO.js";

// ZEUGE = EREIGNIS, FINAL. Nicht Voll. Zeuge speichert nur: wer / wann / Eingabe / blockiert.
// Zeuge speichert NICHT das Ergebnis. Ergebnis steht nur in last. Grund: leicht, kein Doppel, kein Schlacke.
// Voll wäre: jeder Eintrag trägt komplettes out — schwer, doppelt, wächst 81x. RAUS.
// ZEUGE: nur anhängen, nie löschen. HALT friert ein, löscht nichts.
const ZEUGE = [];
let halt = false;
let last = null;

export function haltSetzen(on){ halt = (on === undefined) ? true : !!on; return halt; }
export function isHalt(){ return halt; }
export function zeugeLesen(){ return ZEUGE.slice(); }
export function lastLesen(){ return last; }

export function VIS_EXPORT(n6, qi, iqq, t){
  if (halt){
    ZEUGE.push({ n: ZEUGE.length + 1, aktion: "VIS_EXPORT", typ: "EREIGNIS", blockiert: true, grund: "HALT = ZIEL" });
    return { blockiert: true, grund: "HALT = ZIEL", last };
  }
  const zeit = (t === undefined || t === null) ? performance.now() * 0.001 : t;

  // 1. TIEFE — iqq bleibt nur hier. picasso aus tiefe wird NICHT benutzt / NICHT exportiert.
  const tiefeOut = VECTOR_TIEFE_PICASSO(qi, iqq, zeit);
  const { trieb, engine, tiefe, consequence } = tiefeOut;

  // 2. BIO — zweiter consequence heißt bio_consequence, damit nichts doppelt heißt.
  const bio = CONSEQUENCE_BIO(tiefe, consequence, zeit);
  const { growth, pulse, mutate, branch, hologram } = bio;
  const bio_consequence = consequence;

  // 3. VIS — einzige Picasso-Quelle: PICASSO.run(growth)
  const vis = PICASSO.run(growth);

  const out = {
    N6: { ware: n6?.n1, markt: n6?.n2, balance: n6?.n3, weg: n6?.n4, slide: n6?.n5, wette: n6?.n6 },
    VECTOR: { trieb, engine, tiefe, consequence },
    BIO: { growth, pulse, mutate, branch, hologram, bio_consequence },
    VIS: { vis }
  };
  last = out;
  ZEUGE.push({ n: ZEUGE.length + 1, aktion: "VIS_EXPORT", typ: "EREIGNIS", qi, iqq, t: zeit, halt: false });
  return out;
}

export default VIS_EXPORT;

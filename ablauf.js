// Reine Logik des Trainers, ohne DOM. Getestet in test/ablauf.test.js.

const SCHLUESSEL = 'nuebelnet-trainer-position';

export function bildschirme(inhalt) {
  return [
    { typ: 'start' },
    ...inhalt.schritte.map((_, index) => ({ typ: 'schritt', index })),
    ...inhalt.lagen.map((_, index) => ({ typ: 'lage', index })),
    { typ: 'ende' },
  ];
}

export function weiter(position, anzahl) {
  return Math.min(position + 1, anzahl - 1);
}

export function zurueck(position) {
  return Math.max(position - 1, 0);
}

export function bewerte(lage, antwortIndex) {
  const antwort = lage.antworten[antwortIndex];
  return { richtig: antwort.richtig, erklaerung: antwort.erklaerung };
}

export function teilePlatzhalter(text) {
  return text
    .split(/(\{[^}]*\})/)
    .filter((teil) => teil !== '')
    .map((teil) => ({ text: teil, platzhalter: /^\{[^}]*\}$/.test(teil) }));
}

export function ladePosition(speicher, anzahl) {
  let wert;
  try {
    wert = speicher?.getItem(SCHLUESSEL);
  } catch {
    return 0;
  }
  const zahl = Number.parseInt(wert, 10);
  if (!Number.isInteger(zahl) || zahl < 0) return 0;
  return Math.min(zahl, anzahl - 1);
}

export function speicherePosition(speicher, position) {
  try {
    speicher?.setItem(SCHLUESSEL, String(position));
  } catch {
    // Gesperrter Speicher (z. B. Safari privat): Trainer läuft ohne Fortschritt weiter.
  }
}

// Nur für Screenshots: ?bild=N wählt beim Laden einen Bildschirm.
export function positionAusAdresse(suche, anzahl) {
  const wert = new URLSearchParams(suche).get('bild');
  if (wert === null || !/^\d+$/.test(wert)) return null;
  const zahl = Number(wert);
  return zahl < anzahl ? zahl : null;
}

// Baut die Bildschirme ins DOM. Texte nur über textContent, nie über innerHTML.
import { teilePlatzhalter } from './ablauf.js';

function el(tag, attribute = {}, kinder = []) {
  const knoten = document.createElement(tag);
  for (const [name, wert] of Object.entries(attribute)) {
    if (name === 'onclick') knoten.addEventListener('click', wert);
    else if (wert !== undefined && wert !== false) knoten.setAttribute(name, wert === true ? '' : wert);
  }
  for (const kind of [].concat(kinder)) {
    if (kind === null || kind === undefined) continue;
    knoten.append(kind);
  }
  return knoten;
}

// Text mit {Platzhaltern} als markierte Teile.
function text(tag, inhalt, attribute = {}) {
  const teile = teilePlatzhalter(inhalt).map((teil) => (teil.platzhalter
    ? el('mark', { class: 'platzhalter', title: 'Noch zu klären' }, teil.text)
    : document.createTextNode(teil.text)));
  return el(tag, attribute, teile);
}

function punkte(anzahl, aktiv) {
  return el('div', { class: 'punkte', 'aria-hidden': 'true' },
    Array.from({ length: anzahl }, (_, i) => el('span', { class: i === aktiv ? 'aktiv' : undefined })));
}

function kopf(beschriftung, aktionen) {
  return el('div', { class: 'kopf' }, [
    el('button', { class: 'zurueck', type: 'button', onclick: aktionen.zurueck }, '‹ Zurück'),
    el('span', {}, beschriftung),
  ]);
}

function startAnsicht(inhalt, aktionen, zustand) {
  const { start, installHinweis } = inhalt;
  return [
    el('span', { class: 'prototyp' }, start.prototypHinweis),
    text('h1', start.titel),
    text('p', start.satz),
    zustand.hinweis !== 'keiner' ? text('p', installHinweis[zustand.hinweis], { class: 'hinweis' }) : null,
    zustand.offline
      ? el('p', { class: `offline offline-${zustand.offline}`, role: 'status' }, inhalt.offline[zustand.offline])
      : null,
    el('h2', { class: 'ort' }, start.vorbereitungTitel),
    el('ul', { class: 'liste' }, start.vorbereitung.map((punkt) => text('li', punkt))),
    el('button', { class: 'knopf', type: 'button', onclick: aktionen.weiter }, start.los),
  ];
}

function schrittAnsicht(inhalt, index, aktionen) {
  const schritt = inhalt.schritte[index];
  return [
    kopf(`Schritt ${schritt.nr} von ${inhalt.schritte.length}`, aktionen),
    el('img', { class: 'bild', src: schritt.bild, alt: `Skizze zu Schritt ${schritt.nr}`, width: '320', height: '200' }),
    el('span', { class: 'ort' }, `Am ${schritt.ort === 'Gerät' ? 'Gerät' : schritt.ort === 'App' ? 'Handy in der App' : 'Handy oder Gerät'}`),
    text('h1', schritt.titel),
    text('p', schritt.satz),
    el('details', {}, [el('summary', {}, 'Klappt nicht?'), text('p', schritt.hilfe)]),
    el('button', { class: 'knopf', type: 'button', onclick: aktionen.weiter }, 'Geschafft, weiter'),
    punkte(inhalt.schritte.length, index),
  ];
}

function lageAntwortKnopf(antwort, i, aktionen, gewaehlt) {
  let klasse = 'antwort';
  if (gewaehlt && gewaehlt.index === i) klasse += gewaehlt.richtig ? ' richtig' : ' falsch';
  return el('button', {
    class: klasse,
    type: 'button',
    'aria-pressed': gewaehlt && gewaehlt.index === i ? 'true' : 'false',
    onclick: () => aktionen.antworte(i),
  }, antwort.text);
}

function lageAnsicht(inhalt, index, aktionen, zustand) {
  const lage = inhalt.lagen[index];
  const gewaehlt = zustand.lageAntwort;
  return [
    kopf(`Lage ${index + 1} von ${inhalt.lagen.length}`, aktionen),
    text('h1', lage.titel),
    text('p', lage.lage, { class: 'lage' }),
    el('div', { class: 'antworten' }, lage.antworten.map((a, i) => lageAntwortKnopf(a, i, aktionen, gewaehlt))),
    gewaehlt
      ? text('p', gewaehlt.erklaerung, { class: `erklaerung ${gewaehlt.richtig ? 'richtig' : 'falsch'}`, role: 'status', tabindex: '-1' })
      : null,
    gewaehlt && gewaehlt.richtig
      ? el('button', { class: 'knopf', type: 'button', onclick: aktionen.weiter }, 'Weiter')
      : null,
    punkte(inhalt.lagen.length, index),
  ];
}

function endeAnsicht(inhalt, aktionen) {
  const { ende } = inhalt;
  return [
    text('h1', ende.titel),
    text('p', ende.satz),
    el('button', { class: 'knopf zweit', type: 'button', onclick: aktionen.neuStart }, ende.nochmal),
  ];
}

export function zeige(wurzel, bildschirm, inhalt, aktionen, zustand) {
  let teile;
  if (bildschirm.typ === 'start') teile = startAnsicht(inhalt, aktionen, zustand);
  else if (bildschirm.typ === 'schritt') teile = schrittAnsicht(inhalt, bildschirm.index, aktionen);
  else if (bildschirm.typ === 'lage') teile = lageAnsicht(inhalt, bildschirm.index, aktionen, zustand);
  else teile = endeAnsicht(inhalt, aktionen);
  wurzel.replaceChildren(...teile.filter(Boolean));
}

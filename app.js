// Verdrahtet Inhalt, Ablauf und Ansicht im Browser.
import inhalt from './inhalt.js';
import {
  bildschirme, weiter, zurueck, bewerte, ladePosition, speicherePosition, positionAusAdresse,
} from './ablauf.js';
import { installHinweis, offlineStatus } from './umgebung.js';
import { zeige } from './ansicht.js';

const liste = bildschirme(inhalt);
const anzahl = liste.length;
const wurzel = document.getElementById('trainer');

function speicher() {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

const istInstalliert = window.matchMedia('(display-mode: standalone)').matches
  || window.navigator.standalone === true;

const zustand = {
  position: positionAusAdresse(window.location.search, anzahl) ?? ladePosition(speicher(), anzahl),
  lageAntwort: null,
  hinweis: installHinweis(navigator.userAgent, istInstalliert),
  anzahl,
  offline: null,
};

function gehe(position, { fokus = true } = {}) {
  zustand.position = position;
  zustand.lageAntwort = null;
  speicherePosition(speicher(), position);
  zeichne();
  if (fokus) {
    window.scrollTo(0, 0);
    wurzel.querySelector('h1')?.focus?.();
  }
}

const aktionen = {
  weiter: () => gehe(weiter(zustand.position, anzahl)),
  zurueck: () => gehe(zurueck(zustand.position)),
  neuStart: () => gehe(0),
  antworte: (index) => {
    const bildschirm = liste[zustand.position];
    const ergebnis = bewerte(inhalt.lagen[bildschirm.index], index);
    zustand.lageAntwort = { index, ...ergebnis };
    zeichne();
    // Fokus auf die Erklärung, damit Bildschirmleser sie vorlesen und Weiter direkt folgt.
    const erklaerung = wurzel.querySelector('.erklaerung');
    erklaerung?.focus({ preventScroll: true });
    erklaerung?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
};

function zeichne() {
  zeige(wurzel, liste[zustand.position], inhalt, aktionen, zustand);
  wurzel.querySelectorAll('h1').forEach((h) => h.setAttribute('tabindex', '-1'));
}

document.getElementById('herausgeber').textContent = inhalt.herausgeber;
document.getElementById('stand').textContent = `Stand ${inhalt.stand}`;
gehe(zustand.position, { fokus: false });

async function pruefeOffline() {
  const unterstuetzt = 'serviceWorker' in navigator && 'caches' in window;
  let cacheDa = false;
  if (unterstuetzt) {
    try {
      cacheDa = (await caches.keys()).some((name) => name.startsWith('nuebelnet-trainer-'));
    } catch {
      cacheDa = false;
    }
  }
  const status = offlineStatus({
    unterstuetzt,
    kontrolliert: unterstuetzt && navigator.serviceWorker.controller !== null,
    cacheDa,
    iosBrowser: zustand.hinweis === 'ios',
  });
  if (status !== zustand.offline) {
    zustand.offline = status;
    if (liste[zustand.position].typ === 'start') zeichne();
  }
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', pruefeOffline);
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(pruefeOffline)
    .catch(() => {
      // Ohne Service Worker läuft der Trainer weiter, nur nicht offline.
    });
}
pruefeOffline();

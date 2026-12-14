// Erkennt, welcher Installationshinweis passt. Getestet in test/umgebung.test.js.

export function installHinweis(userAgent, istInstalliert) {
  if (istInstalliert) return 'keiner';
  if (/iPhone|iPad|iPod/.test(userAgent)) return 'ios';
  if (/Android/.test(userAgent)) return 'android';
  return 'keiner';
}

// Ob der Trainer ohne Internet läuft. Auf dem iPhone hat die App auf dem Home-Bildschirm
// eigenen Speicher: Was Safari gespeichert hat, nützt ihr nichts.
export function offlineStatus({ unterstuetzt, kontrolliert, cacheDa, iosBrowser }) {
  if (!unterstuetzt) return 'nicht';
  if (iosBrowser) return 'erst-installieren';
  return kontrolliert && cacheDa ? 'bereit' : 'vorbereitung';
}

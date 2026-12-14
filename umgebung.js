// Erkennt, welcher Installationshinweis passt. Getestet in test/umgebung.test.js.

export function installHinweis(userAgent, istInstalliert) {
  if (istInstalliert) return 'keiner';
  if (/iPhone|iPad|iPod/.test(userAgent)) return 'ios';
  if (/Android/.test(userAgent)) return 'android';
  return 'keiner';
}

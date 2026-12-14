// Alle Texte des Trainers an einer Stelle.
// Ungeklärte Fakten stehen als {Platzhalter} und werden im Trainer markiert angezeigt.
// Regeln: Ansprache mit "Du", ein Satz pro Schritt, keine Gedankenstriche,
// keine PINs, Schlüssel oder Namen.

const inhalt = {
  stand: '14.12.2026',
  herausgeber: 'DARC e.V. OV Schleswig M13 in Kooperation mit der Gemeinde Nübel',

  start: {
    titel: 'NuebelNet Trainer',
    satz: 'In zehn Minuten bist du mit deinem Companion einsatzbereit.',
    prototypHinweis: 'Prototyp, Inhalte noch in Abstimmung.',
    vorbereitungTitel: 'Bevor es losgeht',
    vorbereitung: [
      'Dein Companion mit Antenne liegt vor dir.',
      'Dein Handy ist geladen und Bluetooth ist an.',
      'Die MeshCore-App ist auf dem Handy installiert.',
    ],
    los: "Los geht's",
  },

  installHinweis: {
    ios: 'Tipp: Leg den Trainer auf deinen Home-Bildschirm, dann geht er auch ohne Internet. In Safari unten auf Teilen tippen, dann ‚Zum Home-Bildschirm‘. Danach den Trainer einmal mit Internet über das neue Symbol öffnen.',
    android: 'Tipp: Installier den Trainer, dann geht er auch ohne Internet. Im Chrome-Menü (drei Punkte) ‚App installieren‘ wählen. Danach den Trainer einmal mit Internet über das neue Symbol öffnen.',
  },

  offline: {
    bereit: 'Offline bereit ✓',
    vorbereitung: 'Wird für den Offline-Betrieb vorbereitet …',
    nicht: 'Offline nicht verfügbar, bitte mit Internet nutzen.',
    'erst-installieren': 'Offline bereit erst nach dem Ablegen auf dem Home-Bildschirm (siehe Tipp).',
  },

  schritte: [
    {
      nr: 1,
      titel: 'Antenne dran, dann einschalten',
      satz: 'Schraub die Antenne oben fest, gerade nach oben und nicht geknickt. Dann schieb den Schalter links an der Seite (von vorne gesehen) nach oben.',
      hilfe: 'Schalte nie ohne Antenne ein, das kann das Funkteil beschädigen. Bleibt das Display dunkel, lade zuerst den Akku (letzter Schritt).',
      ort: 'Gerät',
      bild: './bilder/schritt-1.svg',
    },
    {
      nr: 2,
      titel: 'Mit dem Handy koppeln',
      satz: 'Such in der MeshCore-App nach Geräten, wähle „MeshCore-…“ und gib die Zahl vom Display ein.',
      hilfe: 'Ist Bluetooth am Handy an und die MeshCore-App installiert? Die sechsstellige Zahl steht auf der Startseite des Displays.',
      ort: 'App',
      bild: './bilder/schritt-2.svg',
    },
    {
      nr: 3,
      titel: '„Ich bin da“ senden',
      satz: 'Blättere am Gerät mit dem Joystick zur Seite „advert“ und drück ihn.',
      hilfe: 'Ein Advert ist dein „Ich bin da“-Signal. Damit sehen die anderen dein Gerät im Netz.',
      ort: 'Gerät',
      bild: './bilder/schritt-3.svg',
    },
    {
      nr: 4,
      titel: 'Repeater suchen',
      satz: 'Blättere weiter zur Seite „discover“ und drück den Joystick. Nach kurzer Zeit zeigt das Display die Repeater in deiner Nähe.',
      hilfe: 'Ein Repeater ist eine feste Funkstation, die Nachrichten weitergibt. Siehst du mindestens einen, bist du im NuebelNet. Siehst du keinen, stell das Gerät höher und freier, zum Beispiel ans Fenster, und such noch einmal.',
      ort: 'Gerät',
      bild: './bilder/schritt-4.svg',
    },
    {
      nr: 5,
      titel: 'Nachricht an die Funktioner',
      satz: 'Öffne in der App den Kanal „NuebelNet Funktioner“, lies die Nachrichten und schreib eine kurze Nachricht.',
      hilfe: 'Schreiben geht nur in der App. Schreib nicht in „Public“, dort lesen alle mit. Fehlt der Kanal, ist dein Gerät nicht fertig eingerichtet: Melde dich beim Bürgermeister.',
      ort: 'App',
      bild: './bilder/schritt-5.svg',
    },
    {
      nr: 6,
      titel: 'Ist sie angekommen?',
      satz: 'Schau unter deine Nachricht: Steht dort „1 Repeat empfangen“ oder mehr, hat das Netz sie weitergegeben.',
      hilfe: 'Ob jemand sie gelesen hat, zeigt die App bei Kanälen nicht. Nur Direktnachrichten an eine Person zeigen „Zugestellt“ oder „Fehlgeschlagen“. Kommt kein Repeat, such noch einmal nach Repeatern (Schritt 4) und schick die Nachricht dann neu.',
      ort: 'App',
      bild: './bilder/schritt-6.svg',
    },
    {
      nr: 7,
      titel: 'Akku laden',
      satz: 'Lade den Companion mit einem normalen Handy-Ladegerät über USB-C: Rot heißt „lädt“, Blau heißt „voll“.',
      hilfe: 'Ein voller Akku hält mehrere Tage. Den Ladestand zeigt das Batteriesymbol oben rechts im Display.',
      ort: 'Gerät',
      bild: './bilder/schritt-7.svg',
    },
  ],

  lagen: [
    {
      id: 'schublade',
      titel: 'Gerät aus der Schublade',
      lage: 'Stromausfall am Abend. Du sollst dich bei den Funktionern melden. Was machst du zuerst?',
      antworten: [
        {
          text: 'Sofort in der App eine Nachricht schreiben.',
          richtig: false,
          erklaerung: 'Noch nicht: Erst muss das Gerät an, gekoppelt, mit einem Advert sichtbar sein und einen Repeater erreichen.',
        },
        {
          text: 'Antenne prüfen, einschalten, koppeln, Advert senden, Repeater suchen.',
          richtig: true,
          erklaerung: 'Genau. Erst sichtbar machen, dann schreiben.',
        },
        {
          text: 'Eine Nachricht in „Public“ schreiben, da lesen am meisten Leute mit.',
          richtig: false,
          erklaerung: 'In „Public“ liest jeder mit. Für die Funktioner gibt es einen eigenen Kanal, und vorher muss das Gerät ohnehin bereit sein.',
        },
      ],
    },
    {
      id: 'antenne',
      titel: 'Antenne fehlt',
      lage: 'Die Antenne ist abgeschraubt und nicht zu finden. Schaltest du den Companion trotzdem ein?',
      antworten: [
        {
          text: 'Ja, kurz zum Testen.',
          richtig: false,
          erklaerung: 'Auch kurz nicht: Ohne Antenne kann das Funkteil beim Senden Schaden nehmen.',
        },
        {
          text: 'Nein, erst eine Antenne besorgen.',
          richtig: true,
          erklaerung: 'Richtig. Nie ohne Antenne einschalten.',
        },
        {
          text: 'Ja, wenn Bluetooth aus ist.',
          richtig: false,
          erklaerung: 'Bluetooth spielt dafür keine Rolle. Das Gerät funkt trotzdem, zum Beispiel automatische Adverts.',
        },
      ],
    },
    {
      id: 'kanal',
      titel: 'Welcher Kanal?',
      lage: 'Du willst den anderen Funktionern Bescheid geben, dass bei dir alles in Ordnung ist. Wo schreibst du?',
      antworten: [
        {
          text: 'Im Kanal „Public“.',
          richtig: false,
          erklaerung: 'Dort liest jeder mit, der den Public-Kanal hat. Für euch gibt es einen geschlossenen Kanal.',
        },
        {
          text: 'Im Kanal „NuebelNet Funktioner“.',
          richtig: true,
          erklaerung: 'Richtig. Den lesen nur die Funktioner, er ist auf deinem Gerät schon eingerichtet.',
        },
        {
          text: 'Als Direktnachricht an jemanden, den du noch nie getroffen hast.',
          richtig: false,
          erklaerung: 'Direktnachrichten klappen erst, wenn beide Geräte vorher gegenseitig ihr Advert empfangen haben. Nimm den Funktioner-Kanal.',
        },
      ],
    },
    {
      id: 'keine-reaktion',
      titel: 'Keine Reaktion',
      lage: 'Du hast geschrieben, aber niemand antwortet, und unter deiner Nachricht steht kein Repeat. Was hilft am ehesten?',
      antworten: [
        {
          text: 'Die MeshCore-App löschen und neu installieren.',
          richtig: false,
          erklaerung: 'Ohne Internet bekommst du die App nicht zurück. Das Problem ist meist die Funkverbindung, nicht die App.',
        },
        {
          text: 'Am Gerät mit „discover“ nach Repeatern suchen und, wenn keiner kommt, höher und freier stehen, zum Beispiel ans Fenster.',
          richtig: true,
          erklaerung: 'Richtig. Ohne Repeater kommt nichts an, und Funk braucht freie Sicht. Danach die Nachricht einmal neu schicken. {Verabredeter Weg, sobald es Meldeverabredungen gibt}',
        },
        {
          text: 'Die Nachricht zwanzigmal hintereinander schicken.',
          richtig: false,
          erklaerung: 'Das verstopft das Netz für alle. Besser den Standort verbessern und dann einmal neu senden.',
        },
      ],
    },
    {
      id: 'rote-led',
      titel: 'Rote LED',
      lage: 'Der Companion hängt am Ladegerät, die LED leuchtet rot. Was bedeutet das?',
      antworten: [
        {
          text: 'Das Gerät ist defekt.',
          richtig: false,
          erklaerung: 'Keine Sorge: Rot heißt nur, dass der Akku gerade lädt.',
        },
        {
          text: 'Es lädt. Weiter laden, bis die LED blau ist.',
          richtig: true,
          erklaerung: 'Richtig. Blau heißt: Akku voll.',
        },
        {
          text: 'Der Akku ist voll, du kannst abstecken.',
          richtig: false,
          erklaerung: 'Voll ist er erst, wenn die LED blau leuchtet.',
        },
      ],
    },
  ],

  karte: {
    titel: 'Notfallkarte Companion',
    unter: 'MeshCore im NuebelNet, für Funktioner',
    warnung: 'Nie ohne Antenne einschalten!',
    merksaetzeTitel: 'Wenn es hakt',
    merksaetze: [
      { titel: 'Richtiger Kanal', text: 'Nur in „NuebelNet Funktioner“ schreiben, nicht in „Public“.' },
      { titel: 'Angekommen?', text: '„Repeat empfangen“ unter deiner Nachricht heißt: Das Netz hat sie weitergegeben.' },
      { titel: 'Kein Repeat?', text: 'Am Gerät „discover“ drücken. Kein Repeater? Höher und freier stehen, dann einmal neu senden.' },
    ],
    trainer: 'Trainer zum Üben, direkt im Browser ohne Installation:',
    trainerCode: '{QR-Code zum Trainer}',
    prototyp: 'Prototyp, Inhalte in Abstimmung',
  },

  ende: {
    titel: 'Du bist bereit',
    satz: 'Du kennst jetzt alle Handgriffe für den Ernstfall. Details zum Nachlesen stehen in der Kurzbeschreibung des OV.',
    nochmal: 'Noch mal von vorn',
  },
};

export default inhalt;

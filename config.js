/**
 * ============================================================================
 * KONFIGURATION FÜR "WEIHNACHTEN 2026"
 * ============================================================================
 * Diese Datei einfach im selben Ordner wie die "index.html" auf GitHub ablegen.
 * Sie wird automatisch geladen. Du musst später nur noch die Fragen, Antworten
 * und die echten Zahlenschloss-Codes hier eintragen!
 *
 * KURZANLEITUNG FÜR RÄTSEL:
 * -------------------------
 * 1) AUSWAHL-RÄTSEL (Multiple-Choice mit großen Buttons):
 *    {
 *      frage: "Deine Frage hier?",
 *      optionen: ["Antwort A", "Antwort B", "Antwort C", "Antwort D"],
 *      richtigeAntwort: "Antwort B",
 *      hinweis: "" // Leer lassen oder Zeile weglassen -> Hinweis-Button verschwindet automatisch!
 *    }
 *
 * 2) FREITEXT-RÄTSEL (Eingabefeld zum Tippen):
 *    -> Einfach "optionen" weglassen!
 *    -> Bei "richtigeAntwort" kannst du ein Wort ODER mehrere erlaubte Schreibweisen angeben:
 *       richtigeAntwort: ["Weihnachtsbaum", "Tannenbaum", "Christbaum"]
 *
 * 3) ZUFÄLLIGE AUSWAHL BEI MEHR ALS 5 RÄTSELN:
 *    -> Wenn du z. B. 7 oder 10 Rätsel pro Team einträgst, werden bei jedem Start
 *       (und bei jedem Neustart nach 3 verlorenen Herzen) automatisch 5 zufällig ausgelost!
 * ============================================================================
 */

window.WEIHNACHTS_CONFIG = {
  // Wie viele Rätsel pro Durchgang zufällig aus dem Pool gezogen werden:
  raetselProDurchgang: 5,

  // Dateiname(n) für das große Gruppenbild auf der Startseite (ohne Endung):
  groupPhotos: ["gruppenbild", "33180"],

  // Sprüche vom Muffel bei einer falschen Antwort (werden auch vorgelesen):
  muffelTeases: [
    "Haha, daneben! Ein Herz weniger!",
    "Nichts da! So leicht knackt ihr das Schloss nicht!",
    "Falsch geraten! Ich schnappe mir gleich die Plätzchen!",
    "Ohje, das war wohl nix! Versuch es nochmal!",
    "Hihihi, voll vorbei! Die Geschenke gehören bald mir!",
    "Autsch, das war leider kalt wie ein Schneemann!",
    "War das geraten oder einfach mutig? Jedenfalls falsch!",
    "Nope! Der Muffel lacht sich gerade ins Fäustchen!",
    "Oh Mann, da hat wohl der Glühwein mitgeraten!",
    "Knapp daneben ist auch vorbei! Ein Herz ist futsch!",
    "Tja, Pech gehabt! Ich verstecke schon mal die Schleifen!",
    "Das war wohl ein Satz mit X, das war wohl nix!",
    "Hahaha! Mein Zahlenschloss bleibt schön fest zu!",
    "Sicher, dass ihr nicht lieber nochmal überlegen wollt?",
    "Falsch! Dafür esse ich jetzt heimlich einen Lebkuchen!",
    "Upsi! Da hat sich der Fehlerteufel eingeschlichen!",
    "Nix da! So einfach rücke ich den Code nicht raus!",
    "Ohje, noch so ein Patzer und Weihnachten fällt in den Schnee!"
  ],

  // Sprüche vom Guck-Muffel, wenn man ihn am Bildschirmrand antippt:
  muffelPeekLines: [
    "Psst! Ich sehe genau, dass ihr grübelt!",
    "Hihi! Braucht ihr etwa einen Tipp?",
    "Ich passe gut auf eure Geschenke auf!",
    "Hey! Nicht kitzeln, ich bin im geheimen Einsatz!",
    "Na, rauchen schon die Köpfe?",
    "Keine Sorge, ich schaue nur mal, ob ihr schummelt!",
    "Pssst! Habt ihr irgendwo Zimtsterne versteckt?",
    "Erwischt! Aber meinen Geheimcode verrate ich trotzdem nicht!",
    "Ihr denkt ja ganz schön lange nach, hihi!",
    "Finger weg vom Muffel! Löst lieber euer Rätsel!",
    "Ich wette um drei Vanillekipferl, dass ihr das nicht wisst!",
    "Buh! Na, hab ich euch erschreckt?",
    "Also ich wüsste die Antwort ja... aber ich sag nichts!",
    "Hallo da draußen! Macht mal hinne, mir wird kalt!"
  ],

  // Lob-Sprüche vom Rentier bei einer richtigen Antwort:
  reindeerPraises: [
    "Fantastisch! Genau richtig gelöst!",
    "Spitze gemacht! Weiter so!",
    "Wunderbar! Ihr seid echte Weihnachtshelden!",
    "Volltreffer! Auf zum nächsten Rätsel!",
    "Mega stark! Da glüht meine rote Nase vor Freude!",
    "Bravo! Das war absolut goldrichtig!",
    "Juhu! Dem Muffel vergeht gerade das Lachen!",
    "Hammer! Ihr seid ja richtige Rätselprofis!",
    "Perfekt! Ein großer Schritt Richtung Geschenkbox!",
    "Klasse! Das ging ja schneller als der Weihnachtsschlitten!",
    "Genial gelöst! Dafür gibt es einen imaginären Zimtstern!",
    "Wow, ihr habt es echt drauf! Weiter geht's!",
    "Bärenstark! Selbst der Weihnachtsmann applaudiert!",
    "Richtig! Das Zahlenschloss zittert schon vor euch!",
    "Super gemacht! Ihr lasst euch vom Muffel nicht aufhalten!",
    "Weltklasse! Ihr seid kaum noch zu stoppen!",
    "Bingo! Genau das war die richtige Antwort!",
    "Sensationell! Ihr rockt das Weihnachtsfest!"
  ],

  // ==========================================================================
  // DIE 4 TEAMS (HIER SPÄTER EURE ECHTEN CODES & RÄTSEL EINTRAGEN)
  // ==========================================================================
  // DIE 4 TEAMS MIT DEN FERTIGEN ZAHLENSCHLOSS-CODES & JE 8 RÄTSELN
  // ==========================================================================
  teams: [
    // ------------------------------------------------------------------------
    // TEAM 1: ANTONIA & DIANA (Bild 1: Schneemann)
    // ------------------------------------------------------------------------
    {
      id: "antonia-diana",
      name: "Antonia & Diana",
      spokenName: "Antonia und Diana",
      photo: "antonia-diana",
      photos: ["antonia-diana", "33187"],
      photoPosition: "50% 85%",
      color: "#e11d48",

      // Echter Zahlenschloss-Code:
      code: "482",

      // Anzahl der zufällig gezogenen Rätsel pro Durchgang:
      anzahlRaetsel: 5,

      raetsel: [
        {
          frage: "Schaut auf den Schneemann: In welche Richtung zeigt seine Möhrennase und auf welcher Seite hängen die Enden seines Schals (von euch aus gesehen)?",
          optionen: [
            "Nase nach rechts, Schal nach links",
            "Nase nach links, Schal nach rechts",
            "Beide zeigen nach links",
            "Beide zeigen nach rechts"
          ],
          richtigeAntwort: "Nase nach links, Schal nach rechts",
          hinweis: ""
        },
        {
          frage: "Welche Aussage über den Schneemann stimmt wirklich?",
          optionen: [
            "Er besteht aus 3 Kugeln und trägt einen Zylinder.",
            "Er besteht aus 2 Kugeln und hat 3 Bauchknöpfe.",
            "Er besteht aus 2 Kugeln und hat keine Arme.",
            "Er hat 2 Zweige als Arme und keinen Schal."
          ],
          richtigeAntwort: "Er besteht aus 2 Kugeln und hat keine Arme.",
          hinweis: ""
        },
        {
          frage: "Welche Farbe hat die Umrandung von Mütze und Schal – und wie unterscheiden sich die beiden braunen Zäune?",
          optionen: [
            "Blau umrandet; der rechte Zaun ist größer als der linke.",
            "Schwarz umrandet; der linke Zaun ist größer als der rechte.",
            "Blau umrandet; beide Zäune sind gleich groß.",
            "Braun umrandet; der rechte Zaun hat mehr Pfosten."
          ],
          richtigeAntwort: "Blau umrandet; der rechte Zaun ist größer als der linke.",
          hinweis: ""
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\nZählt alle braunen Holzlatten beider Zäune zusammen (alle Pfosten und Querbalken). Nehmt diese Zahl mal die Anzahl der schwarzen Bauchknöpfe. Zieht am Ende die Anzahl der Schneekugeln ab. Was kommt heraus?",
          optionen: ["10", "13", "14", "21"],
          richtigeAntwort: "14",
          hinweis: "Es sind insgesamt 8 Holzlatten, 2 Bauchknöpfe und 2 Schneekugeln. Rechnet: 8 mal 2, und zieht davon 2 ab."
        },
        {
          frage: "Welches Wort entsteht? Zählt im Bild nach und nehmt aus jedem Wort den Buchstaben an dieser Stelle (Beispiel: Bei der Anzahl 2 nehmt ihr den 2. Buchstaben):\n1. Aus KNOPF: Anzahl der Bommel auf der Mütze\n2. Aus SCHNEEMANN: Anzahl aller braunen Holzlatten beider Zäune (Pfosten + Querbalken)\n3. Aus BLAU: Anzahl der schwarzen Bauchknöpfe\n4. Aus WINTER: Anzahl der Holzlatten von nur einem Zaun",
          richtigeAntwort: ["kalt"],
          hinweis: "Nehmt genau diese Buchstaben: den 1. von KNOPF, den 8. von SCHNEEMANN, den 2. von BLAU und den 4. von WINTER. Schreibt sie hintereinander als ein Wort."
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\n1. Zählt alle Stellen, an denen sich zwei braune Zaunlatten überkreuzen, und nehmt diese Zahl mal die Anzahl der Schneekugeln.\n2. Zählt die viereckigen Fenster dazu, die in der Mitte beider Zäune komplett von Holz umrahmt sind.\n3. Zählt am Ende noch die Anzahl der Schneemann-Arme mal 10 dazu.\nWelche Zahl kommt heraus?",
          richtigeAntwort: ["18", "achtzehn"],
          hinweis: "Es gibt 8 Kreuzungspunkte, 2 Schneekugeln, 2 umrahmte Vierecke in den Zäunen und 0 Arme. Rechnet: 8 mal 2, plus 2, plus 0."
        },
        {
          frage: "Bildet eine 4-stellige Zahl (alle 4 Ziffern einfach hintereinander schreiben):\n1. Ziffer: Anzahl der Augen plus Anzahl der Bauchknöpfe\n2. Ziffer: Wie viele Buchstaben hat die Farbe der Nase?\n3. Ziffer: Wie viele dieser 4 Dinge fehlen auf dem Bild: Arme, Zylinder, Besen, Knöpfe?\n4. Ziffer: Anzahl aller senkrechten Zaunpfosten plus Anzahl der Bommel auf der Mütze",
          richtigeAntwort: ["4635"],
          hinweis: "1. Ziffer: 2 Augen + 2 Knöpfe. 2. Ziffer: Zählt die Buchstaben von ORANGE. 3. Ziffer: Nur die Knöpfe sind da, 3 Dinge fehlen. 4. Ziffer: 4 senkrechte Pfosten + 1 Bommel."
        },
        {
          frage: "Links und rechts vom Schneemann steht zweimal das gleiche Ding aus Holz (4 Buchstaben, Einzahl).\nGebt jedem Buchstaben dieses Wortes seine Zahl im Alphabet (A=1, B=2, C=3 ... bis Z=26) und zählt alle 4 Zahlen zusammen.\nZieht danach die Gesamtanzahl aller braunen Holzlatten (Pfosten + Querbalken beider Zäune) ab. Welche Zahl kommt heraus?",
          richtigeAntwort: ["54", "vierundfünfzig"],
          hinweis: "Das Wort heißt ZAUN (Z=26, A=1, U=21, N=14) und es gibt insgesamt 8 Holzlatten. Rechnet: 26 + 1 + 21 + 14, und zieht davon 8 ab."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 2: VERO & SVEN (Bild 3: Schlitten & „Frohe Weihnacht“)
    // ------------------------------------------------------------------------
    {
      id: "vero-sven",
      name: "Vero & Sven",
      spokenName: "Vero und Sven",
      photo: "vero-sven",
      photos: ["vero-sven", "33184"],
      photoPosition: "50% 100%",
      color: "#0d9488",

      // Echter Zahlenschloss-Code:
      code: "739",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Lest die Schrift oben am Himmel Buchstabe für Buchstabe: Was steht dort genau?",
          optionen: [
            "Frohe Weihnachten",
            "Frohe Weihnachten!",
            "Frohe Weihnacht",
            "Schöne Weihnacht"
          ],
          richtigeAntwort: "Frohe Weihnacht",
          hinweis: ""
        },
        {
          frage: "Schaut auf den orangefarbenen Schlitten: In welche Richtung zeigen seine gebogenen Kufen – und was liegt auf ihm?",
          optionen: [
            "Nach links; der Schlitten ist leer.",
            "Nach rechts; es liegen 2 Geschenke darauf.",
            "Nach links; es sitzt ein Rentier darauf.",
            "Nach rechts; der Schlitten ist leer."
          ],
          richtigeAntwort: "Nach links; der Schlitten ist leer.",
          hinweis: ""
        },
        {
          frage: "Wie viele Tannenbäume stehen auf dem Bild – und wo ist der mittlere Baum?",
          optionen: [
            "2 Bäume; dazwischen steht nur der Schlitten.",
            "4 Bäume; zwei stehen hinter der Schrift.",
            "3 Bäume; der mittlere steht komplett vor dem Schlitten.",
            "3 Bäume; der mittlere steht hinter dem Schlitten."
          ],
          richtigeAntwort: "3 Bäume; der mittlere steht hinter dem Schlitten.",
          hinweis: ""
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\nZählt alle Buchstaben der Schrift am Himmel zusammen (ohne Leerzeichen). Nehmt diese Zahl mal die Anzahl der Tannenbäume. Zieht am Ende die Anzahl der Buchstaben des oberen Wortes ab. Was kommt heraus?",
          optionen: ["23", "37", "39", "43"],
          richtigeAntwort: "37",
          hinweis: "„Frohe Weihnacht“ hat 14 Buchstaben, es gibt 3 Bäume und „Frohe“ hat 5 Buchstaben. Rechnet: 14 mal 3, und zieht davon 5 ab."
        },
        {
          frage: "Welches Wort entsteht? Zählt im Bild nach und nehmt aus jedem Wort den Buchstaben an dieser Stelle (Beispiel: Bei der Anzahl 2 nehmt ihr den 2. Buchstaben):\n1. Aus FROHE: Anzahl der Schlitten im Bild\n2. Aus RENTIER: Anzahl der Wörter oben am Himmel\n3. Aus EISBERG: Anzahl der Tannenbäume im Bild\n4. Aus WEIHNACHTSMANN: Anzahl der Buchstaben des unteren Wortes am Himmel",
          richtigeAntwort: ["fest"],
          hinweis: "Nehmt genau diese Buchstaben: den 1. von FROHE, den 2. von RENTIER, den 3. von EISBERG und den 9. von WEIHNACHTSMANN (am Himmel steht „Weihnacht“ mit 9 Buchstaben). Schreibt sie hintereinander als ein Wort."
        },
        {
          frage: "Bildet eine 4-stellige Zahl (alle 4 Ziffern einfach hintereinander schreiben):\n1. Ziffer: Anzahl der Buchstaben des oberen Wortes am Himmel\n2. Ziffer: Anzahl der Buchstaben des unteren Wortes am Himmel\n3. Ziffer: Anzahl der Tannenbäume plus Anzahl der Schlitten\n4. Ziffer: Wie viele dieser 5 Dinge sind im Bild zu sehen: Schlitten, Vollmond, Baumstämme, Schneemann, Schriftzug?",
          richtigeAntwort: ["5943"],
          hinweis: "1. Ziffer: Buchstaben von FROHE (5). 2. Ziffer: Buchstaben von WEIHNACHT (9). 3. Ziffer: 3 Bäume + 1 Schlitten. 4. Ziffer: Nur Schlitten, Baumstämme und Schriftzug sind da (also 3)."
        },
        {
          frage: "Nehmt das obere Wort am Himmel (5 Buchstaben).\nGebt jedem Buchstaben dieses Wortes seine Zahl im Alphabet (A=1, B=2, C=3 ... bis Z=26) und zählt alle 5 Zahlen zusammen.\nRechnet dann: Anzahl der Tannenbäume mal Buchstabenanzahl des unteren Wortes – und zieht dieses Ergebnis davon ab. Welche Zahl kommt heraus?",
          richtigeAntwort: ["25", "fünfundzwanzig"],
          hinweis: "Das obere Wort ist FROHE (F=6, R=18, O=15, H=8, E=5), es gibt 3 Bäume und WEIHNACHT hat 9 Buchstaben. Rechnet: 6 + 18 + 15 + 8 + 5, und zieht davon 27 (3 mal 9) ab."
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\n1. Auf den Schlitten kommen 8 Geschenke für jeden Tannenbaum im Bild.\n2. Dazu kommen 4 Geschenke für jeden Buchstaben des oberen Wortes am Himmel.\n3. Zieht davon 3 Geschenke für jedes Wort am Himmel ab – und 10 Geschenke für jeden Stern am Himmel.\nWie viele Geschenke bleiben auf dem Schlitten?",
          richtigeAntwort: ["38", "achtunddreißig"],
          hinweis: "Es gibt 3 Bäume (3 mal 8 = 24), 5 Buchstaben in FROHE (5 mal 4 = 20), 2 Wörter am Himmel (2 mal 3 = 6) und 0 Sterne. Rechnet: 24 + 20, minus 6, minus 0."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 3: DIDI & NATALIE (Bild 2: Tannenbäume bei Vollmond)
    // ------------------------------------------------------------------------
    {
      id: "didi-natalie",
      name: "Didi & Natalie",
      spokenName: "Didi und Natalie",
      photo: "didi-natalie",
      photos: ["didi-natalie", "33182"],
      photoPosition: "50% 60%",
      color: "#f59e0b",

      // Echter Zahlenschloss-Code:
      code: "256",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Vergleicht die 3 Tannenbäume nach ihrer Höhe: Welcher ist am größten und welcher am kleinsten?",
          optionen: [
            "Der mittlere ist am größten, der linke am kleinsten.",
            "Der rechte ist am größten, der mittlere am kleinsten.",
            "Der linke ist am größten, der rechte am kleinsten.",
            "Alle drei Bäume sind gleich groß."
          ],
          richtigeAntwort: "Der rechte ist am größten, der mittlere am kleinsten.",
          hinweis: ""
        },
        {
          frage: "Wo führen die Fußspuren geradeaus nach hinten in den dunklen Hintergrund?",
          optionen: [
            "Zwischen dem linken und dem mittleren Baum.",
            "Links am linken Baum vorbei.",
            "Rechts am rechten Baum vorbei.",
            "Zwischen dem mittleren und dem rechten Baum."
          ],
          richtigeAntwort: "Zwischen dem mittleren und dem rechten Baum.",
          hinweis: ""
        },
        {
          frage: "Schaut auf den Himmel und die Bäume: Welche Aussage stimmt wirklich?",
          optionen: [
            "Ein gelber Vollmond und keine Sterne am Himmel.",
            "Eine Mondsichel und drei Sterne am Himmel.",
            "Ein Vollmond und rote Kerzen auf den Bäumen.",
            "Schneeflocken am Himmel und Geschenke unter den Bäumen."
          ],
          richtigeAntwort: "Ein gelber Vollmond und keine Sterne am Himmel.",
          hinweis: ""
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\nNehmt die Anzahl der Tannenbäume mal die Anzahl der Buchstaben des Wortes MOND. Zählt danach die Anzahl der Baumstämme dazu. Zieht am Ende die Anzahl der Sterne am Himmel mal 5 ab. Was kommt heraus?",
          optionen: ["10", "15", "16", "20"],
          richtigeAntwort: "15",
          hinweis: "Es sind 3 Bäume, MOND hat 4 Buchstaben, es gibt 3 Stämme und 0 Sterne. Rechnet: 3 mal 4, plus 3, minus 0."
        },
        {
          frage: "Welches Wort entsteht? Zählt im Bild nach und nehmt aus jedem Wort den Buchstaben an dieser Stelle (Beispiel: Bei der Anzahl 2 nehmt ihr den 2. Buchstaben):\n1. Aus WINTER: Anzahl der Monde am Himmel\n2. Aus TANNE: An welcher Stelle (von links gezählt) steht der kleinste Baum?\n3. Aus GELB: Anzahl der Tannenbäume im Bild\n4. Aus MOND: Anzahl der Tannenbäume plus Anzahl der Monde",
          richtigeAntwort: ["wald"],
          hinweis: "Nehmt genau diese Buchstaben: den 1. von WINTER, den 2. von TANNE, den 3. von GELB und den 4. von MOND. Schreibt sie hintereinander als ein Wort."
        },
        {
          frage: "Bildet eine 4-stellige Zahl (alle 4 Ziffern einfach hintereinander schreiben):\n1. Ziffer: Anzahl der Tannenbäume plus Anzahl der Monde\n2. Ziffer: An welcher Stelle (von links gezählt) steht der höchste Baum?\n3. Ziffer: Wie viele dieser 5 Dinge sind im Bild zu sehen: Vollmond, Schneemann, Sterne, Fußspuren, Häuser?\n4. Ziffer: Anzahl aller Baumstämme mal die Anzahl der Bäume links von der Fußspur-Lücke",
          richtigeAntwort: ["4326"],
          hinweis: "1. Ziffer: 3 Bäume + 1 Mond. 2. Ziffer: Der höchste Baum ist der 3. von links. 3. Ziffer: Nur Vollmond und Fußspuren sind zu sehen (also 2). 4. Ziffer: 3 Baumstämme mal 2 linke Bäume."
        },
        {
          frage: "Oben am Nachthimmel leuchtet ein gelber Himmelskörper (4 Buchstaben).\nGebt jedem Buchstaben dieses Wortes seine Zahl im Alphabet (A=1, B=2, C=3 ... bis Z=26) und zählt alle 4 Zahlen zusammen.\nRechnet dann: Anzahl der Bäume mal Anzahl der Baumstämme – und zieht dieses Ergebnis davon ab. Welche Zahl kommt heraus?",
          richtigeAntwort: ["37", "siebenunddreißig"],
          hinweis: "Das Wort heißt MOND (M=13, O=15, N=14, D=4) und es gibt 3 Bäume mit 3 Stämmen. Rechnet: 13 + 15 + 14 + 4, und zieht davon 9 (3 mal 3) ab."
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\n1. Unter jeden Baum links von der Fußspur-Lücke kommen 7 Geschenke, unter jeden Baum rechts davon 9 Geschenke. Zählt alle Geschenke zusammen.\n2. Verdoppelt diese Gesamtzahl (mal 2).\n3. Zieht am Ende für jeden Baumstamm im Bild 2 Geschenke wieder ab.\nWie viele Geschenke bleiben übrig?",
          richtigeAntwort: ["40", "vierzig"],
          hinweis: "Links stehen 2 Bäume (2 mal 7 = 14) und rechts 1 Baum (9), zusammen also 23 Geschenke. Rechnet: 23 mal 2, und zieht davon 6 (3 Stämme mal 2) ab."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 4: LAURA & YANNICK + LU (Bild 4: Rentier am kahlen Baum)
    // ------------------------------------------------------------------------
    {
      id: "laura-yannick-lu",
      name: "Laura & Yannick + Lu",
      spokenName: "Laura, Yannick und Lu",
      photo: "laura-yannick-lu",
      photos: ["laura-yannick-lu", "33181"],
      photoPosition: "50% 15%",
      color: "#7c3aed",

      // Echter Zahlenschloss-Code:
      code: "914",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Schaut auf das Tier mit Geweih: Auf welcher Seite steht es, wohin schaut es und welche Farbe hat seine Nase?",
          optionen: [
            "Rechts im Bild, es schaut nach links, Nase ist rot.",
            "Links im Bild, es schaut nach rechts, Nase ist schwarz.",
            "Rechts im Bild, es schaut nach rechts, Nase ist braun.",
            "Rechts im Bild, es schaut nach links, Nase ist schwarz."
          ],
          richtigeAntwort: "Rechts im Bild, es schaut nach links, Nase ist schwarz.",
          hinweis: ""
        },
        {
          frage: "Welche Aussage über Baum, Boden und Himmel stimmt wirklich?",
          optionen: [
            "Grüner Tannenbaum, weißer Schnee, blauer Sternenhimmel.",
            "Kahler Baum ohne Blätter, grüner Boden, lila-oranger Himmel.",
            "Bunte Herbstblätter, brauner Boden, gelber Vollmond.",
            "Baum mit roten Kugeln, grüner Boden, hellblauer Himmel."
          ],
          richtigeAntwort: "Kahler Baum ohne Blätter, grüner Boden, lila-oranger Himmel.",
          hinweis: ""
        },
        {
          frage: "Was ist auf dem Bild wirklich zu sehen?",
          optionen: [
            "Ein rotes Halsband am Tier und ein Schlitten.",
            "Weiße Schneeflocken und drei kleine Vögel.",
            "Dunkle Spuren auf dem Boden und ein kahler Baum.",
            "Zwei Bäume links und ein kleiner Teich."
          ],
          richtigeAntwort: "Dunkle Spuren auf dem Boden und ein kahler Baum.",
          hinweis: ""
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\nZählt die Anzahl der Beine und der Geweihstangen des Tieres zusammen. Nehmt dieses Ergebnis mal die Buchstabenanzahl des Wortes BAUM. Zieht danach die Anzahl der Bäume im Bild ab und zählt am Ende die Anzahl der Blätter am Baum mal 7 dazu. Was kommt heraus?",
          optionen: ["17", "20", "23", "30"],
          richtigeAntwort: "23",
          hinweis: "Das Tier hat 4 Beine und 2 Geweihstangen (zusammen 6), BAUM hat 4 Buchstaben, es gibt 1 Baum und 0 Blätter. Rechnet: 6 mal 4, minus 1, plus 0."
        },
        {
          frage: "Welches Wort entsteht? Zählt im Bild nach und nehmt aus jedem Wort den Buchstaben an dieser Stelle (Beispiel: Bei der Anzahl 2 nehmt ihr den 2. Buchstaben):\n1. Aus BODEN: Anzahl der Bäume im Bild\n2. Aus LILA: Anzahl der Beine des Tieres\n3. Aus HUF: Anzahl der Geweihstangen auf dem Kopf des Tieres\n4. Aus STAMM: Anzahl der Beine plus Anzahl der Tiere im Bild",
          richtigeAntwort: ["baum"],
          hinweis: "Nehmt genau diese Buchstaben: den 1. von BODEN, den 4. von LILA, den 2. von HUF und den 5. von STAMM. Schreibt sie hintereinander als ein Wort."
        },
        {
          frage: "Bildet eine 4-stellige Zahl (alle 4 Ziffern einfach hintereinander schreiben):\n1. Ziffer: Anzahl der Beine des Tieres plus Anzahl der Bäume im Bild\n2. Ziffer: Wie viele Buchstaben hat die Farbe der Nase des Tieres?\n3. Ziffer: Wie viele dieser 5 Dinge fehlen auf dem Bild: Schneeflocken, Blätter, Geweih, Sterne, Schlitten?\n4. Ziffer: Anzahl der Geweihstangen plus Anzahl der sichtbaren Augen des Tieres",
          richtigeAntwort: ["5743"],
          hinweis: "1. Ziffer: 4 Beine + 1 Baum. 2. Ziffer: Zählt die Buchstaben von SCHWARZ. 3. Ziffer: Nur das Geweih ist da, 4 Dinge fehlen. 4. Ziffer: 2 Geweihstangen + 1 sichtbares Auge."
        },
        {
          frage: "Wie heißt der Kopfschmuck auf dem Kopf des Tieres (6 Buchstaben, fängt mit G an)?\nGebt jedem Buchstaben dieses Wortes seine Zahl im Alphabet (A=1, B=2, C=3 ... bis Z=26) und zählt alle 6 Zahlen zusammen.\nRechnet dann: Anzahl der Beine mal Anzahl der Geweihstangen – und zieht dieses Ergebnis davon ab. Welche Zahl kommt heraus?",
          richtigeAntwort: ["49", "neunundvierzig"],
          hinweis: "Das Wort heißt GEWEIH (G=7, E=5, W=23, E=5, I=9, H=8), das Tier hat 4 Beine und 2 Geweihstangen. Rechnet: 7 + 5 + 23 + 5 + 9 + 8, und zieht davon 8 (4 mal 2) ab."
        },
        {
          frage: "Rechnet Schritt für Schritt mit dem Bild:\n1. An den Baum kommen 9 Kugeln für jedes Bein des Tieres und 6 Kugeln für jede Geweihstange.\n2. Dazu kommen noch 3 Schleifen.\n3. Zieht davon 4 Schmuckstücke für jeden Baum im Bild ab – und 10 für jede Schneeflocke im Bild.\nWie viele Schmuckstücke bleiben am Baum?",
          richtigeAntwort: ["47", "siebenundvierzig"],
          hinweis: "Das Tier hat 4 Beine (4 mal 9 = 36) und 2 Geweihstangen (2 mal 6 = 12), dazu kommen 3 Schleifen, es gibt 1 Baum (1 mal 4 = 4) und 0 Schneeflocken. Rechnet: 36 + 12 + 3, minus 4, minus 0."
        }
      ]
    }
  ]
};
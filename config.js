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
  teams: [
    // ------------------------------------------------------------------------
    // TEAM 1: ANTONIA & DIANA
    // ------------------------------------------------------------------------
    {
      id: "antonia-diana",
      name: "Antonia & Diana",
      spokenName: "Antonia und Diana",
      photo: "antonia-diana",
      photos: ["antonia-diana", "33187"],
      photoPosition: "50% 85%",
      color: "#e11d48",

      // >>> HIER DEN ECHTEN ZAHLENSCHLOSS-CODE EINTRAGEN <<<
      code: "4812",

      // Anzahl der zufällig gezogenen Rätsel für dieses Team:
      anzahlRaetsel: 5,

      // Rätsel-Pool (Beispiel mit 7 Rätseln – davon werden 5 zufällig gewählt):
      raetsel: [
        {
          frage: "Beispiel-Rätsel 1 (Auswahl) für Antonia & Diana: Welche Antwort stimmt?",
          optionen: ["Schneemann", "demo", "Glühwein", "Zimt"],
          richtigeAntwort: "demo",
          hinweis: "Tipp: Wähle einfach demo aus."
        },
        {
          frage: "Beispiel-Rätsel 2 (Freitext) für Antonia & Diana: Gib das Testwort ein.",
          richtigeAntwort: ["demo", "test"],
          hinweis: "Das gesuchte Wort ist demo."
        },
        {
          frage: "Beispiel-Rätsel 3 (Auswahl ohne Hinweis): Was schmückt man an Weihnachten?",
          optionen: ["Einen Kaktus", "Den Weihnachtsbaum", "Eine Straßenlaterne", "Den Rasenmäher"],
          richtigeAntwort: "Den Weihnachtsbaum",
          hinweis: "" // Leer = kein Hinweis-Button wird angezeigt
        },
        {
          frage: "Beispiel-Rätsel 4 (Freitext ohne Hinweis): Tippe noch einmal das Testwort ein.",
          richtigeAntwort: "demo"
          // Wenn "hinweis" ganz fehlt, wird ebenfalls kein Hinweis-Button angezeigt
        },
        {
          frage: "Beispiel-Rätsel 5 (Auswahl): Welche Farbe hat Rudolfs Nase?",
          optionen: ["Blau", "Grün", "Rot", "Gelb"],
          richtigeAntwort: "Rot",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 6 (Auswahl – Zusatz für Zufalls-Pool): Womit fährt der Weihnachtsmann?",
          optionen: ["Schlitten", "Tretroller", "U-Boot", "Traktor"],
          richtigeAntwort: "Schlitten",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 7 (Freitext – Zusatz für Zufalls-Pool): Welches Wort öffnet diesen Test?",
          richtigeAntwort: "demo",
          hinweis: "Es ist wieder demo."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 2: VERO & SVEN
    // ------------------------------------------------------------------------
    {
      id: "vero-sven",
      name: "Vero & Sven",
      spokenName: "Vero und Sven",
      photo: "vero-sven",
      photos: ["vero-sven", "33184"],
      photoPosition: "50% 100%",
      color: "#0d9488",

      // >>> HIER DEN ECHTEN ZAHLENSCHLOSS-CODE EINTRAGEN <<<
      code: "7394",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Beispiel-Rätsel 1 (Auswahl) für Vero & Sven: Welche Antwort stimmt?",
          optionen: ["Lebkuchen", "demo", "Schneeball", "Kerze"],
          richtigeAntwort: "demo",
          hinweis: "Tipp: Wähle demo aus."
        },
        {
          frage: "Beispiel-Rätsel 2 (Freitext) für Vero & Sven: Gib das Testwort ein.",
          richtigeAntwort: ["demo", "test"],
          hinweis: "Das gesuchte Wort ist demo."
        },
        {
          frage: "Beispiel-Rätsel 3 (Auswahl ohne Hinweis): Was fällt im Winter vom Himmel?",
          optionen: ["Konfetti", "Schnee", "Sand", "Popcorn"],
          richtigeAntwort: "Schnee",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 4 (Freitext ohne Hinweis): Tippe noch einmal das Testwort ein.",
          richtigeAntwort: "demo"
        },
        {
          frage: "Beispiel-Rätsel 5 (Auswahl): Was liegt an Heiligabend unter dem Baum?",
          optionen: ["Geschenke", "Schulaufgaben", "Steuererklärungen", "Badehosen"],
          richtigeAntwort: "Geschenke",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 6 (Auswahl – Zusatz für Zufalls-Pool): Wann ist Heiligabend?",
          optionen: ["24. Dezember", "1. Mai", "31. Oktober", "14. Februar"],
          richtigeAntwort: "24. Dezember",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 7 (Freitext – Zusatz für Zufalls-Pool): Welches Wort öffnet diesen Test?",
          richtigeAntwort: "demo",
          hinweis: "Es ist wieder demo."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 3: DIDI & NATALIE
    // ------------------------------------------------------------------------
    {
      id: "didi-natalie",
      name: "Didi & Natalie",
      spokenName: "Didi und Natalie",
      photo: "didi-natalie",
      photos: ["didi-natalie", "33182"],
      photoPosition: "50% 60%",
      color: "#f59e0b",

      // >>> HIER DEN ECHTEN ZAHLENSCHLOSS-CODE EINTRAGEN <<<
      code: "2059",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Beispiel-Rätsel 1 (Auswahl) für Didi & Natalie: Welche Antwort stimmt?",
          optionen: ["Tannenzapfen", "demo", "Stern", "Zuckerstange"],
          richtigeAntwort: "demo",
          hinweis: "Tipp: Wähle demo aus."
        },
        {
          frage: "Beispiel-Rätsel 2 (Freitext) für Didi & Natalie: Gib das Testwort ein.",
          richtigeAntwort: ["demo", "test"],
          hinweis: "Das gesuchte Wort ist demo."
        },
        {
          frage: "Beispiel-Rätsel 3 (Auswahl ohne Hinweis): Wie viele Kerzen hat ein klassischer Adventskranz?",
          optionen: ["2", "4", "6", "12"],
          richtigeAntwort: "4",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 4 (Freitext ohne Hinweis): Tippe noch einmal das Testwort ein.",
          richtigeAntwort: "demo"
        },
        {
          frage: "Beispiel-Rätsel 5 (Auswahl): Welches Gewürz gehört typisch in Plätzchen?",
          optionen: ["Zimt", "Knoblauch", "Curry", "Pfeffer"],
          richtigeAntwort: "Zimt",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 6 (Auswahl – Zusatz für Zufalls-Pool): Welches Tier zieht den Schlitten?",
          optionen: ["Rentier", "Känguru", "Pinguin", "Kamel"],
          richtigeAntwort: "Rentier",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 7 (Freitext – Zusatz für Zufalls-Pool): Welches Wort öffnet diesen Test?",
          richtigeAntwort: "demo",
          hinweis: "Es ist wieder demo."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // TEAM 4: LAURA & YANNICK + LU
    // ------------------------------------------------------------------------
    {
      id: "laura-yannick-lu",
      name: "Laura & Yannick + Lu",
      spokenName: "Laura, Yannick und Lu",
      photo: "laura-yannick-lu",
      photos: ["laura-yannick-lu", "33181"],
      photoPosition: "50% 15%",
      color: "#7c3aed",

      // >>> HIER DEN ECHTEN ZAHLENSCHLOSS-CODE EINTRAGEN <<<
      code: "6183",

      anzahlRaetsel: 5,
      raetsel: [
        {
          frage: "Beispiel-Rätsel 1 (Auswahl) für Laura & Yannick + Lu: Welche Antwort stimmt?",
          optionen: ["Christkind", "demo", "Schlitten", "Glocke"],
          richtigeAntwort: "demo",
          hinweis: "Tipp: Wähle demo aus."
        },
        {
          frage: "Beispiel-Rätsel 2 (Freitext) für Laura & Yannick + Lu: Gib das Testwort ein.",
          richtigeAntwort: ["demo", "test"],
          hinweis: "Das gesuchte Wort ist demo."
        },
        {
          frage: "Beispiel-Rätsel 3 (Auswahl ohne Hinweis): Wie viele Türchen hat ein Adventskalender?",
          optionen: ["10", "24", "31", "50"],
          richtigeAntwort: "24",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 4 (Freitext ohne Hinweis): Tippe noch einmal das Testwort ein.",
          richtigeAntwort: "demo"
        },
        {
          frage: "Beispiel-Rätsel 5 (Auswahl): Was baut man gerne im Schnee?",
          optionen: ["Sandburg", "Schneemann", "Lagerfeuer", "Hängematte"],
          richtigeAntwort: "Schneemann",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 6 (Auswahl – Zusatz für Zufalls-Pool): Was trinkt man warm auf dem Weihnachtsmarkt?",
          optionen: ["Kinderpunsch", "Eiskaffee", "Limo mit Eis", "Milchshake"],
          richtigeAntwort: "Kinderpunsch",
          hinweis: ""
        },
        {
          frage: "Beispiel-Rätsel 7 (Freitext – Zusatz für Zufalls-Pool): Welches Wort öffnet diesen Test?",
          richtigeAntwort: "demo",
          hinweis: "Es ist wieder demo."
        }
      ]
    }
  ]
};
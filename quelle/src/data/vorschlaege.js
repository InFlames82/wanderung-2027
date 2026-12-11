// src/data/vorschlaege.js
// Inhalte aus:
//  - https://inflames82.github.io/wanderung-2027/ (Sasbachwalden)
//  - https://inflames82.github.io/wanderung-2027/feldberg.html (Feldberg)
//  - https://inflames82.github.io/wanderung-2027/ziele.html (Zielvergleich)
//  - Claude Doc "Schwarzwald-Wanderwochenende 2027 – erster Plan" (Hinterzarten)
// Koordinaten der Wegpunkte sind Näherungswerte (ca.) und nur zur Orientierung.
// Die Linien auf den Karten verbinden die Wegpunkte schematisch, sie zeigen NICHT den echten Wegverlauf.

export const vorschlaege = [
  {
    id: 'sasbachwalden',
    nr: 1,
    titel: 'Schnapsbrunnen-Wochenende',
    ort: 'Sasbachwalden',
    region: 'Nordschwarzwald, Hornisgrinde',
    quelle: 'https://inflames82.github.io/wanderung-2027/',
    kurz: 'Weindorf am Westhang der Hornisgrinde. Genusstour zu den Schnapsbrunnen und eine harte Gipfeltour über die Gaishöll-Wasserfälle.',
    zeitraum: 'Freitag bis Sonntag, 2 Wandertage',
    kennzahlen: {
      auto: 'ca. 4:00 h (409 km) laut Zielvergleich, ca. 5 h (450 bis 470 km) laut Detailseite',
      bahn: 'ca. 5:00 h laut Zielvergleich',
      grosseTour: '19,4 km oder 17,4 km'
    },
    anreise: [
      { art: 'Auto', text: 'Ab Bühne/Borgentreich ca. 450 bis 470 km, ca. 5 Stunden (Detailseite). Der Zielvergleich nennt 409 km und ca. 4:00 h reine Fahrzeit.', unsicher: 'Die beiden Seiten nennen unterschiedliche Entfernungen.' },
      { art: 'Bahn', text: 'Der Zielvergleich nennt ca. 5:00 h mit Umstiegen. Eine konkrete Zugverbindung steht auf der Seite nicht.', unsicher: 'Zielbahnhof und Umstiege nicht geprüft.' },
      { art: 'Vor Ort', text: 'Bus 7123 (Achern–Mummelsee) für die Rückfahrt von Unterstmatt. Mit der KONUS-Gästekarte kostenlos.' }
    ],
    ablauf: [
      { tag: 'Freitag', text: 'Früh los, mittags Ankunft, Schnapsbrunnenweg 2 (13 km)' },
      { tag: 'Samstag', text: 'Start ca. 8 Uhr, Hornisgrinde-Runde (Option A) oder Saschwaller Steig (Option B)' },
      { tag: 'Sonntag', text: 'Frühstück, Abfahrt ca. 10 bis 11 Uhr' }
    ],
    touren: [
      {
        id: 'schnapsbrunnenweg',
        anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Start und Ziel liegen im Ort Sasbachwalden. Hinweis: Das Hotel Grüner Baum liegt im Ortsteil Brandmatt, den Weg von dort ins Dorf habe ich nicht geprüft.' },
        tag: 'Freitag',
        name: 'Schnapsbrunnenweg 2',
        typ: 'Rundweg',
        km: 13,
        hm: 430,
        dauer: 'ca. 4 h',
        schwierigkeit: 'mittel',
        startZiel: 'Sasbachwalden (Ort)',
        beschreibung: 'Durch Weinberge, Obstwiesen und Wiesen zu den Schnapsbrunnen (Selbstbedienung gegen kleines Entgelt, Kleingeld mitnehmen). Eine Komoot-Variante ist 10,9 km lang.',
        einkehr: ['Biergarten am Spinnerhof (an der Strecke)'],
        punkte: [
          { name: 'Sasbachwalden', lat: 48.6169, lng: 8.1295 }
        ],
        hinweisKarte: 'Den genauen Verlauf kenne ich nicht. Die Karte zeigt nur den Startort.',
        links: [
          { text: 'Outdooractive', url: 'https://www.outdooractive.com/de/route/wanderung/sasbachwalden/schnapsbrunnenweg-2/3894400/' },
          { text: 'GPX (DVV)', url: 'https://www.dvv-wandern.de/permanente-wanderwege/baden-wuerttemberg/wanderweg/schnapsbrunnenweg-2' },
          { text: 'Komoot-Variante 10,9 km', url: 'https://www.komoot.com/de-de/smarttour/e969148980/schnapsbrunnenweg-2-besondere-uebernachtungen-im-schwarzwald' }
        ]
      },
      {
        id: 'hornisgrinde',
        anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Rundweg ab Sasbachwalden, der GPX-Start liegt am Ortsrand. Hinweis zum Hotel Grüner Baum (Brandmatt) wie am Freitag.' },
        tag: 'Samstag, Option A',
        name: 'Hornisgrinde-Runde',
        typ: 'Rundweg',
        km: 19.4,
        hm: 1006,
        dauer: 'ca. 6:45 h',
        schwierigkeit: 'schwer',
        startZiel: 'Sasbachwalden (Ort)',
        beschreibung: 'Über die Gaishöll-Wasserfälle (13 Brücken, 225 Stufen) auf das Hochplateau mit Hochmoor, Hornisgrindeturm und Bismarckturm. Trittsicherheit nötig.',
        einkehr: ['Am Gipfel wenig, Verpflegung und Wasser mitnehmen', 'Optional Berghotel Mummelsee mit Seeterrasse, ca. 1,5 km vom Turm'],
        punkte: [
          { name: 'Sasbachwalden', lat: 48.6169, lng: 8.1295 },
          { name: 'Gaishöll-Wasserfälle', lat: 48.6116, lng: 8.1516 },
          { name: 'Hornisgrindeturm', lat: 48.6078, lng: 8.2008 },
          { name: 'Bismarckturm', lat: 48.6010, lng: 8.2010 },
          { name: 'Sasbachwalden', lat: 48.6169, lng: 8.1295 }
        ],
        extra: [{ name: 'Mummelsee (optional)', lat: 48.5975, lng: 8.2010 }],
        links: [
          { text: 'Komoot', url: 'https://www.komoot.com/de-de/smarttour/24426618' }
        ]
      },
      {
        id: 'saschwaller-steig',
        anfahrt: { kurz: 'Bus zurück', text: 'Hin zu Fuß ab Sasbachwalden. Das Ziel Unterstmatt liegt ca. 7 km Luftlinie vom Start, zurück laut Quelle mit Bus 7123 (Achern–Mummelsee), mit KONUS-Gästekarte kostenlos. Ob der Bus direkt nach Sasbachwalden fährt oder ihr z. B. in Achern umsteigen müsst, habe ich nicht geprüft.' },
        tag: 'Samstag, Option B',
        name: 'Saschwaller Steig',
        typ: 'Streckentour',
        km: 17.4,
        hm: 1107,
        dauer: 'ca. 6 h',
        schwierigkeit: 'schwer',
        startZiel: 'Sasbachwalden bis Unterstmatt, zurück mit Bus 7123',
        beschreibung: 'Über die Gaishöll-Wasserfälle, die Burgruine Brigittenschloss und den Grindenpfad (Bohlenweg). Kein Wegstück doppelt.',
        einkehr: ['Auf der Seite nicht genannt'],
        punkte: [
          { name: 'Sasbachwalden', lat: 48.6169, lng: 8.1295 },
          { name: 'Gaishöll-Wasserfälle', lat: 48.6116, lng: 8.1516 },
          { name: 'Brigittenschloss', lat: 48.6035, lng: 8.1630 },
          { name: 'Hornisgrinde (Grindenpfad)', lat: 48.6078, lng: 8.2008 },
          { name: 'Unterstmatt (Bus 7123)', lat: 48.6260, lng: 8.1950 }
        ],
        links: [
          { text: 'Outdooractive', url: 'https://www.outdooractive.com/de/route/wanderung/schwarzwald/sasbachwalden-saschwaller-steig/807966912/' }
        ]
      }
    ],
    unterkuenfte: [
      { name: 'Hotel Grüner Baum ***', ort: 'Sasbachwalden', art: 'Appartement 75 m² für 4 Personen', preis: 'ca. 152 € pro Nacht', hinweis: '', url: 'https://gruenerbaum-brandmatt.de/' },
      { name: 'Naturhotel Holzwurm', ort: 'Am Altenrain 12, Sasbachwalden', art: 'Appartements für 1 bis 5 Personen', preis: 'nicht angegeben', hinweis: '', url: 'https://www.naturhotel-holzwurm.de/' },
      { name: 'Der Engel', ort: 'Talstraße 14, Sasbachwalden', art: 'Ferienhaus „Oma Ludwin“ für 4 bis 6 Personen', preis: 'nicht angegeben', hinweis: '', url: 'https://engel-sasbachwalden.de/' }
    ],
    fruehstueckHinweis: 'Ob Frühstück inklusive ist, steht auf der Seite nicht. Bitte bei der Anfrage klären.',
    einkehr: [
      'Biergarten am Spinnerhof',
      'Hotel Talmühle und Fäßlewirt',
      'Berghotel Mummelsee (optional, Samstag)',
      'Winzerstuben und Gaststätten im Ort, u. a. Alde Gott (abends)'
    ],
    hinweise: [
      'Kleingeld für die Schnapsbrunnen mitnehmen.',
      'Samstag: Trittsicherheit nötig (Stufen an den Wasserfällen, felsige Stellen).',
      'Samstag: Verpflegung und Wasser mitnehmen.'
    ],
    buchung: [
      'Termin festlegen',
      'Unterkunft früh buchen (Grüner Baum, Holzwurm oder Der Engel) und Frühstück klären',
      'Anreise klären: Auto (wer fährt?) oder Zugverbindung prüfen',
      'KONUS-Gästekarte bei der Unterkunft erfragen (Bus 7123)',
      'Option A oder B für Samstag festlegen',
      'Kleingeld für die Schnapsbrunnen einpacken'
    ],
    links: [
      { text: 'Sasbachwalden', url: 'https://www.sasbachwalden.de/' },
      { text: 'Achertal', url: 'https://www.achertal.de/' },
      { text: 'Nationalparkregion', url: 'https://www.nationalparkregion-schwarzwald.de/' },
      { text: 'Hornisgrinde (Wikipedia)', url: 'https://de.wikipedia.org/wiki/Hornisgrinde' }
    ]
  },
  {
    id: 'feldberg',
    nr: 2,
    titel: 'Gipfelwochenende am Feldberg',
    ort: 'Feldberg-Ort oder Bärental',
    region: 'Hochschwarzwald',
    quelle: 'https://inflames82.github.io/wanderung-2027/feldberg.html',
    kurz: 'Höchster Gipfel im Schwarzwald (1.493 m). Genießerpfad mit Hütten am ersten Tag, Kammwanderung über Herzogenhorn nach Todtnau am zweiten.',
    zeitraum: 'Freitag bis Sonntag, 2 Wandertage (bei Bahnanreise ab Donnerstag empfohlen)',
    kennzahlen: {
      auto: 'ca. 5:20 h (525 km) laut Zielvergleich, ca. 5,5 bis 6 h (550 km) laut Detailseite',
      bahn: 'ca. 6:30 h laut Zielvergleich',
      grosseTour: '22,1 km (kürzer 16 km)'
    },
    anreise: [
      { art: 'Bahn', text: 'Paderborn Hbf oder Warburg (Westf) mit ICE/IC nach Freiburg Hbf, ca. 5:15 h, 1 bis 2 Umstiege, Sparpreis ab ca. 35 € pro Person bei früher Buchung. Ab Freiburg mit der Höllentalbahn (ca. 40 min) nach Titisee, dann Dreiseenbahn (ca. 10 min) bis Feldberg-Bärental. Am Wochenende fährt zusätzlich der Freizeitexpress Höllentäler direkt Freiburg–Feldberg-Bärental (ca. 50 min).' },
      { art: 'Auto', text: 'Ca. 550 km, ca. 5,5 bis 6 h (Detailseite). Der Zielvergleich nennt 525 km und ca. 5:20 h.', unsicher: 'Die beiden Seiten nennen unterschiedliche Entfernungen.' },
      { art: 'Vor Ort', text: 'Mit Übernachtung ist der Nahverkehr mit der KONUS-Gästekarte kostenlos, inkl. Höllentalbahn, Dreiseenbahn und Bus 7300.' }
    ],
    ablauf: [
      { tag: 'Freitag', text: 'Früh los, mittags Ankunft, nachmittags Feldbergsteig, abends Einkehr in einer Hütte' },
      { tag: 'Samstag', text: 'Start ca. 8 Uhr, Höhenzüge-Tour bis Todtnau, mit dem Bus zurück' },
      { tag: 'Sonntag', text: 'Frühstück, optional kurzer Spaziergang, Abfahrt ca. 10 bis 11 Uhr' }
    ],
    touren: [
      {
        id: 'feldbergsteig',
        anfahrt: { kurz: 'zu Fuß ab Feldberg-Ort', text: 'Kein Bus nötig, wenn ihr in Feldberg-Ort wohnt (Schwalbe, Black Forest Lodge): Start und Ziel ist das Haus der Natur. Vom Ferienhaus Frei in Hinterzarten (ca. 7 km Luftlinie) braucht ihr Bahn und Bus. Laut Quelle sind Dreiseenbahn und Bus 7300 mit KONUS kostenlos, die genaue Verbindung habe ich nicht geprüft.' },
        tag: 'Freitag',
        name: 'Feldbergsteig (Genießerpfad)',
        typ: 'Rundweg',
        km: 12.4,
        hm: 550,
        dauer: 'ca. 4,5 bis 5 h',
        schwierigkeit: 'schwer',
        startZiel: 'Haus der Natur',
        beschreibung: 'Über den Seebuck mit Bismarckdenkmal (1.449 m) auf den Feldberg-Gipfel (1.493 m), durch das Zastler Loch und hinunter zum Feldsee.',
        einkehr: ['St. Wilhelmer Hütte', 'Zastler Hütte', 'Baldenweger Hütte', 'Gastronomie am Haus der Natur'],
        punkte: [
          { name: 'Haus der Natur', lat: 47.8617, lng: 8.0346 },
          { name: 'Seebuck / Bismarckdenkmal', lat: 47.8660, lng: 8.0230 },
          { name: 'Feldberg-Gipfel', lat: 47.8739, lng: 8.0044 },
          { name: 'St. Wilhelmer Hütte', lat: 47.8838, lng: 8.0040 },
          { name: 'Zastler Hütte', lat: 47.8905, lng: 8.0167 },
          { name: 'Baldenweger Hütte', lat: 47.8840, lng: 8.0380 },
          { name: 'Feldsee', lat: 47.8706, lng: 8.0333 },
          { name: 'Haus der Natur', lat: 47.8617, lng: 8.0346 }
        ],
        links: [
          { text: 'Komoot', url: 'https://www.komoot.com/de-de/smarttour/e679082235/feldbergsteig-geniesserpfade-im-schwarzwald' },
          { text: 'Offizielle Tour', url: 'https://www.schwarzwald-tourismus.info/touren/geniesserpfad-feldbergsteig-c235026f37' }
        ]
      },
      {
        id: 'hoehenzuege',
        anfahrt: { kurz: 'Bus hin und zurück', text: 'Streckentour, also Fahrt nötig. Hin: Der Start am Stübenwasen liegt nicht in Feldberg-Ort. Wie ihr dorthin kommt, nennt die Quelle nicht, eine Busverbindung habe ich nicht gefunden (ggf. Taxi). Zurück: laut Quelle ab Todtnau mit dem Bus zum Feldberg.' },
        tag: 'Samstag',
        name: 'Über die Höhenzüge des Südschwarzwaldes',
        typ: 'Streckentour',
        km: 22.1,
        hm: 826,
        dauer: 'ca. 7 h',
        schwierigkeit: 'schwer',
        startZiel: 'Stübenwasen bis Todtnau (Hasenhorn), zurück mit dem Bus',
        beschreibung: 'Vom Stübenwasen über den Feldberg und das Herzogenhorn (1.415 m) zum Hasenhorn bei Todtnau. Trittsicherheit nötig. Eine kürzere Variante hat 16 km.',
        einkehr: ['Am Kamm wenig, Verpflegung und Wasser mitnehmen', 'Krunkelbachhütte liegt unterwegs'],
        punkte: [
          { name: 'Stübenwasen', lat: 47.8525, lng: 7.9680 },
          { name: 'Feldberg-Gipfel', lat: 47.8739, lng: 8.0044 },
          { name: 'Herzogenhorn', lat: 47.8296, lng: 8.0130 },
          { name: 'Hasenhorn', lat: 47.8250, lng: 7.9300 },
          { name: 'Todtnau', lat: 47.8290, lng: 7.9450 }
        ],
        links: [
          { text: 'Offizielle Tour', url: 'https://www.hochschwarzwald.de/touren/ueber-die-hoehenzuege-des-suedschwarzwaldes-b70c9ce48e' },
          { text: 'Kürzere Variante 16 km (Komoot)', url: 'https://www.komoot.com/de-de/tour/535050775' }
        ]
      }
    ],
    unterkuenfte: [
      { name: 'Ferienwohnung „Schwalbe“', ort: 'Feldberg-Ort', art: '65 m², 2 Schlafzimmer, max. 4 Personen', preis: 'ca. 153 € pro Nacht', hinweis: '', url: 'https://www.hochschwarzwald.de/hochschwarzwald/ukv/house/Feldberg-Ferienwohnung-Ferienwohnungen-am-Feldberg-FIT00020070055353137' },
      { name: 'Black Forest Lodge', ort: 'Am Sommerberg 28, Feldberg', art: 'Comfort-Studio 75 m², 4 Personen', preis: 'nicht angegeben', hinweis: '', url: 'https://de.hotels.com/ho866861984/black-forest-lodge-feldberg-deutschland/' },
      { name: 'Ferienhaus Frei', ort: 'Hinterzarten', art: 'Appartement für 4 Personen', preis: 'ca. 99 € pro Nacht', hinweis: '', url: 'https://www.hochschwarzwald.de/hochschwarzwald/ukv/house/Hinterzarten-Ferienwohnung-Ferienhaus-Frei-FIT00020072102113352' }
    ],
    fruehstueckHinweis: 'Alle drei sind Ferienwohnungen oder Studios. Ob Frühstück angeboten wird, steht auf der Seite nicht.',
    einkehr: [
      'St. Wilhelmer Hütte, Zastler Hütte, Baldenweger Hütte (Freitag)',
      'Gastronomie am Haus der Natur',
      'Krunkelbachhütte (Samstag)',
      'Abends: Gasthäuser in Feldberg-Ort und Bärental'
    ],
    hinweise: [
      'Auf 1.000 bis 1.500 m ist es auch im Sommer deutlich kühler. Eine Schicht mehr mitnehmen, auf Wetterumschwünge achten.',
      'Samstag: Trittsicherheit nötig.',
      'Samstag: Verpflegung und Wasser mitnehmen.'
    ],
    buchung: [
      'Termin festlegen',
      'Unterkunft früh buchen (Schwalbe, Black Forest Lodge oder Ferienhaus Frei) und Frühstück klären',
      'Zugtickets mit Sparpreis früh buchen (ab ca. 35 € pro Person)',
      'KONUS-Gästekarte bei der Unterkunft erfragen',
      'Busverbindung Todtnau–Feldberg für Samstag prüfen',
      'Warme Kleidung und Regenschutz einpacken'
    ],
    links: [
      { text: 'Hochschwarzwald', url: 'https://www.hochschwarzwald.de/' },
      { text: 'Der Feldberg', url: 'https://www.der-feldberg.de/' },
      { text: 'Naturpark Südschwarzwald', url: 'https://www.naturpark-suedschwarzwald.de/' },
      { text: 'Feldberg (Wikipedia)', url: 'https://de.wikipedia.org/wiki/Feldberg_(Schwarzwald)' }
    ]
  },
  {
    id: 'hinterzarten',
    nr: 3,
    neu: true,
    titel: 'Hinterzarten, Feldberg und Rothaus',
    ort: 'Hinterzarten',
    region: 'Hochschwarzwald, Südschwarzwald',
    quelle: 'https://claude.ai/artifact/LyycyQprVpkH4RXZC7SToC',
    kurz: 'Hotel am Bahnhof Hinterzarten, ganz ohne Auto. Ravennaschlucht am Ankunftstag, 25,9-km-Feldbergrunde mit Hütten, Samstag zur Brauerei Rothaus.',
    zeitraum: 'Donnerstag bis Sonntag, 3 Nächte, 3 Wandertage',
    kennzahlen: {
      auto: 'ca. 5 h (ca. 500 km), realistisch 5,5 bis 6 h',
      bahn: 'ca. 6 h Tür zu Tür (geschätzt)',
      grosseTour: '25,9 km'
    },
    anreise: [
      { art: 'Bahn', text: 'Warburg–Kassel-Wilhelmshöhe 25 bis 35 min, Kassel–Freiburg ab 3:55 h mit 1 Umstieg, Freiburg–Hinterzarten ca. 30 bis 40 min, dazu Umstiege und der Weg zum Bahnhof Warburg. Kassel–Freiburg ab 58,39 € pro Person und Strecke (DB-Ab-Preis Dezember 2026).', unsicher: 'Freiburg–Hinterzarten ist eine Annahme. Fahrzeiten für 2027 gibt es erst mit dem neuen Fahrplan.' },
      { art: 'Auto', text: 'Ca. 500 km, ca. 5 h ohne Stau. Referenzwert Warburg–Neuenburg am Rhein: 497 km, 4:41 h.', unsicher: 'Route ab Bühne nicht berechnet.' },
      { art: 'Vor Ort', text: 'Hinterzarten hat einen eigenen Bahnhof an der Höllentalbahn. Hotel Sonne Garni liegt 200 m vom Bahnhof.', unsicher: 'Ob die Gästekarte Bus und Bahn kostenlos macht, beim Hotel erfragen.' }
    ],
    ablauf: [
      { tag: 'Donnerstag', text: 'Anreise, nachmittags Ravennaschlucht (7,5 km)' },
      { tag: 'Freitag', text: 'Feldberg-Rundwanderung (25,9 km) mit Einkehr' },
      { tag: 'Samstag', text: 'Schluchsee–Rothaus-Runde (14,5 km) mit Brauerei-Einkehr' },
      { tag: 'Sonntag', text: 'Frühstück, Rückreise' }
    ],
    touren: [
      {
        id: 'ravennaschlucht',
        anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Der GPX-Start am Ravenna-Viadukt liegt ca. 2,5 km Luftlinie vom Bahnhof Hinterzarten. Laut schwarzwaldportal.com ca. 20 bis 30 min zu Fuß bergab (an anderer Stelle nennt die Seite 45 bis 60 min). Zurück entsprechend bergauf, das kommt zu den 7,5 km dazu.' },
        tag: 'Donnerstag',
        name: 'Rundtour Ravennaschlucht und Höllental',
        typ: 'Rundweg',
        km: 7.5,
        hm: null,
        dauer: 'ca. 2:25 h',
        schwierigkeit: 'nicht angegeben',
        startZiel: 'Wanderparkplatz zwischen B 31 und Höllsteig (nicht der Bahnhof)',
        beschreibung: 'Durch die Schlucht mit Wasserfällen und am Ravenna-Viadukt vorbei. Das Hofgut Sternen liegt an der Strecke. Vom Bahnhof Hinterzarten kommen noch einige Kilometer dazu.',
        einkehr: ['Hofgut Sternen liegt an der Strecke, ob man dort einkehren kann, steht nicht in der Quelle'],
        punkte: [
          { name: 'Bahnhof Hinterzarten', lat: 47.9027, lng: 8.1060 },
          { name: 'Ravenna-Viadukt', lat: 47.9133, lng: 8.0716 },
          { name: 'Hofgut Sternen', lat: 47.9140, lng: 8.0680 }
        ],
        hinweisKarte: 'Der Verlauf ab Bahnhof ist noch nicht geplant. Die Linie zeigt nur die grobe Richtung.',
        links: [
          { text: 'Tourbeschreibung', url: 'https://www.ich-geh-wandern.de/rundtour-ravennaschlucht-und-höllental-mit-hofgut-sternen-und-piketfelsen' }
        ]
      },
      {
        id: 'feldberg-runde',
        anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Die GPX startet ca. 200 m vom Bahnhof Hinterzarten, also direkt am Hotel Sonne Garni.' },
        tag: 'Freitag',
        name: 'Feldberg-Rundwanderung ab Hinterzarten',
        typ: 'Rundweg',
        km: 25.9,
        hm: null,
        dauer: 'ca. 7:20 h ohne Pausen, mit 3 bis 4 Pausen 9 bis 10 h',
        schwierigkeit: 'nicht angegeben',
        startZiel: 'Hinterzarten (ca. 890 m), Gipfel 1.493 m',
        beschreibung: 'Von Hinterzarten hinauf auf den Feldberg und zurück. Ruhetage und Öffnungszeiten der Hütten vor dem Termin prüfen.',
        einkehr: ['Jägerheim am Rinken', 'Baldenweger Hütte (ca. km 15)', 'Bistenhof (Rückweg)'],
        punkte: [
          { name: 'Hinterzarten', lat: 47.9027, lng: 8.1060 },
          { name: 'Jägerheim am Rinken', lat: 47.8890, lng: 8.0550 },
          { name: 'Feldberg-Gipfel', lat: 47.8739, lng: 8.0044 },
          { name: 'Baldenweger Hütte', lat: 47.8840, lng: 8.0380 },
          { name: 'Hinterzarten', lat: 47.9027, lng: 8.1060 }
        ],
        hinweisKarte: 'Reihenfolge der Wegpunkte aus der Tourbeschreibung abgeleitet. Lage des Bistenhofs unbekannt, daher nicht eingezeichnet.',
        links: [
          { text: 'Tourbeschreibung', url: 'https://www.ich-geh-wandern.de/feldberg-rundwanderung-von-hinterzarten-hinauf-auf-den-h%C3%B6chsten-im-schwarzwald' },
          { text: 'Große Hüttenrunde (Alternative, 13,1 km)', url: 'https://www.hochschwarzwald.de/touren/grosse-huettenrunde-3521f68331' }
        ]
      },
      {
        id: 'rothaus',
        anfahrt: { kurz: 'Bahn hin und zurück', text: 'Mit der S1 von Hinterzarten über Titisee nach Schluchsee, ca. 35 bis 45 min (Annahme), stündlich. Die Runde startet und endet in Schluchsee. Ob die Gästekarte die Fahrt abdeckt, beim Hotel erfragen.' },
        tag: 'Samstag',
        name: 'Schluchsee–Rothaus-Runde',
        typ: 'Rundweg',
        km: 14.5,
        hm: 233,
        dauer: 'ca. 5 h',
        schwierigkeit: 'nicht angegeben',
        startZiel: 'Tourist-Information Schluchsee. Hinfahrt mit der S1 über Titisee, ca. 35 bis 45 min (Annahme), stündlich',
        beschreibung: 'Von Schluchsee zur Brauerei Rothaus und zurück. Zeitplan-Vorschlag: gegen 9:30 Uhr mit dem Zug los, gegen 10:30 Uhr Start, mittags bei Rothaus, nachmittags zurück am See mit Zeit für ein Bad oder ein Bier am Ufer.',
        einkehr: ['Brauereirestaurant Rothaus (GenussWelt)', 'Café & Restaurant Jägerklause in Grafenhausen', 'In Schluchsee: Hotel Sternen, Hotel Schiff, Café A-Heu'],
        punkte: [
          { name: 'Schluchsee', lat: 47.8180, lng: 8.1780 },
          { name: 'Brauerei Rothaus', lat: 47.8034, lng: 8.2394 },
          { name: 'Schluchsee', lat: 47.8180, lng: 8.1780 }
        ],
        links: [
          { text: 'Tour', url: 'https://www.hochschwarzwald.de/en/tours/from-schluchsee-to-grafenhausen-rothaus-665f10742f' },
          { text: 'Bahnhof Schluchsee', url: 'https://www.hochschwarzwald.de/en/attractions/bahnhof-schluchsee-6c195269bd' }
        ]
      }
    ],
    unterkuenfte: [
      { name: 'Hotel Sonne Garni', ort: 'Hinterzarten, 200 m zum Bahnhof', art: 'Hotel mit Frühstücksbuffet', preis: 'DZ ab 100 €, EZ ab 90 €', hinweis: 'Favorit. Für 4 Personen 2 DZ, ab ca. 200 € pro Nacht. Noch nicht gebucht.', url: 'https://www.hochschwarzwald.de/en/poi/detail/hotel-sonne-garni-61202b3cc6' },
      { name: 'Raimartihof', ort: 'Feldberg, am Feldsee', art: 'Hütte „Sägerhäusle“ bis 8 Personen', preis: 'ab 143 € für die Hütte', hinweis: 'Frühstücksbuffet genannt, Details fehlen. Bettwäsche und Handtücher mitbringen. Zufahrt nur mit dem Auto, 11 bis 15 Uhr gesperrt.', url: 'https://www.hochschwarzwald.de/redirect/article/f3f35e04-4351-4864-bdca-4c5b2477d2a9/en' }
    ],
    weitereUnterkuenfte: [
      { text: 'Hotel Imbery', url: 'https://www.hochschwarzwald.de/redirect/article/38cd7081-c439-42fa-af3d-ade199d389c8/de' },
      { text: 'Hotel Schwarzwaldhof', url: 'https://www.hochschwarzwald.de/redirect/article/c98bd82f-282c-4c3b-88b0-152eb904da93/de' },
      { text: 'Hotel Zartenbach', url: 'https://www.hochschwarzwald.de/en/poi/detail/hotel-zartenbach-d08e7bfd6a' }
    ],
    fruehstueckHinweis: 'Preise sind Ab-Preise von Ende 2026. Die weiteren Hotels sind noch nicht im Detail geprüft.',
    einkehr: [
      'Jägerheim am Rinken, Baldenweger Hütte, Bistenhof (Freitag)',
      'Brauereirestaurant Rothaus, Jägerklause Grafenhausen (Samstag)',
      'Hotel Sternen, Hotel Schiff, Café A-Heu in Schluchsee',
      'St. Wilhelmer Hütte: warme Küche 11:00 bis 16:30 Uhr (Alternative am Feldberg)'
    ],
    hinweise: [
      'Am Feldberg ist im Sommer viel los. Ferienzeiten in Baden-Württemberg meiden.',
      'Ruhetage und Öffnungszeiten der Hütten nennt keine Quelle, vorher prüfen.',
      'Ein Auto braucht ihr nur für die Hütte am Raimartihof.'
    ],
    buchung: [
      'Wochenende festlegen, Ferienzeiten in Baden-Württemberg meiden',
      'Hotel Sonne Garni anfragen: 2 DZ oder 4 EZ für 3 Nächte, Gästekarte erfragen (info@sonnehinterzarten.de)',
      'Zugtickets buchen, sobald der Fahrplan 2027 buchbar ist (Sparpreis)',
      'Ruhetage prüfen: Baldenweger Hütte, Jägerheim am Rinken, Bistenhof, Brauereirestaurant Rothaus',
      'Brauereiführung bei Rothaus prüfen und ggf. reservieren',
      'Weg von Bühne zum Bahnhof Warburg klären'
    ],
    links: [
      { text: 'Hochschwarzwald', url: 'https://www.hochschwarzwald.de/' },
      { text: 'Große Hüttenrunde Feldberg', url: 'https://www.hochschwarzwald.de/touren/grosse-huettenrunde-3521f68331' },
      { text: 'DB Kassel–Freiburg', url: 'https://www.bahn.de/reisen/view/verbindung/kassel/freiburg.shtml' }
    ]
  }
]

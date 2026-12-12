// src/data/plan.js
// Wanderwochenende Hinterzarten (Hochschwarzwald), Sommer 2027.
// Quellen stehen jeweils dabei. "Stand" = wann die Quelle zuletzt geprüft/abgerufen wurde.
// Alles ohne Quelle ist als offen markiert (offen: true).

export const eckdaten = {
  titel: 'Wanderwochenende Hinterzarten',
  untertitel: 'Feldberg, Ravennaschlucht und Brauerei Rothaus',
  zeitraum: 'Donnerstag bis Sonntag, 3 Nächte, Sommer 2027 (Termin offen)',
  basis: 'Hotel Sonne Garni, 200 m vom Bahnhof Hinterzarten',
  anreise: 'Zug ab Warburg (Westf), ca. 6 h Tür zu Tür (geschätzt)',
  summeKm: '6,7 + 25,9 + 14,5 = 47,1 km'
}

export const tage = [
  {
    id: 'donnerstag',
    tag: 'Donnerstag',
    motto: 'Anreise und Heimatpfad',
    ablauf: [
      { zeit: 'morgens', text: 'Von Bühne zum Bahnhof Warburg (Westf).', offen: true, hinweis: 'Weg Bühne–Warburg nicht geprüft (Auto, Bus oder Mitfahrt).' },
      { zeit: 'ca. 6 h', text: 'Zug Warburg – Kassel-Wilhelmshöhe – Freiburg – Hinterzarten.' },
      { zeit: 'nachmittags', text: 'Einchecken im Hotel Sonne Garni, Gepäck abstellen.' },
      { zeit: 'ca. 2 h', text: 'Heimatpfad Hochschwarzwald durch die Ravennaschlucht (6,7 km), Einkehr im Hofgut Sternen.' },
      { zeit: 'abends', text: 'Abendessen in Hinterzarten.', offen: true, hinweis: 'Lokal noch nicht festgelegt. Hotel Imbery und Hotel Schwarzwaldhof haben laut hochschwarzwald.de ein Restaurant, Öffnungszeiten nicht geprüft.' }
    ]
  },
  {
    id: 'freitag',
    tag: 'Freitag',
    motto: 'Große Feldberg-Runde',
    ablauf: [
      { zeit: 'ca. 7:30', text: 'Frühstück im Hotel.', offen: true, hinweis: 'Frühstückszeiten beim Hotel erfragen.' },
      { zeit: 'ca. 8:00', text: 'Start direkt am Hotel: Feldberg-Rundwanderung (25,9 km).', hinweis: 'Vorschlag, damit ihr die Baldenweger Hütte (km 15) sicher vor 17 Uhr erreicht.' },
      { zeit: 'mittags', text: 'Seebuck mit Feldbergturm, Feldberg-Gipfel (1.493 m).' },
      { zeit: 'nachmittags', text: 'Einkehr Baldenweger Hütte (ca. km 15), danach Jägerheim am Rinken.' },
      { zeit: 'ca. 17–18 Uhr', text: 'Zurück in Hinterzarten. Mit Pausen 9 bis 10 h unterwegs.' }
    ]
  },
  {
    id: 'samstag',
    tag: 'Samstag',
    motto: 'Schluchsee und Brauerei Rothaus',
    ablauf: [
      { zeit: 'ca. 9:30', text: 'Mit der S1 von Hinterzarten über Titisee nach Schluchsee (ca. 35 bis 45 min, Annahme).' },
      { zeit: 'ca. 10:30', text: 'Start an der Tourist-Information Schluchsee: Runde zur Brauerei Rothaus (14,5 km).' },
      { zeit: 'mittags', text: 'Einkehr im Brauereigasthof Rothaus (täglich ab 12 Uhr).' },
      { zeit: 'nachmittags', text: 'Zurück am Schluchsee, Bad oder Bier am Ufer, dann mit der S1 zurück.' }
    ]
  },
  {
    id: 'sonntag',
    tag: 'Sonntag',
    motto: 'Rückreise',
    ablauf: [
      { zeit: 'morgens', text: 'Frühstück, auschecken.' },
      { zeit: 'ca. 6 h', text: 'Zug zurück nach Warburg.' }
    ]
  }
]

export const anreise = {
  zug: [
    { abschnitt: 'Bühne – Warburg (Westf)', dauer: 'offen', offen: true, hinweis: 'Nicht geprüft.' },
    { abschnitt: 'Warburg – Kassel-Wilhelmshöhe', dauer: '25 bis 35 min' },
    { abschnitt: 'Kassel-Wilhelmshöhe – Freiburg Hbf', dauer: 'ab 3:55 h, 1 Umstieg' },
    { abschnitt: 'Freiburg Hbf – Hinterzarten (Höllentalbahn)', dauer: 'ca. 30 bis 40 min', offen: true, hinweis: 'Annahme, nicht im Fahrplan geprüft.' }
  ],
  gesamt: 'ca. 6 h Tür zu Tür (geschätzt)',
  preis: 'Kassel–Freiburg ab 58,39 € pro Person und Strecke (DB-Ab-Preis, Stand Dezember 2026). Preise für 2027 offen.',
  hinweise: [
    'Fahrzeiten für Sommer 2027 gibt es erst mit dem neuen Fahrplan. Die Zeiten oben stammen aus der DB-Auskunft für Dezember 2026.',
    'Zum Vergleich mit dem Auto: ca. 500 km, ca. 5 h ohne Stau (Referenz Warburg–Neuenburg am Rhein: 497 km, 4:41 h). Mit dem Zug braucht ihr vor Ort kein Auto und alle können ein Bier trinken.'
  ],
  vorOrt: 'Mit der KONUS-Gästekarte fahrt ihr während des Aufenthalts kostenlos mit Bus und Bahn im Nahverkehr (2. Klasse, nicht ICE/IC/EC, keine Bergbahnen). Die Karte gibt der Gastgeber bei der Anmeldung aus. Auf der Seite des Hotels Sonne Garni ist die KONUS-Gästekarte aufgeführt, bei der Buchung bestätigen lassen.',
  quellen: [
    { text: 'DB Kassel–Freiburg', url: 'https://www.bahn.de/reisen/view/verbindung/kassel/freiburg.shtml' },
    { text: 'Kassel-Wilhelmshöhe–Warburg', url: 'https://www.zug-ticket-kaufen.de/verbindungen/kassel-wilhelmshoehe-warburg' },
    { text: 'KONUS-Gästekarte', url: 'https://www.schwarzwald-tourismus.info/planen-buchen/konus-gaestekarte' }
  ]
}

export const touren = [
  {
    id: 'heimatpfad',
    tag: 'Donnerstag',
    name: 'Heimatpfad Hochschwarzwald durch die Ravennaschlucht',
    typ: 'Rundweg',
    km: 6.7,
    hm: null,
    dauer: 'ca. 2 h',
    schwierigkeit: 'mittel',
    startZiel: 'Hinterzarten, Alpersbacher Straße',
    anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Start und Ziel liegen in Hinterzarten, nahe dem Hotel.' },
    beschreibung: 'Durch das Löffeltal mit Kingenhofsäge (Klopfsäge) zum Hofgut Sternen mit Glasbläserei, unter dem Ravenna-Viadukt hindurch und die Ravennaschlucht hinauf an Wasserfällen und der Großjockenmühle vorbei zurück nach Hinterzarten.',
    einkehr: ['Hofgut Sternen (ca. km 2)'],
    links: [
      { text: 'Tourbeschreibung und GPX', url: 'https://www.ich-geh-wandern.de/heimatpfad-hochschwarzwald-von-hinterzarten-durch-die-ravennaschlucht' }
    ]
  },
  {
    id: 'feldberg-runde',
    tag: 'Freitag',
    name: 'Feldberg-Rundwanderung ab Hinterzarten',
    typ: 'Rundweg',
    km: 25.9,
    hm: null,
    dauer: 'ca. 7:20 h reine Gehzeit, mit Pausen 9 bis 10 h',
    schwierigkeit: 'nicht angegeben',
    startZiel: 'Hinterzarten (ca. 887 m), höchster Punkt Feldberg 1.493 m',
    anfahrt: { kurz: 'zu Fuß', text: 'Kein Bus nötig: Die Tour startet ca. 200 m vom Bahnhof Hinterzarten, also am Hotel.' },
    beschreibung: 'Über den Windeckkopf (1.209 m) und das Fürsatzmoos auf den Seebuck mit Feldbergturm und Bismarckdenkmal, weiter zum Feldberg-Gipfel. Zurück über die Baldenweger Hütte, den Wanderparkplatz Rinken und am Bistenhof vorbei nach Hinterzarten.',
    einkehr: ['Baldenweger Hütte (ca. km 15)', 'Jägerheim am Wanderparkplatz Rinken'],
    links: [
      { text: 'Tourbeschreibung und GPX', url: 'https://www.ich-geh-wandern.de/feldberg-rundwanderung-von-hinterzarten-hinauf-auf-den-h%C3%B6chsten-im-schwarzwald' }
    ]
  },
  {
    id: 'rothaus',
    tag: 'Samstag',
    name: 'Von Schluchsee zur Brauerei Rothaus',
    typ: 'Rundweg',
    km: 14.5,
    hm: 233,
    dauer: 'ca. 5 h',
    schwierigkeit: 'nicht angegeben',
    startZiel: 'Tourist-Information Schluchsee',
    anfahrt: { kurz: 'Bahn hin und zurück', text: 'Mit der S1 von Hinterzarten über Titisee nach Schluchsee, ca. 35 bis 45 min (Annahme), stündlich. Mit der KONUS-Gästekarte kostenlos.' },
    beschreibung: 'Von Schluchsee nach Rothaus zur Staatsbrauerei und zurück an den See.',
    einkehr: ['Brauereigasthof Rothaus (GenussWelt)', 'In Schluchsee: Hotel Sternen, Hotel Schiff, Café A-Heu'],
    links: [
      { text: 'Tour (hochschwarzwald.de)', url: 'https://www.hochschwarzwald.de/en/tours/from-schluchsee-to-grafenhausen-rothaus-665f10742f' },
      { text: 'Bahnhof Schluchsee', url: 'https://www.hochschwarzwald.de/en/attractions/bahnhof-schluchsee-6c195269bd' }
    ]
  }
]

export const unterkunft = {
  name: 'Hotel Sonne Garni',
  adresse: 'Rathausstraße 5, 79856 Hinterzarten',
  telefon: '+49 7652 919880',
  email: 'info@sonnehinterzarten.de',
  url: 'https://www.schwarzwald-tourismus.info/unterkuenfte/hotel-sonne-garni-2b45457a10',
  fakten: [
    '0,2 km zum Bahnhof, Abhol- und Bringservice vom Bahnhof angeboten',
    'Frühstücksbuffet, Frühstück auch im Garten möglich',
    '15 Zimmer mit Dusche/WC, Balkon oder Terrasse, WLAN',
    'Rauchfrei, keine Haustiere',
    'Als Zahlungsart ist nur Barzahlung angegeben'
  ],
  zimmer: [
    { art: 'Doppelzimmer Standard', personen: '1 bis 3', preis: 'ab 100 €' },
    { art: 'Doppelzimmer mit Südbalkon', personen: '1 bis 2', preis: 'ab 114 €' },
    { art: 'Dreibettzimmer', personen: '2 bis 3', preis: 'ab 160 €' },
    { art: 'Einzelzimmer', personen: '1', preis: 'ab 90 €' }
  ],
  rechnung: '2 Doppelzimmer Standard × 3 Nächte = ab 600 € (ab 150 € pro Person). 4 Einzelzimmer × 3 Nächte = ab 1.080 €.',
  stand: 'Ab-Preise pro Zimmer und Nacht laut schwarzwald-tourismus.info, Stand Dezember 2026. Preise für Sommer 2027 offen. Ob das Frühstück im Preis enthalten ist, steht dort nicht ausdrücklich.',
  alternativen: [
    { text: 'Hotel Imbery', url: 'https://www.hochschwarzwald.de/redirect/article/38cd7081-c439-42fa-af3d-ade199d389c8/de' },
    { text: 'Hotel Schwarzwaldhof', url: 'https://www.hochschwarzwald.de/redirect/article/c98bd82f-282c-4c3b-88b0-152eb904da93/de' },
    { text: 'Hotel Zartenbach', url: 'https://www.hochschwarzwald.de/en/poi/detail/hotel-zartenbach-d08e7bfd6a' }
  ]
}

// Öffnungszeiten aus den Einträgen auf schwarzwald-tourismus.info (Stand = dort angegebene letzte Prüfung)
export const einkehr = [
  {
    name: 'Hofgut Sternen',
    tag: 'Donnerstag',
    ort: 'Höllsteig 76, Breitnau',
    zeiten: 'täglich 12:00 bis 22:00 Uhr, warme Küche bis 21:00 Uhr',
    stand: 'Eintrag zuletzt 2020 geprüft, unbedingt bestätigen',
    unsicher: true,
    url: 'https://www.schwarzwald-tourismus.info/gastronomie/hotel-hofgut-sternen-a2d55766fa'
  },
  {
    name: 'Baldenweger Hütte',
    tag: 'Freitag',
    ort: 'Feldberg, ca. km 15 der Runde',
    zeiten: 'Mo, Do, Fr, Sa, So 10:00 bis 17:00 Uhr, Di und Mi Ruhetag. Zeiten können sich saison- und wetterbedingt ändern.',
    stand: 'Stand Oktober 2026',
    unsicher: false,
    url: 'https://www.schwarzwald-tourismus.info/gastronomie/baldenweger-huette-e929def01b'
  },
  {
    name: 'Jägerheim am Rinken',
    tag: 'Freitag',
    ort: 'Wanderparkplatz Rinken',
    zeiten: 'offen',
    stand: 'Keine Öffnungszeiten gefunden',
    unsicher: true,
    url: 'https://www.ich-geh-wandern.de/feldberg-rundwanderung-von-hinterzarten-hinauf-auf-den-h%C3%B6chsten-im-schwarzwald'
  },
  {
    name: 'Brauereigasthof Rothaus (GenussWelt)',
    tag: 'Samstag',
    ort: 'Rothaus 2, 79865 Grafenhausen',
    zeiten: 'täglich 12:00 bis 19:30 Uhr. Betriebsferien 1.2. bis 14.3.2027. Reservierung wird empfohlen. Brauereiführungen auf Anmeldung.',
    stand: 'Eintrag zuletzt März 2026 geprüft',
    unsicher: false,
    url: 'https://www.schwarzwald-tourismus.info/gastronomie/rothaus-genusswelt-brauereigasthof-3daee2094a'
  },
  {
    name: 'Hotel Sternen, Hotel Schiff, Café A-Heu',
    tag: 'Samstag',
    ort: 'Schluchsee',
    zeiten: 'offen',
    stand: 'Nicht geprüft',
    unsicher: true,
    url: 'https://www.hochschwarzwald.de/en/tours/from-schluchsee-to-grafenhausen-rothaus-665f10742f'
  }
]

export const buchung = [
  'Wochenende festlegen, Ferienzeiten in Baden-Württemberg meiden (am Feldberg ist im Sommer viel los)',
  'Hotel Sonne Garni anfragen: 2 Doppelzimmer oder 4 Einzelzimmer, Donnerstag bis Sonntag. Dabei klären: Frühstück im Preis, KONUS-Gästekarte, Zahlungsart (nur Bar angegeben)',
  'Weg von Bühne zum Bahnhof Warburg klären',
  'Zugtickets buchen, sobald der Fahrplan 2027 buchbar ist (Sparpreis, früh buchen lohnt sich)',
  'Brauereigasthof Rothaus: Tisch für Samstagmittag reservieren und nach einer Brauereiführung fragen',
  'Abendessen in Hinterzarten für Donnerstag und Freitag aussuchen und ggf. reservieren',
  'Kurz vor der Fahrt Öffnungszeiten prüfen: Hofgut Sternen, Baldenweger Hütte, Jägerheim am Rinken, Rothaus',
  'GPX-Dateien aufs Handy laden, Wetter prüfen, warme Schicht und Regenschutz einpacken'
]

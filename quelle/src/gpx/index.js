// src/gpx/index.js
// Lädt alle GPX-Dateien aus diesem Ordner. Dateiname = Tour-ID aus src/data/vorschlaege.js,
// z. B. hornisgrinde.gpx, feldbergsteig.gpx, rothaus.gpx.
const dateien = import.meta.glob('./*.gpx', { eager: true, query: '?raw', import: 'default' })

export function gpxPunkte (tourId) {
  const text = dateien[`./${tourId}.gpx`]
  if (!text) return null
  const xml = new DOMParser().parseFromString(text, 'application/xml')
  let knoten = xml.getElementsByTagName('trkpt')
  if (!knoten.length) knoten = xml.getElementsByTagName('rtept')
  const punkte = Array.from(knoten).map(p => [parseFloat(p.getAttribute('lat')), parseFloat(p.getAttribute('lon'))])
    .filter(([lat, lng]) => Number.isFinite(lat) && Number.isFinite(lng))
  return punkte.length > 1 ? punkte : null
}

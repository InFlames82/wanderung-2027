<!-- src/components/TourKarte.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import { gpxPunkte } from '../gpx/index.js'

const props = defineProps({
  touren: { type: Array, required: true },
  hoehe: { type: String, default: '' }
})

const FARBEN = ['#006ab3', '#004990', '#d9480f', '#2b8a3e', '#7048e8', '#c2255c', '#5c940d', '#1098ad']

const kartenEl = ref(null)
const kachelFehler = ref(false)
let karte = null
const alleMitGpx = props.touren.every(t => gpxPunkte(t.id))

onMounted(() => {
  karte = L.map(kartenEl.value, { scrollWheelZoom: false })
  const kacheln = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(karte)
  kacheln.on('tileerror', () => { kachelFehler.value = true })

  const grenzen = L.latLngBounds([])
  const gesehen = new Set()

  props.touren.forEach((tour, i) => {
    const farbe = FARBEN[i % FARBEN.length]
    const track = gpxPunkte(tour.id)
    if (track) {
      L.polyline(track, { color: farbe, weight: 4, opacity: 0.9 })
        .bindTooltip(`${tour.name} (GPX)`)
        .addTo(karte)
      track.forEach(p => grenzen.extend(p))
      L.circleMarker(track[0], { radius: 7, color: '#fff', weight: 2, fillColor: '#2b8a3e', fillOpacity: 1 })
        .bindPopup(`<strong>Start</strong><br>${escapeHtml(tour.name)}`)
        .addTo(karte)
      return
    }
    const punkte = (tour.punkte || []).map(p => [p.lat, p.lng])
    if (!track && punkte.length > 1) {
      L.polyline(punkte, { color: farbe, weight: 4, opacity: 0.85, dashArray: '8 8' })
        .bindTooltip(`${tour.name} (schematisch)`)
        .addTo(karte)
    }
    const allePunkte = [...(tour.punkte || []), ...(tour.extra || [])]
    allePunkte.forEach(p => {
      const key = `${p.lat},${p.lng},${farbe}`
      if (gesehen.has(key)) return
      gesehen.add(key)
      L.circleMarker([p.lat, p.lng], { radius: 6, color: '#fff', weight: 2, fillColor: farbe, fillOpacity: 1 })
        .bindPopup(`<strong>${escapeHtml(p.name)}</strong><br>${escapeHtml(tour.name)}<br><small>Lage ca.</small>`)
        .addTo(karte)
      grenzen.extend([p.lat, p.lng])
    })
  })

  if (grenzen.isValid()) {
    karte.fitBounds(grenzen, { padding: [30, 30], maxZoom: 13 })
  } else {
    karte.setView([48.2, 8.1], 8)
  }
})

onBeforeUnmount(() => {
  if (karte) karte.remove()
})

function escapeHtml (s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}
</script>

<template>
  <div>
    <div ref="kartenEl" class="karte" :style="hoehe ? { height: hoehe } : null" role="region" aria-label="Karte"></div>
    <p class="small text-body-secondary mt-1 mb-0">
      <template v-if="alleMitGpx">Durchgezogene Linie: Wegverlauf aus der GPX-Datei.</template>
      <template v-else>Punkte zeigen die ungefähre Lage, gestrichelte Linien verbinden die Wegpunkte nur schematisch. Durchgezogene Linien stammen aus GPX-Dateien.</template>
      <span v-if="kachelFehler" class="text-warning-emphasis"> Der Kartenhintergrund konnte nicht geladen werden (in der Vorschau normal).</span>
    </p>
  </div>
</template>

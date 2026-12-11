<!-- src/components/VergleichUebersicht.vue -->
<script setup>
import { useVorschlagStore } from '../stores/vorschlaege.js'
import TourKarte from './TourKarte.vue'

const store = useVorschlagStore()

const km = t => t.km.toLocaleString('de-DE')
const summeKm = v => v.touren.reduce((s, t) => s + t.km, 0).toLocaleString('de-DE', { maximumFractionDigits: 1 })
const alleTouren = v => v.touren
</script>

<template>
  <section class="mb-5">
    <h2 class="h4 text-cd mb-3">Die drei Vorschläge</h2>
    <div class="row g-4">
      <div v-for="v in store.vorschlaege" :key="v.id" class="col-12 col-lg-4">
        <div class="card h-100 shadow-sm border-cd">
          <div class="card-header bg-cd-blau text-white d-flex justify-content-between align-items-center">
            <span class="fw-semibold">{{ v.nr }}. {{ v.ort }}</span>
            <span v-if="v.neu" class="badge text-bg-light">neu</span>
          </div>
          <div class="card-body d-flex flex-column">
            <h3 class="h5 card-title">{{ v.titel }}</h3>
            <p class="small text-body-secondary mb-2">{{ v.region }}</p>
            <p class="card-text">{{ v.kurz }}</p>
            <ul class="list-unstyled small mb-3">
              <li v-for="t in alleTouren(v)" :key="t.id">
                <strong>{{ t.tag }}:</strong> {{ t.name }}, <span class="kennzahl">{{ km(t) }} km</span>
                <span class="badge rounded-pill ms-1" :class="t.anfahrt.kurz.startsWith('zu Fuß') ? 'text-bg-success' : 'text-bg-warning'">{{ t.anfahrt.kurz }}</span>
              </li>
            </ul>
            <button type="button" class="btn btn-primary mt-auto" @click="store.setAktiv(v.id)">Details, Karten und Buchung</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mb-5">
    <h2 class="h4 text-cd mb-3">Vergleich auf einen Blick</h2>
    <div class="table-responsive">
      <table class="table table-bordered align-middle bg-white">
        <thead class="table-light">
          <tr>
            <th scope="col"></th>
            <th v-for="v in store.vorschlaege" :key="v.id" scope="col">{{ v.nr }}. {{ v.ort }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Zeitraum</th>
            <td v-for="v in store.vorschlaege" :key="v.id">{{ v.zeitraum }}</td>
          </tr>
          <tr>
            <th scope="row">Bahn</th>
            <td v-for="v in store.vorschlaege" :key="v.id">{{ v.kennzahlen.bahn }}</td>
          </tr>
          <tr>
            <th scope="row">Auto</th>
            <td v-for="v in store.vorschlaege" :key="v.id">{{ v.kennzahlen.auto }}</td>
          </tr>
          <tr>
            <th scope="row">Große Tour</th>
            <td v-for="v in store.vorschlaege" :key="v.id" class="kennzahl">{{ v.kennzahlen.grosseTour }}</td>
          </tr>
          <tr>
            <th scope="row">Alle Touren zusammen</th>
            <td v-for="v in store.vorschlaege" :key="v.id" class="kennzahl">{{ summeKm(v) }} km</td>
          </tr>
          <tr>
            <th scope="row">Unterkunft</th>
            <td v-for="v in store.vorschlaege" :key="v.id">{{ v.unterkuenfte.map(u => u.name).join(', ') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="alert alert-light border-cd small">
      <strong>Wichtig:</strong> Vorschlag 1 und 2 sind bisher für Freitag bis Sonntag mit zwei Wandertagen geplant, eure Vorgabe ist Donnerstag bis Sonntag.
      Bei Vorschlag 1 ist der Wunsch nach ca. 25 km am freien Tag mit 19,4 km nicht ganz erfüllt, bei Vorschlag 2 mit 22,1 km fast.
      „Alle Touren zusammen“ zählt bei Vorschlag 1 beide Samstag-Optionen mit.
    </div>
  </section>

  <section>
    <h2 class="h4 text-cd mb-3">Alle Ziele auf der Karte</h2>
    <TourKarte :touren="store.vorschlaege.flatMap(v => v.touren)" hoehe="420px" />
  </section>
</template>

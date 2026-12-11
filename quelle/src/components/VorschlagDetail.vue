<!-- src/components/VorschlagDetail.vue -->
<script setup>
import TourKarte from './TourKarte.vue'
import BuchungsListe from './BuchungsListe.vue'
import { gpxPunkte } from '../gpx/index.js'

defineProps({
  vorschlag: { type: Object, required: true }
})

const istZuFuss = t => t.anfahrt.kurz.startsWith('zu Fuß')
const zahl = n => n == null ? 'nicht angegeben' : n.toLocaleString('de-DE')
</script>

<template>
  <article>
    <header class="mb-4">
      <p class="text-body-secondary mb-1">Vorschlag {{ vorschlag.nr }} · {{ vorschlag.region }}</p>
      <h1 class="h2 text-cd fw-bold mb-2">
        {{ vorschlag.titel }}
        <span v-if="vorschlag.neu" class="badge bg-cd-blau align-middle fs-6">neu</span>
      </h1>
      <p class="lead mb-2">{{ vorschlag.kurz }}</p>
      <p class="small mb-0">Basis: <strong>{{ vorschlag.ort }}</strong> · {{ vorschlag.zeitraum }}</p>
    </header>

    <div class="row g-4 mb-4">
      <div class="col-12 col-lg-5">
        <div class="card h-100 border-cd shadow-sm">
          <div class="card-header bg-cd-grau fw-semibold">Ablauf</div>
          <ul class="list-group list-group-flush">
            <li v-for="a in vorschlag.ablauf" :key="a.tag" class="list-group-item">
              <strong class="d-inline-block" style="min-width: 7rem">{{ a.tag }}</strong> {{ a.text }}
            </li>
          </ul>
        </div>
      </div>
      <div class="col-12 col-lg-7">
        <div class="card h-100 border-cd shadow-sm">
          <div class="card-header bg-cd-grau fw-semibold">Anreise</div>
          <ul class="list-group list-group-flush">
            <li v-for="a in vorschlag.anreise" :key="a.art" class="list-group-item">
              <strong>{{ a.art }}:</strong> {{ a.text }}
              <div v-if="a.unsicher" class="small text-warning-emphasis mt-1">
                <span class="unsicher" :title="a.unsicher">Unsicher:</span> {{ a.unsicher }}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <h2 class="h4 text-cd mb-3">Touren</h2>
    <div v-for="t in vorschlag.touren" :key="t.id" class="card border-cd shadow-sm mb-4">
      <div class="card-header bg-cd-blau text-white d-flex flex-wrap justify-content-between gap-2">
        <span class="fw-semibold">{{ t.tag }}: {{ t.name }}</span>
        <span class="small">{{ t.typ }}</span>
      </div>
      <div class="card-body">
        <div class="row g-4">
          <div class="col-12 col-lg-5">
            <dl class="row small mb-3">
              <dt class="col-5">Strecke</dt><dd class="col-7 kennzahl">{{ zahl(t.km) }} km</dd>
              <dt class="col-5">Anstieg</dt><dd class="col-7 kennzahl">{{ t.hm == null ? 'nicht angegeben' : 'ca. ' + zahl(t.hm) + ' m' }}</dd>
              <dt class="col-5">Gehzeit</dt><dd class="col-7">{{ t.dauer }}</dd>
              <dt class="col-5">Schwierigkeit</dt><dd class="col-7">{{ t.schwierigkeit }}</dd>
              <dt class="col-5">Start/Ziel</dt><dd class="col-7">{{ t.startZiel }}</dd>
            </dl>
            <div v-if="t.anfahrt" class="alert py-2 px-3 small mb-3" :class="istZuFuss(t) ? 'alert-success' : 'alert-warning'">
              <strong>Zum Start: {{ t.anfahrt.kurz }}.</strong> {{ t.anfahrt.text }}
            </div>
            <p>{{ t.beschreibung }}</p>
            <p class="fw-semibold mb-1">Einkehr</p>
            <ul class="small">
              <li v-for="e in t.einkehr" :key="e">{{ e }}</li>
            </ul>
            <div class="d-flex flex-wrap gap-2">
              <a v-for="l in t.links" :key="l.url" :href="l.url" class="btn btn-sm btn-outline-primary" target="_blank" rel="noopener">{{ l.text }}</a>
            </div>
          </div>
          <div class="col-12 col-lg-7">
            <TourKarte :touren="[t]" />
            <p v-if="t.hinweisKarte && !gpxPunkte(t.id)" class="small text-warning-emphasis mt-1 mb-0">{{ t.hinweisKarte }}</p>
          </div>
        </div>
      </div>
    </div>

    <h2 class="h4 text-cd mb-3">Unterkünfte</h2>
    <div class="table-responsive mb-2">
      <table class="table table-bordered align-middle bg-white">
        <thead class="table-light">
          <tr><th>Unterkunft</th><th>Ort</th><th>Art</th><th>Preis ab</th><th>Hinweis</th></tr>
        </thead>
        <tbody>
          <tr v-for="u in vorschlag.unterkuenfte" :key="u.name">
            <td><a :href="u.url" target="_blank" rel="noopener">{{ u.name }}</a></td>
            <td>{{ u.ort }}</td>
            <td>{{ u.art }}</td>
            <td class="kennzahl">{{ u.preis }}</td>
            <td class="small">{{ u.hinweis }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="small text-warning-emphasis">{{ vorschlag.fruehstueckHinweis }}</p>
    <p v-if="vorschlag.weitereUnterkuenfte" class="small">
      Weitere Hotels mit Frühstück:
      <template v-for="(w, i) in vorschlag.weitereUnterkuenfte" :key="w.url">
        <a :href="w.url" target="_blank" rel="noopener">{{ w.text }}</a><span v-if="i < vorschlag.weitereUnterkuenfte.length - 1">, </span>
      </template>
    </p>

    <div class="row g-4 my-2">
      <div class="col-12 col-md-6">
        <div class="card h-100 border-cd shadow-sm">
          <div class="card-header bg-cd-grau fw-semibold">Einkehr</div>
          <ul class="list-group list-group-flush">
            <li v-for="e in vorschlag.einkehr" :key="e" class="list-group-item">{{ e }}</li>
          </ul>
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="card h-100 border-cd shadow-sm">
          <div class="card-header bg-cd-grau fw-semibold">Hinweise</div>
          <ul class="list-group list-group-flush">
            <li v-for="h in vorschlag.hinweise" :key="h" class="list-group-item">{{ h }}</li>
          </ul>
        </div>
      </div>
    </div>

    <BuchungsListe :vorschlag="vorschlag" />

    <p class="small mt-4 mb-0">
      Mehr Infos:
      <template v-for="(l, i) in vorschlag.links" :key="l.url">
        <a :href="l.url" target="_blank" rel="noopener">{{ l.text }}</a><span v-if="i < vorschlag.links.length - 1"> · </span>
      </template>
    </p>
  </article>
</template>

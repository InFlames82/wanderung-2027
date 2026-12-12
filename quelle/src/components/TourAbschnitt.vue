<!-- src/components/TourAbschnitt.vue -->
<script setup>
import TourKarte from './TourKarte.vue'

const props = defineProps({
  tour: { type: Object, required: true }
})

const zahl = n => n == null ? 'nicht angegeben' : n.toLocaleString('de-DE')
const zuFuss = props.tour.anfahrt.kurz.startsWith('zu Fuß')
</script>

<template>
  <div class="card border-cd shadow-sm mb-4">
    <div class="card-header bg-cd-blau text-white d-flex flex-wrap justify-content-between gap-2">
      <span class="fw-semibold">{{ tour.tag }}: {{ tour.name }}</span>
      <span class="small">{{ tour.typ }}</span>
    </div>
    <div class="card-body">
      <div class="row g-4">
        <div class="col-12 col-lg-5">
          <dl class="row small mb-3">
            <dt class="col-5">Strecke</dt><dd class="col-7 kennzahl">{{ zahl(tour.km) }} km</dd>
            <dt class="col-5">Anstieg</dt><dd class="col-7 kennzahl">{{ tour.hm == null ? 'nicht angegeben' : 'ca. ' + zahl(tour.hm) + ' m' }}</dd>
            <dt class="col-5">Gehzeit</dt><dd class="col-7">{{ tour.dauer }}</dd>
            <dt class="col-5">Schwierigkeit</dt><dd class="col-7">{{ tour.schwierigkeit }}</dd>
            <dt class="col-5">Start/Ziel</dt><dd class="col-7">{{ tour.startZiel }}</dd>
          </dl>
          <div class="alert py-2 px-3 small mb-3" :class="zuFuss ? 'alert-success' : 'alert-warning'">
            <strong>Zum Start: {{ tour.anfahrt.kurz }}.</strong> {{ tour.anfahrt.text }}
          </div>
          <p>{{ tour.beschreibung }}</p>
          <p class="fw-semibold mb-1">Einkehr</p>
          <ul class="small">
            <li v-for="e in tour.einkehr" :key="e">{{ e }}</li>
          </ul>
          <div class="d-flex flex-wrap gap-2">
            <a v-for="l in tour.links" :key="l.url" :href="l.url" class="btn btn-sm btn-outline-primary" target="_blank" rel="noopener">{{ l.text }}</a>
          </div>
        </div>
        <div class="col-12 col-lg-7">
          <TourKarte :touren="[tour]" />
        </div>
      </div>
    </div>
  </div>
</template>

<!-- src/components/AppHero.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
const e = store.eckdaten
</script>

<template>
  <header class="hero">
    <div class="container pt-4 pt-md-5">
      <h1 class="display-6 fw-bold mb-1">{{ e.titel }}</h1>
      <p class="lead mb-3">{{ e.untertitel }}</p>
      <div class="row g-2 small">
        <div class="col-12 col-md-6 col-lg-3"><div class="eck"><span>Wann</span>{{ e.zeitraum }}</div></div>
        <div class="col-12 col-md-6 col-lg-3"><div class="eck"><span>Wo</span>{{ e.basis }}</div></div>
        <div class="col-12 col-md-6 col-lg-3"><div class="eck"><span>Anreise</span>{{ e.anreise }}</div></div>
        <div class="col-12 col-md-6 col-lg-3"><div class="eck"><span>Wandern</span>{{ e.summeKm }}</div></div>
      </div>
    </div>
    <svg viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 160 L0 110 L120 70 L210 100 L330 40 L430 95 L520 60 L640 105 L760 30 L860 90 L960 55 L1080 100 L1200 65 L1200 160 Z" fill="#c8cdcf" opacity=".35" />
      <path d="M0 160 L0 130 L150 95 L260 125 L380 80 L500 120 L620 90 L740 130 L880 85 L1000 125 L1100 100 L1200 120 L1200 160 Z" fill="#f4f6f7" />
    </svg>
  </header>
</template>

<style scoped>
.eck {
  background: rgba(255, 255, 255, .12);
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: .5rem;
  padding: .6rem .8rem;
  height: 100%;
}
.eck span {
  display: block;
  font-size: .75rem;
  opacity: .75;
}
</style>

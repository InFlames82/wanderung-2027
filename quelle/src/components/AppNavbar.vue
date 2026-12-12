<!-- src/components/AppNavbar.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()

const links = [
  { id: 'ablauf', text: 'Ablauf' },
  { id: 'anreise', text: 'Anreise' },
  { id: 'touren', text: 'Touren' },
  { id: 'unterkunft', text: 'Unterkunft' },
  { id: 'einkehr', text: 'Einkehr' },
  { id: 'buchung', text: 'Buchung' }
]
</script>

<template>
  <nav class="navbar navbar-dark bg-cd-dunkel sticky-top shadow-sm">
    <div class="container flex-wrap gap-2">
      <a class="navbar-brand fw-semibold" href="#start" @click.prevent="store.gehe('start')">Wanderwochenende 2027</a>
      <div class="d-flex flex-wrap gap-1">
        <a
          v-for="l in links"
          :key="l.id"
          :href="'#' + l.id"
          class="btn btn-sm btn-outline-light"
          @click.prevent="store.gehe(l.id)"
        >{{ l.text }}</a>
      </div>
    </div>
  </nav>
</template>

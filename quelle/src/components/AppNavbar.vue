<!-- src/components/AppNavbar.vue -->
<script setup>
import { useVorschlagStore } from '../stores/vorschlaege.js'

const store = useVorschlagStore()
</script>

<template>
  <nav class="navbar navbar-dark bg-cd-dunkel sticky-top shadow-sm">
    <div class="container flex-wrap gap-2">
      <a class="navbar-brand fw-semibold" href="#uebersicht" @click.prevent="store.setAktiv('uebersicht')">
        Wanderwochenende 2027
      </a>
      <div class="d-flex flex-wrap gap-2">
        <button
          type="button"
          class="btn btn-sm btn-outline-light vorschlag-tab"
          :class="{ active: store.aktivId === 'uebersicht' }"
          @click="store.setAktiv('uebersicht')"
        >Vergleich</button>
        <button
          v-for="v in store.vorschlaege"
          :key="v.id"
          type="button"
          class="btn btn-sm btn-outline-light vorschlag-tab"
          :class="{ active: store.aktivId === v.id }"
          @click="store.setAktiv(v.id)"
        >{{ v.nr }}. {{ v.ort.split(' ')[0] }}</button>
      </div>
    </div>
  </nav>
</template>

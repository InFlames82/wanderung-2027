<!-- src/App.vue -->
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useVorschlagStore } from './stores/vorschlaege.js'
import AppNavbar from './components/AppNavbar.vue'
import AppHero from './components/AppHero.vue'
import VergleichUebersicht from './components/VergleichUebersicht.vue'
import VorschlagDetail from './components/VorschlagDetail.vue'
import DatenschutzSeite from './components/DatenschutzSeite.vue'

const store = useVorschlagStore()

onMounted(() => window.addEventListener('hashchange', store.hashGeaendert))
onBeforeUnmount(() => window.removeEventListener('hashchange', store.hashGeaendert))
</script>

<template>
  <AppNavbar />
  <AppHero v-if="store.aktivId === 'uebersicht'" />
  <main class="container py-4">
    <VergleichUebersicht v-if="store.aktivId === 'uebersicht'" />
    <DatenschutzSeite v-else-if="store.aktivId === 'datenschutz'" />
    <VorschlagDetail v-else-if="store.aktiv" :key="store.aktiv.id" :vorschlag="store.aktiv" />
  </main>
  <footer class="bg-cd-dunkel text-white-50 small py-4 mt-4">
    <div class="container">
      <p class="mb-1">Wanderwochenende Schwarzwald, Sommer 2027. Stand der Angaben: Dezember 2026.</p>
      <p class="mb-1">Preise und Fahrzeiten sind Ab- bzw. Richtwerte und für 2027 noch nicht bestätigt. Gestrichelt unterstrichene Angaben sind unsicher.</p>
      <p class="mb-2">Kartendaten © <a class="link-light" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende.</p>
      <p class="mb-0"><a class="link-light" href="#datenschutz" @click.prevent="store.setAktiv('datenschutz')">Datenschutz</a></p>
    </div>
  </footer>
</template>

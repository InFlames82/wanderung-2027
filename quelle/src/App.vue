<!-- src/App.vue -->
<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { usePlanStore } from './stores/plan.js'
import AppNavbar from './components/AppNavbar.vue'
import AppHero from './components/AppHero.vue'
import TagesAblauf from './components/TagesAblauf.vue'
import AnreiseInfo from './components/AnreiseInfo.vue'
import TourAbschnitt from './components/TourAbschnitt.vue'
import TourKarte from './components/TourKarte.vue'
import UnterkunftInfo from './components/UnterkunftInfo.vue'
import EinkehrListe from './components/EinkehrListe.vue'
import BuchungsListe from './components/BuchungsListe.vue'
import DatenschutzSeite from './components/DatenschutzSeite.vue'

const store = usePlanStore()

onMounted(() => {
  window.addEventListener('hashchange', store.hashGeaendert)
  if (location.hash.length > 1) store.hashGeaendert()
})
onBeforeUnmount(() => window.removeEventListener('hashchange', store.hashGeaendert))
</script>

<template>
  <AppNavbar />
  <template v-if="store.seite === 'start'">
    <AppHero />
    <main class="container py-4">
      <section id="ablauf" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Tagesablauf</h2>
        <TagesAblauf />
      </section>

      <section id="anreise" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Anreise</h2>
        <AnreiseInfo />
      </section>

      <section id="touren" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Touren</h2>
        <div class="mb-4">
          <TourKarte :touren="store.touren" hoehe="380px" />
        </div>
        <TourAbschnitt v-for="t in store.touren" :key="t.id" :tour="t" />
      </section>

      <section id="unterkunft" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Unterkunft</h2>
        <UnterkunftInfo />
      </section>

      <section id="einkehr" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Einkehr</h2>
        <EinkehrListe />
      </section>

      <section id="buchung" class="abschnitt">
        <h2 class="h3 text-cd mb-3">Buchungsliste</h2>
        <BuchungsListe />
      </section>
    </main>
  </template>
  <main v-else class="container py-4">
    <DatenschutzSeite />
  </main>

  <footer class="bg-cd-dunkel text-white-50 small py-4 mt-4">
    <div class="container">
      <p class="mb-1">Wanderwochenende Hinterzarten, Sommer 2027. Stand der Angaben: Dezember 2026.</p>
      <p class="mb-1">Preise und Fahrzeiten sind Ab- bzw. Richtwerte und für 2027 noch nicht bestätigt. Gelb markierte Angaben sind offen oder unsicher.</p>
      <p class="mb-2">Kartendaten © <a class="link-light" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende.</p>
      <p class="mb-0"><a class="link-light" href="#datenschutz" @click.prevent="store.gehe('datenschutz')">Datenschutz</a></p>
    </div>
  </footer>
</template>

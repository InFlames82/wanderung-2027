<!-- src/components/DatenschutzSeite.vue -->
<script setup>
import { useVorschlagStore } from '../stores/vorschlaege.js'

const store = useVorschlagStore()
</script>

<template>
  <article class="col-lg-9">
    <h1 class="h2 text-cd fw-bold mb-3">Datenschutz</h1>
    <p>Diese Webseite ist eine private, nicht-kommerzielle Seite (Wanderwochenende für Freunde).</p>

    <h2 class="h5 text-cd mt-4">Erhebung und Verarbeitung von Daten</h2>
    <p>Auf dieser Seite werden <strong>keine personenbezogenen Daten</strong> erhoben oder an uns übermittelt:</p>
    <ul>
      <li>keine Cookies</li>
      <li>keine Analyse- oder Tracking-Dienste</li>
      <li>keine Kontaktformulare</li>
      <li>keine externen Schriftarten (es werden die Systemschriften des Geräts verwendet)</li>
    </ul>

    <h2 class="h5 text-cd mt-4">Lokaler Speicher im Browser</h2>
    <p>
      Die Häkchen der Buchungslisten werden im lokalen Speicher (localStorage) deines Browsers abgelegt, damit sie beim nächsten Besuch noch da sind.
      Diese Daten verlassen dein Gerät nicht und werden nicht an uns oder Dritte übertragen. Du kannst sie jederzeit über die Browsereinstellungen löschen.
    </p>

    <h2 class="h5 text-cd mt-4">Hosting</h2>
    <p>
      Die Seite wird über <strong>GitHub Pages</strong> (GitHub, Inc., USA) bereitgestellt. Beim Aufruf verarbeitet der Hosting-Anbieter technisch bedingt Server-Logdaten (z. B. IP-Adresse).
      Weitere Informationen: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener">GitHub-Datenschutzerklärung</a>.
    </p>

    <h2 class="h5 text-cd mt-4">Kartenmaterial</h2>
    <p>
      Die interaktiven Karten laden Kartenkacheln vom OpenStreetMap-Server (tile.openstreetmap.org). Dabei wird technisch bedingt die IP-Adresse an den Tile-Server übermittelt.
      Weitere Informationen: <a href="https://operations.osmfoundation.org/policies/tiles/" target="_blank" rel="noopener">OpenStreetMap Tile-Nutzungsrichtlinie</a>.
      Die Wegverläufe (GPX) sind in der Seite enthalten und werden nicht von Dritten nachgeladen.
    </p>

    <h2 class="h5 text-cd mt-4">Externe Links</h2>
    <p>
      Die Seite verlinkt auf Tourenportale, Unterkünfte und Tourismusseiten (z. B. Komoot, Outdooractive, hochschwarzwald.de).
      Erst wenn du einen Link anklickst, wird die fremde Seite aufgerufen. Dort gelten deren Datenschutzbestimmungen.
    </p>

    <button type="button" class="btn btn-outline-primary mt-3" @click="store.setAktiv('uebersicht')">← zurück zur Übersicht</button>
  </article>
</template>

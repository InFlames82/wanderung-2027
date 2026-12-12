<!-- src/components/EinkehrListe.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
</script>

<template>
  <div class="table-responsive">
    <table class="table table-bordered align-middle bg-white">
      <thead class="table-light">
        <tr><th>Tag</th><th>Einkehr</th><th>Öffnungszeiten</th><th>Stand</th></tr>
      </thead>
      <tbody>
        <tr v-for="e in store.einkehr" :key="e.name">
          <td class="kennzahl">{{ e.tag }}</td>
          <td>
            <a :href="e.url" target="_blank" rel="noopener">{{ e.name }}</a>
            <div class="small text-body-secondary">{{ e.ort }}</div>
          </td>
          <td>{{ e.zeiten }}</td>
          <td class="small">
            <span v-if="e.unsicher" class="badge text-bg-warning me-1">prüfen</span>{{ e.stand }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="small text-body-secondary">Öffnungszeiten aus den Einträgen bei schwarzwald-tourismus.info. Für Sommer 2027 können sie sich ändern.</p>
</template>

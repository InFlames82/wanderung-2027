<!-- src/components/BuchungsListe.vue -->
<script setup>
import { computed } from 'vue'
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
const anzahlErledigt = computed(() => store.buchung.filter((_, i) => store.istErledigt(i)).length)
</script>

<template>
  <div class="card border-cd shadow-sm">
    <div class="card-header bg-cd-dunkel text-white d-flex justify-content-between">
      <span class="fw-semibold">Zu erledigen</span>
      <span class="small kennzahl">{{ anzahlErledigt }} von {{ store.buchung.length }} erledigt</span>
    </div>
    <ul class="list-group list-group-flush">
      <li v-for="(b, i) in store.buchung" :key="b" class="list-group-item">
        <div class="form-check">
          <input
            :id="`buchung-${i}`"
            class="form-check-input"
            type="checkbox"
            :checked="store.istErledigt(i)"
            @change="store.umschalten(i)"
          />
          <label class="form-check-label" :for="`buchung-${i}`" :class="{ 'text-decoration-line-through text-body-secondary': store.istErledigt(i) }">{{ b }}</label>
        </div>
      </li>
    </ul>
    <div class="card-footer small text-body-secondary">Die Häkchen werden nur in diesem Browser gespeichert.</div>
  </div>
</template>

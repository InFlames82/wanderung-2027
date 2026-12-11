<!-- src/components/BuchungsListe.vue -->
<script setup>
import { computed } from 'vue'
import { useVorschlagStore } from '../stores/vorschlaege.js'

const props = defineProps({
  vorschlag: { type: Object, required: true }
})

const store = useVorschlagStore()
const anzahlErledigt = computed(() => props.vorschlag.buchung.filter((_, i) => store.istErledigt(props.vorschlag.id, i)).length)
</script>

<template>
  <div class="card border-cd shadow-sm mt-4">
    <div class="card-header bg-cd-dunkel text-white d-flex justify-content-between">
      <span class="fw-semibold">Buchungsliste</span>
      <span class="small kennzahl">{{ anzahlErledigt }} von {{ vorschlag.buchung.length }} erledigt</span>
    </div>
    <ul class="list-group list-group-flush">
      <li v-for="(b, i) in vorschlag.buchung" :key="b" class="list-group-item">
        <div class="form-check">
          <input
            :id="`buchung-${vorschlag.id}-${i}`"
            class="form-check-input"
            type="checkbox"
            :checked="store.istErledigt(vorschlag.id, i)"
            @change="store.umschalten(vorschlag.id, i)"
          />
          <label class="form-check-label" :for="`buchung-${vorschlag.id}-${i}`" :class="{ 'text-decoration-line-through text-body-secondary': store.istErledigt(vorschlag.id, i) }">{{ b }}</label>
        </div>
      </li>
    </ul>
    <div class="card-footer small text-body-secondary">Die Häkchen werden nur in diesem Browser gespeichert.</div>
  </div>
</template>

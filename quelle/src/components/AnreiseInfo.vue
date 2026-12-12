<!-- src/components/AnreiseInfo.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
const a = store.anreise
</script>

<template>
  <div class="row g-4">
    <div class="col-12 col-lg-7">
      <div class="card h-100 border-cd shadow-sm">
        <div class="card-header bg-cd-grau fw-semibold">Mit dem Zug</div>
        <div class="table-responsive">
          <table class="table mb-0 align-middle">
            <tbody>
              <tr v-for="z in a.zug" :key="z.abschnitt">
                <td>{{ z.abschnitt }}</td>
                <td class="text-end kennzahl">
                  <span v-if="z.offen" class="badge text-bg-warning me-1">offen</span>{{ z.dauer }}
                  <div v-if="z.hinweis" class="small text-warning-emphasis">{{ z.hinweis }}</div>
                </td>
              </tr>
              <tr class="table-light fw-semibold">
                <td>Gesamt</td>
                <td class="text-end">{{ a.gesamt }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="card-body small">
          <p class="mb-2"><strong>Preis:</strong> {{ a.preis }}</p>
          <p v-for="h in a.hinweise" :key="h" class="mb-2">{{ h }}</p>
        </div>
      </div>
    </div>
    <div class="col-12 col-lg-5">
      <div class="card h-100 border-cd shadow-sm">
        <div class="card-header bg-cd-grau fw-semibold">Vor Ort</div>
        <div class="card-body small">
          <p>{{ a.vorOrt }}</p>
          <p class="mb-1 fw-semibold">Quellen</p>
          <ul class="mb-0">
            <li v-for="q in a.quellen" :key="q.url"><a :href="q.url" target="_blank" rel="noopener">{{ q.text }}</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

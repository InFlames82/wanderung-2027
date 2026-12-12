<!-- src/components/UnterkunftInfo.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
const u = store.unterkunft
</script>

<template>
  <div class="row g-4">
    <div class="col-12 col-lg-6">
      <div class="card h-100 border-cd shadow-sm">
        <div class="card-header bg-cd-blau text-white fw-semibold">{{ u.name }}</div>
        <div class="card-body">
          <p class="mb-1">{{ u.adresse }}</p>
          <p class="small mb-3">Telefon {{ u.telefon }} · E-Mail {{ u.email }}</p>
          <ul class="small">
            <li v-for="f in u.fakten" :key="f">{{ f }}</li>
          </ul>
          <a :href="u.url" class="btn btn-sm btn-outline-primary" target="_blank" rel="noopener">Eintrag mit Zimmern und Preisen</a>
        </div>
      </div>
    </div>
    <div class="col-12 col-lg-6">
      <div class="card h-100 border-cd shadow-sm">
        <div class="card-header bg-cd-grau fw-semibold">Zimmer und Preise</div>
        <div class="table-responsive">
          <table class="table mb-0 align-middle">
            <thead class="table-light"><tr><th>Zimmer</th><th>Personen</th><th class="text-end">pro Nacht</th></tr></thead>
            <tbody>
              <tr v-for="z in u.zimmer" :key="z.art">
                <td>{{ z.art }}</td>
                <td class="kennzahl">{{ z.personen }}</td>
                <td class="text-end kennzahl">{{ z.preis }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="card-body small">
          <p class="mb-2"><strong>Für euch vier:</strong> {{ u.rechnung }}</p>
          <p class="text-warning-emphasis mb-2">{{ u.stand }}</p>
          <p class="mb-0">
            Alternativen in Hinterzarten (nicht im Detail geprüft):
            <template v-for="(a, i) in u.alternativen" :key="a.url">
              <a :href="a.url" target="_blank" rel="noopener">{{ a.text }}</a><span v-if="i < u.alternativen.length - 1">, </span>
            </template>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

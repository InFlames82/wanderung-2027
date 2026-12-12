<!-- src/components/TagesAblauf.vue -->
<script setup>
import { usePlanStore } from '../stores/plan.js'

const store = usePlanStore()
</script>

<template>
  <div class="row g-4">
    <div v-for="t in store.tage" :key="t.id" class="col-12 col-md-6 col-xl-3">
      <div class="card h-100 border-cd shadow-sm">
        <div class="card-header bg-cd-blau text-white">
          <div class="fw-semibold">{{ t.tag }}</div>
          <div class="small opacity-75">{{ t.motto }}</div>
        </div>
        <ul class="list-group list-group-flush">
          <li v-for="(a, i) in t.ablauf" :key="i" class="list-group-item small">
            <div class="fw-semibold text-cd kennzahl">{{ a.zeit }}</div>
            <div>{{ a.text }}</div>
            <div v-if="a.hinweis" class="mt-1" :class="a.offen ? 'text-warning-emphasis' : 'text-body-secondary'">
              <span v-if="a.offen" class="badge text-bg-warning me-1">offen</span>{{ a.hinweis }}
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

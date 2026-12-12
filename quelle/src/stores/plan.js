// src/stores/plan.js
import { defineStore } from 'pinia'
import { ref, watch, nextTick } from 'vue'
import { eckdaten, tage, anreise, touren, unterkunft, einkehr, buchung } from '../data/plan.js'

const SPEICHER_KEY = 'wanderung2027-hinterzarten-buchung'

function ladeErledigt () {
  try {
    return JSON.parse(localStorage.getItem(SPEICHER_KEY)) || {}
  } catch {
    return {}
  }
}

export const usePlanStore = defineStore('plan', () => {
  const daten = { eckdaten, tage, anreise, touren, unterkunft, einkehr, buchung }
  const seite = ref('start')
  const erledigt = ref(ladeErledigt())

  async function gehe (ziel) {
    if (ziel === 'datenschutz') {
      seite.value = 'datenschutz'
      window.scrollTo({ top: 0 })
    } else {
      seite.value = 'start'
      await nextTick()
      const el = ziel && ziel !== 'start' ? document.getElementById(ziel) : null
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    try { history.replaceState(null, '', '#' + ziel) } catch { /* Vorschau ohne History */ }
  }

  function hashGeaendert () {
    gehe(location.hash.slice(1) || 'start')
  }

  function istErledigt (index) {
    return !!erledigt.value[index]
  }

  function umschalten (index) {
    erledigt.value = { ...erledigt.value, [index]: !erledigt.value[index] }
  }

  watch(erledigt, wert => {
    try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(wert)) } catch { /* kein Speicher verfügbar */ }
  })

  return { ...daten, seite, gehe, hashGeaendert, istErledigt, umschalten }
})

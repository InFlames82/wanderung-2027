// src/stores/vorschlaege.js
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { vorschlaege as daten } from '../data/vorschlaege.js'

const SPEICHER_KEY = 'wanderung2027-buchung'

function ladeErledigt () {
  try {
    return JSON.parse(localStorage.getItem(SPEICHER_KEY)) || {}
  } catch {
    return {}
  }
}

export const useVorschlagStore = defineStore('vorschlaege', () => {
  const vorschlaege = ref(daten)
  const gueltigeIds = ['uebersicht', 'datenschutz', ...daten.map(v => v.id)]

  const startHash = (typeof location !== 'undefined' ? location.hash.slice(1) : '')
  const aktivId = ref(gueltigeIds.includes(startHash) ? startHash : 'uebersicht')
  const erledigt = ref(ladeErledigt())

  const aktiv = computed(() => vorschlaege.value.find(v => v.id === aktivId.value) || null)

  function setAktiv (id) {
    if (!gueltigeIds.includes(id)) return
    aktivId.value = id
    try { history.replaceState(null, '', '#' + id) } catch { /* Vorschau ohne History */ }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function hashGeaendert () {
    const id = location.hash.slice(1)
    if (gueltigeIds.includes(id)) aktivId.value = id
  }

  function istErledigt (vorschlagId, index) {
    return !!erledigt.value[`${vorschlagId}-${index}`]
  }

  function umschalten (vorschlagId, index) {
    const key = `${vorschlagId}-${index}`
    erledigt.value = { ...erledigt.value, [key]: !erledigt.value[key] }
  }

  watch(erledigt, wert => {
    try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(wert)) } catch { /* kein Speicher verfügbar */ }
  })

  return { vorschlaege, aktivId, aktiv, setAktiv, hashGeaendert, istErledigt, umschalten }
})

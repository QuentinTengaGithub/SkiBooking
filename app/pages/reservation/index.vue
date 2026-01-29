<script setup>
import { ref, computed, watchEffect, onMounted } from 'vue'
import { useReservationStore } from '../../../stores/reservation'

const reservationStore = useReservationStore()

const startDate = ref('')
const endDate = ref('')
const adults = ref(1)
const children = ref(0)

const nightlyPrice = computed(() => reservationStore.sejour?.prix ?? 0)

const nights = computed(() => {
  if (!startDate.value || !endDate.value) return 0
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)
  const diff = end.getTime() - start.getTime()
  const n = Math.ceil(diff / (1000 * 60 * 60 * 24))
  return Number.isFinite(n) && n > 0 ? n : 0
})

const total = computed(() => nights.value * nightlyPrice.value)

const canConfirm = computed(() => {
  return !!reservationStore.sejour && nights.value > 0 && adults.value >= 1
})

function onConfirm() {
  // ici: tu peux stocker aussi les dates/voyageurs dans le store si tu veux
  navigateTo('/reservation/confirmation')
}

// Optionnel mais recommandé : rediriger si aucun séjour n’est stocké
watchEffect(() => {
  if (!reservationStore.sejour) {
    // soit tu rediriges vers la liste, soit tu affiches un message
    // navigateTo('/sejours')
  }
})

onMounted(() => {
  // IMPORTANT: hydrate doit exister dans le store.
  if (!reservationStore.sejour && typeof reservationStore.hydrate === 'function') {
    reservationStore.hydrate()
  }
})

</script>

<template>
<div class="min-h-screen bg-gradient-to-b from-slate-50 to-white">
  <div class="mx-auto max-w-6xl px-4 py-10">
    <!-- Header -->
    <div class="mb-8 flex items-end justify-between gap-6">
      <div>
        <p class="text-xs font-semibold tracking-wider text-slate-500">CHECKOUT</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900">Réservation</h1>
        <p class="mt-2 text-slate-600">
          Finalise ton séjour en quelques secondes.
        </p>
      </div>

      <div class="hidden sm:flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200">
        <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
        <span class="text-sm font-medium text-slate-700">Séjour sélectionné</span>
      </div>
    </div>

    <div v-if="reservationStore.sejour" class="grid gap-6 lg:grid-cols-3">
      <!-- Left: form -->
      <section class="lg:col-span-2">
        <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-slate-900">Détails</h2>
              <p class="mt-1 text-sm text-slate-600">
                {{ reservationStore.sejour.titre }}
              </p>
            </div>

            <span class="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-100">
              Annulation flexible
            </span>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label class="text-sm font-medium text-slate-700">Arrivée</label>
              <input
                type="date"
                v-model="startDate"
                class="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div>
              <label class="text-sm font-medium text-slate-700">Départ</label>
              <input
                type="date"
                v-model="endDate"
                class="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div>
              <label class="text-sm font-medium text-slate-700">Adultes</label>
              <input
                type="number"
                min="1"
                v-model.number="adults"
                class="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div>
              <label class="text-sm font-medium text-slate-700">Enfants</label>
              <input
                type="number"
                min="0"
                v-model.number="children"
                class="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              />
            </div>
          </div>

          <!-- CTA -->
          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-xs text-slate-500">
              En confirmant, tu acceptes les conditions et la politique d’annulation.
            </p>

            <button
              type="button"
              :disabled="!canConfirm"
              @click="onConfirm"
              class="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition
                     bg-slate-900 hover:bg-slate-800
                     focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2
                     disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirmer la réservation
            </button>
          </div>
        </div>
      </section>

      <!-- Right: summary sticky -->
      <aside class="lg:col-span-1">
        <div class="sticky top-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 class="text-sm font-semibold text-slate-900">Résumé</h3>

          <div class="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
            <p class="text-sm font-semibold text-slate-900">{{ reservationStore.sejour.titre }}</p>
            <p class="mt-1 text-xs text-slate-600">Détails de prix mis à jour automatiquement</p>
          </div>

          <dl class="mt-5 space-y-3 text-sm">
            <div class="flex items-center justify-between">
              <dt class="text-slate-600">Prix / nuit</dt>
              <dd class="font-semibold text-slate-900">{{ nightlyPrice }} €</dd>
            </div>
            <div class="flex items-center justify-between">
              <dt class="text-slate-600">Nuits</dt>
              <dd class="font-semibold text-slate-900">{{ nights }}</dd>
            </div>
            <div class="h-px bg-slate-200"></div>
            <div class="flex items-center justify-between">
              <dt class="text-slate-600">Total</dt>
              <dd class="text-base font-bold text-slate-900">{{ total }} €</dd>
            </div>
          </dl>

          <div class="mt-5 rounded-xl border border-slate-200 p-4">
            <div class="flex items-start gap-3">
              <div class="mt-0.5 h-9 w-9 rounded-xl bg-emerald-50 ring-1 ring-emerald-100"></div>
              <div>
                <p class="text-sm font-semibold text-slate-900">Paiement sécurisé</p>
                <p class="mt-1 text-xs text-slate-600">Aucune donnée bancaire stockée.</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <div v-else class="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <h2 class="text-lg font-semibold text-slate-900">Aucun séjour sélectionné</h2>
      <p class="mt-2 text-slate-600">Retourne sur la liste des séjours et clique sur “Réserver”.</p>
      <NuxtLink
        to="/sejours"
        class="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Voir les séjours
      </NuxtLink>
    </div>
  </div>
</div>
</template>
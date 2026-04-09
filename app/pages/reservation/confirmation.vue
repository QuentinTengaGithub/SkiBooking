<script setup lang="ts">
import { computed } from 'vue'
import { useReservationStore } from '../../../stores/reservation'

const reservationStore = useReservationStore()

const sejour = computed(() => reservationStore.sejour)

const confirmationCode = computed(() => {
  if (!sejour.value) return 'SKI-2025-001'
  return `SKI-${sejour.value.slug.toUpperCase().slice(0, 6)}-${String(sejour.value.prixParNuit).padStart(3, '0')}`
})

useSeoMeta({
  title: 'Confirmation de réservation | SkiBooking',
  description: 'Votre réservation a bien été confirmée.'
})
</script>

<template>
  <section class="relative isolate w-full overflow-hidden">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_42%)]" />
      <div class="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div class="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>

    <div class="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_30px_80px_-25px_rgba(59,130,246,0.25)] backdrop-blur-xl">
        <div class="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
          <div class="space-y-6">
            <div class="inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                ✓
              </span>
              Réservation confirmée
            </div>

            <div class="space-y-4">
              <p class="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                Confirmation
              </p>

              <h1 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Ton séjour est réservé.
              </h1>

              <p class="max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
                Tout est validé. Un récapitulatif de réservation est prêt et ton séjour peut maintenant être préparé en toute sérénité.
              </p>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                <div class="text-sm font-medium text-slate-500">Référence</div>
                <div class="mt-2 text-xl font-bold text-slate-950">
                  {{ confirmationCode }}
                </div>
              </div>

              <div class="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                <div class="text-sm font-medium text-slate-500">Statut</div>
                <div class="mt-2 text-xl font-bold text-emerald-600">
                  Paiement validé
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-3 sm:flex-row">
              <NuxtLink
                to="/sejours"
                class="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-6 py-4 text-base font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-18px_rgba(15,23,42,0.45)] sm:w-auto"
              >
                Voir d'autres séjours
              </NuxtLink>

              <NuxtLink
                to="/"
                class="inline-flex w-full items-center justify-center rounded-2xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 sm:w-auto"
              >
                Retour à l'accueil
              </NuxtLink>
            </div>
          </div>

          <div class="relative">
            <div class="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/15 via-cyan-400/10 to-indigo-500/15 blur-3xl" />

            <div class="h-full rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_30px_80px_-25px_rgba(15,23,42,0.55)]">
              <div class="space-y-6">
                <div class="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p class="text-sm font-medium text-slate-300">Récapitulatif</p>
                    <p class="text-2xl font-black text-white">
                      {{ sejour?.titre || 'Séjour premium' }}
                    </p>
                  </div>

                  <div class="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    Confirmé
                  </div>
                </div>

                <div class="space-y-4 text-sm sm:text-base">
                  <div class="flex items-center justify-between gap-4">
                    <span class="text-slate-400">Destination</span>
                    <span class="text-right font-semibold text-white">
                      {{ sejour ? `${sejour.region} — ${sejour.station}` : 'Destination montagne' }}
                    </span>
                  </div>

                  <div class="flex items-center justify-between gap-4">
                    <span class="text-slate-400">Hébergement</span>
                    <span class="text-right font-semibold text-white">
                      {{ sejour?.titre || 'Séjour sélectionné' }}
                    </span>
                  </div>

                  <div class="flex items-center justify-between gap-4">
                    <span class="text-slate-400">Prix</span>
                    <span class="text-right font-semibold text-white">
                      {{ sejour ? `${sejour.prixParNuit} € / nuit` : 'Tarif confirmé' }}
                    </span>
                  </div>

                  <div class="flex items-center justify-between gap-4">
                    <span class="text-slate-400">Avis</span>
                    <span class="text-right font-semibold text-white">
                      {{ sejour ? `★ ${sejour.rating} (${sejour.reviewsCount})` : 'Très bien noté' }}
                    </span>
                  </div>
                </div>

                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div class="text-sm font-semibold text-white">Prochaine étape</div>
                  <p class="mt-2 text-sm leading-6 text-slate-300">
                    Prépare ton arrivée, vérifie les informations de ton séjour et conserve ta référence de réservation.
                  </p>
                </div>

                <div class="grid gap-3 sm:grid-cols-2">
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.18em] text-slate-400">Capacité</div>
                    <div class="mt-2 text-lg font-bold text-white">
                      {{ sejour?.capacite ? `${sejour.capacite} pers.` : '—' }}
                    </div>
                  </div>

                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.18em] text-slate-400">Surface</div>
                    <div class="mt-2 text-lg font-bold text-white">
                      {{ sejour?.surfaceM2 ? `${sejour.surfaceM2} m²` : '—' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="border-t border-slate-200/80 bg-white/50 px-6 py-4 text-sm text-slate-500 sm:px-8 lg:px-10">
          Merci pour ta confiance. Ta confirmation est maintenant enregistrée dans SkiBooking.
        </div>
      </div>
    </div>
  </section>
</template>
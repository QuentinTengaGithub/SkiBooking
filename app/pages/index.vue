<template>
  <section class="relative isolate w-full overflow-hidden">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div class="hero-orb hero-orb-1" />
      <div class="hero-orb hero-orb-2" />
      <div class="hero-orb hero-orb-3" />
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.55),_transparent_42%)]" />
    </div>

    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-8 py-6 sm:gap-10 sm:py-10 lg:py-14 xl:grid-cols-2 xl:items-center">
        <!-- COLONNE GAUCHE -->
        <div class="min-w-0 space-y-6 sm:space-y-8 xl:max-w-3xl">
          <div class="flex max-w-full items-start gap-2 rounded-2xl border border-blue-200/80 bg-white/85 px-4 py-3 text-sm font-medium text-blue-800 shadow-sm backdrop-blur sm:inline-flex sm:items-center sm:rounded-full sm:py-2">
            <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-blue-500 pulse-dot" />
            <span class="whitespace-normal break-words">
              Expériences premium • Réservation rapide • Ambiance montagne
            </span>
          </div>

          <div class="space-y-4 sm:space-y-5">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 sm:text-sm sm:tracking-[0.35em]">
              La montagne comme destination signature
            </p>

            <h1 class="text-4xl font-black leading-[1] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl break-words">
              Réserve un séjour ski
              <span class="block bg-gradient-to-r from-blue-700 via-cyan-600 to-indigo-700 bg-clip-text text-transparent">
                vivant, immersif et irrésistible.
              </span>
            </h1>

            <p class="max-w-2xl break-words text-base leading-7 text-slate-700 sm:text-lg sm:leading-8 xl:text-xl">
              Découvre des séjours d'exception, explore des fiches riches en détails et lance ta réservation dans une interface fluide, animée et mémorable dès la première seconde.
            </p>
          </div>

          <div class="flex w-full flex-col gap-3 sm:flex-row sm:gap-4">
            <NuxtLink
              to="/sejours"
              class="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-950 px-6 py-4 text-base font-semibold text-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.5)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_-16px_rgba(37,99,235,0.45)] sm:w-auto"
            >
              Voir les séjours
              <span class="transition duration-300 group-hover:translate-x-1">→</span>
            </NuxtLink>

            <NuxtLink
              to="/reservation"
              class="inline-flex w-full items-center justify-center rounded-2xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-900 shadow-lg shadow-slate-300/40 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-700 sm:w-auto"
            >
              Commencer une réservation
            </NuxtLink>
          </div>

          <div class="grid w-full gap-4 sm:grid-cols-3 xl:max-w-3xl">
            <div
              v-for="(stat, index) in stats"
              :key="stat.label"
              class="glass-card w-full min-w-0 rounded-3xl p-5"
              :style="{ animationDelay: `${index * 120}ms` }"
            >
              <div class="text-2xl font-black text-slate-950 sm:text-3xl">{{ stat.value }}</div>
              <div class="mt-2 text-sm font-medium text-slate-700">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- COLONNE DROITE -->
        <div class="relative w-full min-w-0 max-w-full xl:justify-self-end xl:max-w-xl">
          <div class="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-indigo-500/20 blur-3xl sm:-inset-6" />

          <div class="glass-card w-full min-w-0 max-w-full overflow-hidden rounded-[2rem] border border-white/70 p-4 shadow-[0_30px_80px_-25px_rgba(59,130,246,0.35)] sm:p-5">
            <div class="flex items-center justify-between border-b border-slate-300/70 pb-4">
              <div class="min-w-0">
                <p class="text-sm font-medium text-slate-600">SkiBooking Experience</p>
                <p class="text-lg font-bold text-slate-950 sm:text-xl">Sélection coup de cœur</p>
              </div>
              <div class="ml-3 flex shrink-0 items-center gap-2 text-sm text-amber-500">
                <span>★</span>
                <span class="font-semibold text-slate-800">4.9</span>
              </div>
            </div>

            <div class="relative mt-5 overflow-hidden rounded-[1.5rem] bg-slate-900 p-4 text-white sm:p-6">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.45),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.25),_transparent_28%)]" />

              <div class="relative space-y-5 sm:space-y-6">
                <div class="space-y-3">
                  <div class="inline-flex max-w-full whitespace-normal break-words rounded-2xl border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-blue-100 sm:rounded-full sm:text-xs sm:tracking-[0.2em]">
                    Val Thorens • all inclusive
                  </div>

                  <h2 class="break-words text-2xl font-black leading-tight text-white sm:text-3xl">
                    Alpine Pulse Resort
                  </h2>

                  <p class="max-w-md break-words text-sm leading-7 text-slate-200">
                    Spa panoramique, accès direct aux pistes, chambres premium et tunnel de réservation optimisé pour convertir sans friction.
                  </p>
                </div>

                <div class="grid gap-3 sm:grid-cols-2">
                  <div class="rounded-2xl border border-white/10 bg-white/12 p-4 backdrop-blur-sm">
                    <div class="text-sm font-medium text-slate-200">À partir de</div>
                    <div class="mt-2 text-2xl font-bold text-white">289 € / nuit</div>
                  </div>

                  <div class="rounded-2xl border border-white/10 bg-white/12 p-4 backdrop-blur-sm">
                    <div class="text-sm font-medium text-slate-200">Taux de satisfaction</div>
                    <div class="mt-2 text-2xl font-bold text-white">98%</div>
                  </div>
                </div>

                <div class="grid gap-3 sm:grid-cols-3">
                  <div
                    v-for="highlight in highlights"
                    :key="highlight.label"
                    class="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
                  >
                    <div class="text-xs uppercase tracking-[0.16em] text-slate-300 sm:tracking-[0.22em]">
                      {{ highlight.label }}
                    </div>
                    <div class="mt-2 break-words text-sm font-semibold text-white sm:text-base">
                      {{ highlight.value }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- FIN COLONNE DROITE -->
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: '120+', label: 'séjours premium prêts à réserver' },
  { value: '4.9/5', label: 'avis moyen sur les expériences' },
  { value: '3 min', label: 'pour lancer une réservation' },
]

const highlights = [
  { label: 'Accès pistes', value: 'Départ ski aux pieds' },
  { label: 'Bien-être', value: 'Spa panoramique inclus' },
  { label: 'Réservation', value: 'Paiement en quelques étapes' },
]
</script>
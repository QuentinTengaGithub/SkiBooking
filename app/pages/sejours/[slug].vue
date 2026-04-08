<script setup lang="ts">
import { useReservationStore } from '../../../stores/reservation'

type Sejour = {
  slug: string
  titre: string
  station: string
  region: string
  prixParNuit: number
  rating: number
  reviewsCount: number
  capacite: number
  surfaceM2: number
  amenities: string[]
  descriptionLongue: string
  imageQuery: string
}

const route = useRoute()
const router = useRouter()
const reservationStore = useReservationStore()
const slug = route.params.slug as string

const { data: sejour } = await useFetch<Sejour>(`/api/sejours/${slug}`)

const { data: imgs } = await useFetch<{ urls: string[] }>('/api/images/unsplash', {
  query: computed(() => ({ q: sejour.value?.imageQuery || '', count: 6 }))
})

const isReserving = ref(false)

async function onReserver() {
  if (!sejour.value || isReserving.value) return
  isReserving.value = true

  reservationStore.setSejour(sejour.value)

  await router.push('/reservation')
  isReserving.value = false
}

watchEffect(() => {
  if (!sejour.value) return
  useSeoMeta({
    title: `${sejour.value.titre} | SkiBooking`,
    description: sejour.value.descriptionLongue
  })
})
</script>

<template>
  <section class="w-full">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div v-if="!sejour" class="text-slate-600">Chargement…</div>

      <div v-else class="space-y-6 sm:space-y-8">
        <div class="space-y-2">
          <h1 class="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ sejour.titre }}
          </h1>

          <div class="flex flex-col gap-1 text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <p>{{ sejour.region }} — {{ sejour.station }}</p>
            <p>★ {{ sejour.rating }} ({{ sejour.reviewsCount }})</p>
            <p class="font-medium text-slate-900">{{ sejour.prixParNuit }} € / nuit</p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <img
            v-for="u in (imgs?.urls || [])"
            :key="u"
            :src="u"
            :alt="sejour.titre"
            class="h-48 w-full rounded-2xl object-cover sm:h-56 lg:h-64"
            loading="lazy"
          />
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="a in sejour.amenities"
            :key="a"
            class="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
          >
            {{ a }}
          </span>
        </div>

        <p class="max-w-4xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
          {{ sejour.descriptionLongue }}
        </p>

        <button
          type="button"
          @click="onReserver"
          :disabled="isReserving"
          class="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 ring-1 ring-white/15 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          <span class="absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-600 to-indigo-600"></span>

          <span
            class="absolute -left-16 top-0 h-full w-12 rotate-12 bg-white/20 blur-sm transition-all duration-700 group-hover:left-[110%]"
          ></span>

          <span class="absolute inset-0 rounded-xl ring-1 ring-white/20"></span>

          <span class="relative flex items-center gap-2">
            <span>{{ isReserving ? 'Redirection…' : 'Réserver' }}</span>

            <svg
              v-if="!isReserving"
              viewBox="0 0 24 24"
              class="h-4 w-4 fill-white/90 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6L13 5z"></path>
            </svg>

            <svg
              v-else
              class="h-4 w-4 animate-spin fill-white/90"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 1010 10h-2a8 8 0 11-8-8V2z" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
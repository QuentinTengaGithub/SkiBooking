<script setup lang="ts">
type Sejour = {
  id: number
  slug: string
  titre: string
  station: string
  region: string
  prixParNuit: number
  rating: number
  reviewsCount: number
  imageQuery: string
  coverUrl?: string
}

const filters = reactive({
  q: '',
  region: '',
  prixMax: 150
})

const page = ref(1)
const pageSize = 12

const { data, pending, error, refresh } = await useFetch<{ items: Sejour[]; total: number; page: number; pageSize: number }>(
  '/api/sejours',
  {
    query: computed(() => ({
      q: filters.q || undefined,
      region: filters.region || undefined,
      prixMax: filters.prixMax || undefined,
      page: page.value,
      pageSize
    }))
  }
)
</script>

<template>
  <section class="w-full">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="space-y-6">
        <div class="flex flex-col gap-3 md:flex-row md:items-end">
          <div class="flex-1">
            <label class="text-sm text-slate-600">Recherche</label>
            <input
              v-model="filters.q"
              class="mt-1 w-full rounded border px-3 py-2"
              placeholder="Val Thorens, chalet..."
            />
          </div>

          <div class="w-full md:w-56">
            <label class="text-sm text-slate-600">Région</label>
            <select v-model="filters.region" class="mt-1 w-full rounded border px-3 py-2">
              <option value="">Toutes</option>
              <option>Alpes</option>
              <option>Pyrénées</option>
              <option>Jura</option>
              <option>Vosges</option>
            </select>
          </div>

          <button
            class="w-full rounded bg-blue-600 px-4 py-2 text-white md:w-auto"
            @click="page = 1; refresh()"
          >
            Filtrer
          </button>
        </div>

        <p v-if="pending">Chargement…</p>
        <p v-else-if="error" class="text-red-600">Erreur: {{ error.message }}</p>

        <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SejourCard
            v-for="s in data?.items || []"
            :key="s.id"
            :sejour="s"
          />
        </div>
      </div>
    </div>
  </section>
</template>
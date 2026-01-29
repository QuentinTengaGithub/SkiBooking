<script setup lang="ts">
const props = defineProps<{
  sejour: {
    id: number
    slug: string
    titre: string
    station: string
    region: string
    prixParNuit: number
    rating: number
    reviewsCount: number
    coverUrl?: string
  }
}>()
</script>

<template>
  <NuxtLink :to="`/sejours/${props.sejour.slug}`" class="overflow-hidden rounded-lg border bg-white hover:shadow">
    <div class="h-40 bg-slate-100">
      <img
        v-if="props.sejour.coverUrl"
        :src="props.sejour.coverUrl"
        :alt="props.sejour.titre"
        class="h-full w-full object-cover"
        loading="lazy"
      />
    </div>

    <div class="space-y-1 p-4">
      <div class="font-semibold">{{ props.sejour.titre }}</div>
      <div class="text-sm text-slate-600">{{ props.sejour.region }} — {{ props.sejour.station }}</div>
      <div class="text-sm text-slate-600">★ {{ props.sejour.rating }} ({{ props.sejour.reviewsCount }})</div>
      <div class="mt-2 font-medium">{{ props.sejour.prixParNuit }} € / nuit</div>
    </div>
  </NuxtLink>
</template>

<template>
  <div class="min-h-screen bg-transparent text-slate-900">
    <header class="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-2xl">
      <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <NuxtLink to="/" class="flex items-center gap-3 min-w-0">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-lg text-white shadow-lg shadow-blue-500/25">
            ❄
          </div>

          <div class="min-w-0">
            <div class="truncate font-semibold tracking-tight">SkiBooking</div>
            <div class="text-xs text-slate-500">Séjours d'altitude premium</div>
          </div>
        </NuxtLink>

        <nav class="flex w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white/70 p-1 text-sm shadow-lg shadow-slate-200/60 backdrop-blur sm:w-auto">
          <NuxtLink
            to="/sejours"
            class="flex-1 rounded-full px-4 py-2 text-center font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 sm:flex-none"
          >
            Séjours
          </NuxtLink>

          <NuxtLink
            to="/reservation"
            class="flex-1 rounded-full px-4 py-2 text-center font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 sm:flex-none"
          >
            Réservation
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="w-full py-6 sm:py-8 lg:py-10">
      <slot />
    </main>
  </div>
</template>
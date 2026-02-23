<template>
    <div class="min-h-screen bg-slate-50 text-slate-900">
      <header class="border-b bg-white sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
        <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <NuxtLink to="/" class="font-semibold">SkiBooking</NuxtLink>
          <nav class="flex gap-4 text-sm">
            <NuxtLink to="/sejours" class="hover:underline">Séjours</NuxtLink>
            <NuxtLink to="/reservation" class="hover:underline">Réservation</NuxtLink>
          </nav>
        </div>
      </header>
  
      <main class="mx-auto max-w-6xl px-4 py-8">
        <slot />
      </main>
    </div>
  </template>
  
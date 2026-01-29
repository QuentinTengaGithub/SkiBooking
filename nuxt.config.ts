export default defineNuxtConfig({
  app: {
    head: {
      title: 'SkiBooking',
      meta: [
        {
          name: 'description',
          content: 'Plateforme de réservation de séjours de ski'
        }
      ]
    }
  },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
})

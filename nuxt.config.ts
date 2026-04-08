export default defineNuxtConfig({
  app: {
    head: {
      title: 'SkiBooking',
      meta: [
        {
          name: 'description',
          content: 'Plateforme de réservation de séjours de ski'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
})

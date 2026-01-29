import { defineStore } from 'pinia'

export const useReservationStore = defineStore('reservation', {
  state: () => ({
    sejour: null as any,
  }),
  actions: {
    setSejour(sejour: any) {
      this.sejour = sejour
      if (process.client) localStorage.setItem('reservation_sejour', JSON.stringify(sejour))
    }
  },
  hydrate() {
    if (!process.client) return
    const raw = localStorage.getItem('reservation_sejour')
    if (raw) this.sejour = JSON.parse(raw)
  },  
})

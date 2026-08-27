import { defineStore } from 'pinia'
import { isSejour } from '../shared/guards/sejour'
import type { Sejour } from '../shared/types/sejour'

export const useReservationStore = defineStore('reservation', {
  state: (): { sejour: Sejour | null } => ({
    sejour: null,
  }),
  actions: {
    setSejour(sejour: Sejour) {
      this.sejour = sejour
      if (import.meta.client) localStorage.setItem('reservation_sejour', JSON.stringify(sejour))
    },
    hydrate() {
      if (!import.meta.client) return
      const raw = localStorage.getItem('reservation_sejour')
      if (raw) {
        const parsed: unknown = JSON.parse(raw)

        if (isSejour(parsed)) {
          this.sejour = parsed
        }
      }
    }
  },
})

import { create } from 'zustand'
import type { Language, PricingPeriod } from '@/types'

type UIState = {
  isMenuOpen: boolean
  activeFAQIndex: number | null
  pricingPeriod: PricingPeriod
  language: Language
}

type UIActions = {
  toggleMenu: () => void
  closeMenu: () => void
  setActiveFAQ: (index: number | null) => void
  setPricingPeriod: (period: PricingPeriod) => void
  setLanguage: (lang: Language) => void
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  isMenuOpen: false,
  activeFAQIndex: null,
  pricingPeriod: 'monthly',
  language: 'th',

  toggleMenu: () => set((s) => ({ isMenuOpen: !s.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  setActiveFAQ: (index) =>
    set((s) => ({ activeFAQIndex: s.activeFAQIndex === index ? null : index })),
  setPricingPeriod: (period) => set({ pricingPeriod: period }),
  setLanguage: (language) => set({ language }),
}))

import { describe, it, expect, beforeEach } from 'vitest'
import { useUIStore } from './uiStore'

beforeEach(() => {
  useUIStore.setState({
    isMenuOpen: false,
    activeFAQIndex: null,
    pricingPeriod: 'monthly',
    language: 'th',
  })
})

describe('uiStore', () => {
  it('toggles menu open/close', () => {
    expect(useUIStore.getState().isMenuOpen).toBe(false)
    useUIStore.getState().toggleMenu()
    expect(useUIStore.getState().isMenuOpen).toBe(true)
    useUIStore.getState().toggleMenu()
    expect(useUIStore.getState().isMenuOpen).toBe(false)
  })

  it('closes menu explicitly', () => {
    useUIStore.getState().toggleMenu()
    useUIStore.getState().closeMenu()
    expect(useUIStore.getState().isMenuOpen).toBe(false)
  })

  it('toggles FAQ index (opens and closes same item)', () => {
    useUIStore.getState().setActiveFAQ(2)
    expect(useUIStore.getState().activeFAQIndex).toBe(2)
    useUIStore.getState().setActiveFAQ(2)
    expect(useUIStore.getState().activeFAQIndex).toBe(null)
  })

  it('switches FAQ to a different item', () => {
    useUIStore.getState().setActiveFAQ(0)
    useUIStore.getState().setActiveFAQ(3)
    expect(useUIStore.getState().activeFAQIndex).toBe(3)
  })

  it('sets pricing period', () => {
    useUIStore.getState().setPricingPeriod('annually')
    expect(useUIStore.getState().pricingPeriod).toBe('annually')
  })

  it('sets language', () => {
    useUIStore.getState().setLanguage('en')
    expect(useUIStore.getState().language).toBe('en')
  })
})

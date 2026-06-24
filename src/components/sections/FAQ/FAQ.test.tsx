import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { FAQ } from './index'
import { useUIStore } from '@/stores/uiStore'

beforeEach(() => {
  useUIStore.setState({ activeFAQIndex: null })
})

describe('FAQ', () => {
  it('renders the section with correct id', () => {
    render(<FAQ />)
    expect(document.getElementById('faq')).toBeInTheDocument()
  })

  it('renders FAQ headline', () => {
    render(<FAQ />)
    expect(screen.getByText('faq.headline')).toBeInTheDocument()
  })

  it('renders all FAQ questions', () => {
    render(<FAQ />)
    expect(screen.getByText('faq.items.free.question')).toBeInTheDocument()
    expect(screen.getByText('faq.items.switch.question')).toBeInTheDocument()
    expect(screen.getByText('faq.items.security.question')).toBeInTheDocument()
  })

  it('opens an FAQ item when clicked', () => {
    render(<FAQ />)
    const button = screen.getByText('faq.items.free.question').closest('button')!
    fireEvent.click(button)
    expect(useUIStore.getState().activeFAQIndex).toBe(0)
  })

  it('closes the active FAQ item when clicked again', () => {
    useUIStore.setState({ activeFAQIndex: 0 })
    render(<FAQ />)
    const button = screen.getByText('faq.items.free.question').closest('button')!
    fireEvent.click(button)
    expect(useUIStore.getState().activeFAQIndex).toBe(null)
  })
})

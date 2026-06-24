import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Hero } from './index'

describe('Hero', () => {
  it('renders the headline i18n key', () => {
    render(<Hero />)
    expect(screen.getByText('hero.headline')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<Hero />)
    expect(screen.getByText('hero.subtitle')).toBeInTheDocument()
  })

  it('renders primary and secondary CTA buttons', () => {
    render(<Hero />)
    expect(screen.getByText('hero.primaryCta')).toBeInTheDocument()
    expect(screen.getByText('hero.secondaryCta')).toBeInTheDocument()
  })

  it('renders the hero section with correct id', () => {
    render(<Hero />)
    expect(document.getElementById('hero')).toBeInTheDocument()
  })
})

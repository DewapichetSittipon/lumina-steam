import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Contact } from './index'

describe('Contact', () => {
  it('renders the section with correct id', () => {
    render(<Contact />)
    expect(document.getElementById('contact')).toBeInTheDocument()
  })

  it('renders email input and submit button', () => {
    render(<Contact />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /contact\.cta/i })).toBeInTheDocument()
  })

  it('shows error when submitted with invalid email', () => {
    render(<Contact />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'invalid' } })
    fireEvent.click(screen.getByRole('button', { name: /contact\.cta/i }))
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
  })

  it('shows success message on valid email submission', () => {
    render(<Contact />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'user@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /contact\.cta/i }))
    expect(screen.getByText('contact.success')).toBeInTheDocument()
  })

  it('clears email field after successful submission', () => {
    render(<Contact />)
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'user@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /contact\.cta/i }))
    expect(input).not.toBeInTheDocument()
  })
})

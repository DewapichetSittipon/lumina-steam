import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Accordion } from './index'

const items = [
  { id: '1', question: 'Question 1', answer: 'Answer 1' },
  { id: '2', question: 'Question 2', answer: 'Answer 2' },
]

describe('Accordion', () => {
  it('renders all questions', () => {
    render(<Accordion items={items} activeIndex={null} onToggle={vi.fn()} />)
    expect(screen.getByText('Question 1')).toBeInTheDocument()
    expect(screen.getByText('Question 2')).toBeInTheDocument()
  })

  it('calls onToggle with index when a question is clicked', () => {
    const onToggle = vi.fn()
    render(<Accordion items={items} activeIndex={null} onToggle={onToggle} />)
    fireEvent.click(screen.getByText('Question 1'))
    expect(onToggle).toHaveBeenCalledWith(0)
  })

  it('calls onToggle with null when active item is clicked again', () => {
    const onToggle = vi.fn()
    render(<Accordion items={items} activeIndex={0} onToggle={onToggle} />)
    fireEvent.click(screen.getByText('Question 1'))
    expect(onToggle).toHaveBeenCalledWith(null)
  })

  it('sets aria-expanded=true on the active button', () => {
    render(<Accordion items={items} activeIndex={1} onToggle={vi.fn()} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'false')
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'true')
  })
})

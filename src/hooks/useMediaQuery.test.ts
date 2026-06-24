import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useMediaQuery } from './useMediaQuery'

const createMockMediaQuery = (matches: boolean) => ({
  matches,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
})

describe('useMediaQuery', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => createMockMediaQuery(query === '(max-width: 767px)')),
    })
  })

  it('returns initial match state', () => {
    const { result } = renderHook(() => useMediaQuery('(max-width: 767px)'))
    expect(result.current).toBe(true)
  })

  it('returns false for non-matching query', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 9999px)'))
    expect(result.current).toBe(false)
  })

  it('adds and removes event listener', () => {
    const mockMql = createMockMediaQuery(false)
    window.matchMedia = vi.fn().mockReturnValue(mockMql)

    const { unmount } = renderHook(() => useMediaQuery('(max-width: 767px)'))
    expect(mockMql.addEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    unmount()
    expect(mockMql.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
  })

  it('updates when media query changes', () => {
    let listener: ((e: MediaQueryListEvent) => void) | null = null
    const mockMql = {
      matches: false,
      addEventListener: vi.fn((_: string, fn: (e: MediaQueryListEvent) => void) => {
        listener = fn
      }),
      removeEventListener: vi.fn(),
    }
    window.matchMedia = vi.fn().mockReturnValue(mockMql)

    const { result } = renderHook(() => useMediaQuery('(max-width: 767px)'))
    expect(result.current).toBe(false)

    act(() => {
      listener?.({ matches: true } as MediaQueryListEvent)
    })
    expect(result.current).toBe(true)
  })
})

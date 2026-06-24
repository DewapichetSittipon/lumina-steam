import { describe, it, expect } from 'vitest'
import { isValidEmail, isNonEmpty, formatPrice } from './validators'

describe('isValidEmail', () => {
  it('accepts valid emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
    expect(isValidEmail('user+tag@domain.co.th')).toBe(true)
  })

  it('rejects invalid emails', () => {
    expect(isValidEmail('')).toBe(false)
    expect(isValidEmail('notanemail')).toBe(false)
    expect(isValidEmail('@no-local.com')).toBe(false)
    expect(isValidEmail('no-at-sign')).toBe(false)
  })

  it('trims whitespace before validating', () => {
    expect(isValidEmail('  user@example.com  ')).toBe(true)
  })
})

describe('isNonEmpty', () => {
  it('returns true for non-empty strings', () => {
    expect(isNonEmpty('hello')).toBe(true)
  })

  it('returns false for empty or whitespace-only strings', () => {
    expect(isNonEmpty('')).toBe(false)
    expect(isNonEmpty('   ')).toBe(false)
  })
})

describe('formatPrice', () => {
  it('returns "Free" for 0', () => {
    expect(formatPrice(0)).toBe('Free')
  })

  it('returns "Custom" for null', () => {
    expect(formatPrice(null)).toBe('Custom')
  })

  it('formats a number with default currency symbol', () => {
    expect(formatPrice(990)).toBe('฿990')
  })

  it('accepts a custom currency symbol', () => {
    expect(formatPrice(990, '$')).toBe('$990')
  })
})

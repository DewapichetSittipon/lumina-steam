export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

export const isNonEmpty = (value: string): boolean => value.trim().length > 0

export const formatPrice = (amount: number | null, currency = '฿'): string => {
  if (amount === null) return 'Custom'
  if (amount === 0) return 'Free'
  return `${currency}${amount.toLocaleString()}`
}

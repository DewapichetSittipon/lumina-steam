export type Language = 'en' | 'th'

export type PricingPeriod = 'monthly' | 'annually'

export type NavigationItem = {
  id: string
  labelKey: string
  href: string
}

export type Feature = {
  id: string
  icon: string
  titleKey: string
  descriptionKey: string
}

export type PricingPlan = {
  id: string
  nameKey: string
  price: { monthly: number | null; annually: number | null }
  featuresKeys: string[]
  isHighlighted: boolean
  ctaKey: string
}

export type FAQItem = {
  id: string
  questionKey: string
  answerKey: string
}

export type Testimonial = {
  id: string
  author: string
  roleKey: string
  quoteKey: string
  initials: string
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export type BadgeVariant = 'primary' | 'secondary' | 'tertiary' | 'outline'

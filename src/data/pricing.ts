import type { PricingPlan } from '@/types'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    nameKey: 'pricing.plans.starter.name',
    price: { monthly: 0, annually: 0 },
    featuresKeys: [
      'pricing.plans.starter.features.users',
      'pricing.plans.starter.features.workspaces',
      'pricing.plans.starter.features.storage',
      'pricing.plans.starter.features.support',
    ],
    isHighlighted: false,
    ctaKey: 'pricing.cta.start',
  },
  {
    id: 'pro',
    nameKey: 'pricing.plans.pro.name',
    price: { monthly: 990, annually: 790 },
    featuresKeys: [
      'pricing.plans.pro.features.users',
      'pricing.plans.pro.features.workspaces',
      'pricing.plans.pro.features.storage',
      'pricing.plans.pro.features.analytics',
      'pricing.plans.pro.features.integrations',
      'pricing.plans.pro.features.support',
    ],
    isHighlighted: true,
    ctaKey: 'pricing.cta.start',
  },
  {
    id: 'enterprise',
    nameKey: 'pricing.plans.enterprise.name',
    price: { monthly: null, annually: null },
    featuresKeys: [
      'pricing.plans.enterprise.features.users',
      'pricing.plans.enterprise.features.workspaces',
      'pricing.plans.enterprise.features.storage',
      'pricing.plans.enterprise.features.analytics',
      'pricing.plans.enterprise.features.integrations',
      'pricing.plans.enterprise.features.sla',
      'pricing.plans.enterprise.features.support',
    ],
    isHighlighted: false,
    ctaKey: 'pricing.cta.contact',
  },
]

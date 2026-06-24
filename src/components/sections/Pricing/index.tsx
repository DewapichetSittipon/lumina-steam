import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/validators'
import { pricingPlans } from '@/data/pricing'
import { useUIStore } from '@/stores/uiStore'
import { useReveal } from '@/hooks/useReveal'

export const Pricing = () => {
  const { t } = useTranslation()
  const { pricingPeriod, setPricingPeriod } = useUIStore()
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="content-container">
        <div
          className={cn(
            'mx-auto max-w-2xl text-center transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Badge variant="primary" className="mb-6">
            {t('pricing.badge')}
          </Badge>
          <h2 className="font-display text-headline-lg-mobile font-bold text-background-on md:text-headline-lg">
            {t('pricing.headline')}
          </h2>
          <p className="mt-4 text-body-lg text-surface-on-variant">{t('pricing.subtitle')}</p>
        </div>

        <div
          className={cn(
            'mx-auto mt-10 flex w-fit items-center rounded-full border border-outline/40 bg-surface-container p-1 transition-all duration-700 delay-150 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          )}
        >
          {(['monthly', 'annually'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setPricingPeriod(period)}
              className={cn(
                'flex items-center gap-2 rounded-full px-5 py-2 text-label-lg font-semibold transition-all duration-200',
                pricingPeriod === period
                  ? 'bg-surface-container-high text-surface-on shadow-card'
                  : 'text-surface-on-variant hover:text-surface-on',
              )}
            >
              {t(`pricing.${period}`)}
              {period === 'annually' && (
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-label-md text-primary">
                  {t('pricing.annualDiscount')}
                </span>
              )}
            </button>
          ))}
        </div>

        <div ref={ref} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, index) => {
            const price = plan.price[pricingPeriod]
            return (
              <div
                key={plan.id}
                style={{ transitionDelay: isVisible ? `${index * 120}ms` : '0ms' }}
                className={cn(
                  'relative flex flex-col rounded-xl p-8 transition-all duration-700 ease-out',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
                  plan.isHighlighted
                    ? 'bg-primary shadow-primary-glow ring-1 ring-primary/50'
                    : 'border border-white/5 bg-surface-container-lowest shadow-card',
                )}
              >
                {plan.isHighlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-secondary px-4 py-1 text-label-lg font-semibold text-secondary-on shadow-secondary-glow">
                      {t('pricing.popular')}
                    </span>
                  </div>
                )}

                <h3
                  className={cn(
                    'font-display text-headline-md font-bold',
                    plan.isHighlighted ? 'text-primary-on' : 'text-background-on',
                  )}
                >
                  {t(plan.nameKey)}
                </h3>

                <div className="mt-4 flex items-end gap-1">
                  <span
                    className={cn(
                      'font-display text-display-sm font-extrabold',
                      plan.isHighlighted ? 'text-primary-on' : 'gradient-text',
                    )}
                  >
                    {formatPrice(price)}
                  </span>
                  {price !== null && price > 0 && (
                    <span
                      className={cn(
                        'mb-2 text-body-md',
                        plan.isHighlighted ? 'text-primary-on/70' : 'text-surface-on-variant',
                      )}
                    >
                      {t('pricing.perMonth')}
                    </span>
                  )}
                </div>

                <ul className="mt-8 flex flex-col gap-3">
                  {plan.featuresKeys.map((key) => (
                    <li key={key} className="flex items-center gap-3">
                      <Check
                        className={cn(
                          'h-5 w-5 shrink-0',
                          plan.isHighlighted ? 'text-primary-fixed-dim' : 'text-primary',
                        )}
                      />
                      <span
                        className={cn(
                          'text-body-md',
                          plan.isHighlighted ? 'text-primary-on/85' : 'text-surface-on-variant',
                        )}
                      >
                        {t(key)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Button
                    variant={plan.isHighlighted ? 'ghost' : 'outline'}
                    size="lg"
                    className={cn(
                      'w-full',
                      plan.isHighlighted &&
                        'bg-white/10 text-primary-on border border-white/20 hover:bg-white/20 hover:shadow-none',
                    )}
                  >
                    {t(plan.ctaKey)}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

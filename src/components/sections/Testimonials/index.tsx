import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { testimonials } from '@/data/testimonials'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export const Testimonials = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section className="section-padding bg-surface-container-low">
      <div className="content-container">
        <div
          className={cn(
            'mx-auto max-w-2xl text-center transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Badge variant="tertiary" className="mb-6">
            {t('testimonials.badge')}
          </Badge>
          <h2 className="font-display text-headline-lg-mobile font-bold text-background-on md:text-headline-lg">
            {t('testimonials.headline')}
          </h2>
        </div>

        <div ref={ref} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Card
              key={item.id}
              style={{ transitionDelay: isVisible ? `${index * 120}ms` : '0ms' }}
              className={cn(
                'flex flex-col gap-6 transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
              )}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-secondary text-label-lg">★</span>
                ))}
              </div>
              <p className="text-body-md text-surface-on-variant leading-relaxed italic flex-1">
                {item.quoteKey}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/20 ring-1 ring-primary/30 font-display text-label-lg font-bold text-primary">
                  {item.initials}
                </div>
                <div>
                  <p className="text-body-md font-semibold text-background-on">{item.author}</p>
                  <p className="text-label-md text-surface-on-variant">{item.roleKey}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

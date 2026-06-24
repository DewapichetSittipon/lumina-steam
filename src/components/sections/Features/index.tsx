import {
  Zap,
  BarChart3,
  Users,
  Shield,
  GitBranch,
  Headphones,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { features } from '@/data/features'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

const iconMap: Record<string, LucideIcon> = {
  Zap,
  BarChart3,
  Users,
  Shield,
  GitBranch,
  Headphones,
}

export const Features = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section id="features" className="section-padding bg-surface-container-low">
      <div className="content-container">
        <div
          className={cn(
            'mx-auto max-w-2xl text-center transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Badge variant="primary" className="mb-6">
            {t('features.badge')}
          </Badge>
          <h2 className="font-display text-headline-lg-mobile font-bold text-background-on md:text-headline-lg">
            {t('features.headline')}
          </h2>
          <p className="mt-4 text-body-lg text-surface-on-variant">{t('features.subtitle')}</p>
        </div>

        <div ref={ref} className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon]
            return (
              <Card
                key={feature.id}
                hoverable
                style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
                className={cn(
                  'transition-all duration-700 ease-out',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
                )}
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/20">
                  {Icon && <Icon className="h-6 w-6 text-primary" />}
                </div>
                <h3 className="font-display text-headline-md font-bold text-background-on">
                  {t(feature.titleKey)}
                </h3>
                <p className="mt-3 text-body-md text-surface-on-variant leading-relaxed">
                  {t(feature.descriptionKey)}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

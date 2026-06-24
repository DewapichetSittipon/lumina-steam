import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { Accordion } from '@/components/ui/Accordion'
import { faqItems } from '@/data/faq'
import { useUIStore } from '@/stores/uiStore'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export const FAQ = () => {
  const { t } = useTranslation()
  const { activeFAQIndex, setActiveFAQ } = useUIStore()
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  const items = faqItems.map((item) => ({
    id: item.id,
    question: t(item.questionKey),
    answer: t(item.answerKey),
  }))

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="content-container">
        <div
          className={cn(
            'mx-auto max-w-2xl text-center transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Badge variant="primary" className="mb-6">
            {t('faq.badge')}
          </Badge>
          <h2 className="font-display text-headline-lg-mobile font-bold text-background-on md:text-headline-lg">
            {t('faq.headline')}
          </h2>
        </div>

        <div
          ref={ref}
          className={cn(
            'mx-auto mt-12 max-w-3xl transition-all duration-700 delay-200 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Accordion items={items} activeIndex={activeFAQIndex} onToggle={setActiveFAQ} />
        </div>
      </div>
    </section>
  )
}

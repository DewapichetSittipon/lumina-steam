import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { isValidEmail } from '@/utils/validators'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export const Contact = () => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section id="contact" className="section-padding bg-surface-container-low">
      <div className="content-container">
        <div
          ref={ref}
          className={cn(
            'mx-auto max-w-xl text-center transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          )}
        >
          <Badge variant="tertiary" className="mb-6">
            {t('contact.badge')}
          </Badge>
          <h2 className="font-display text-headline-lg-mobile font-bold text-background-on md:text-headline-lg">
            {t('contact.headline')}
          </h2>
          <p className="mt-4 text-body-lg text-surface-on-variant">{t('contact.subtitle')}</p>

          {submitted ? (
            <div
              className={cn(
                'mt-10 rounded-xl border border-tertiary/20 bg-tertiary/5 p-6 transition-all duration-500',
                'opacity-100 scale-100',
              )}
            >
              <p className="text-body-md font-semibold text-tertiary">{t('contact.success')}</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className={cn(
                'mt-10 transition-all duration-700 delay-200 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
              )}
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('contact.emailPlaceholder')}
                    error={error}
                    aria-label={t('contact.emailPlaceholder')}
                  />
                </div>
                <Button variant="secondary" size="md" type="submit" className="sm:shrink-0">
                  {t('contact.cta')}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}

          <p className="mt-4 text-label-md text-surface-on-variant/60">{t('contact.privacy')}</p>
        </div>
      </div>
    </section>
  )
}

import { ArrowRight, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export const Hero = () => {
  const { t } = useTranslation()

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-background pt-16"
    >
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -right-32 h-[700px] w-[700px] rounded-full bg-primary/20 blur-[120px] animate-float" />
        <div className="absolute -bottom-32 -left-32 h-[550px] w-[550px] rounded-full bg-secondary/15 blur-[100px] animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-tertiary/8 blur-[80px] animate-pulse-glow" />

        {/* Dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="content-container relative py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-4xl text-center">

          {/* Badge with shimmer */}
          <div
            className="inline-block animate-fade-in-up [animation-delay:0ms] opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            <Badge variant="primary" className="relative overflow-hidden mb-8">
              <span className="relative z-10">{t('hero.badge')}</span>
              <span className="shimmer-badge absolute inset-0 rounded-full" aria-hidden="true" />
            </Badge>
          </div>

          {/* Gradient headline */}
          <h1
            className="font-display text-headline-lg-mobile font-extrabold leading-tight md:text-display-lg animate-fade-in-up opacity-0 [animation-delay:150ms]"
            style={{ animationFillMode: 'forwards' }}
          >
            <span className="gradient-text">{t('hero.headline')}</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-body-lg text-surface-on-variant animate-fade-in-up opacity-0 [animation-delay:300ms]"
            style={{ animationFillMode: 'forwards' }}
          >
            {t('hero.subtitle')}
          </p>

          <div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up opacity-0 [animation-delay:450ms]"
            style={{ animationFillMode: 'forwards' }}
          >
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              {t('hero.primaryCta')}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Play className="h-4 w-4" />
              {t('hero.secondaryCta')}
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div
          className="mt-24 flex items-center justify-center gap-12 animate-fade-in-up opacity-0 [animation-delay:600ms]"
          style={{ animationFillMode: 'forwards' }}
        >
          {[
            { value: '10K+', label: 'Teams' },
            { value: '99.9%', label: 'Uptime' },
            { value: '70%', label: 'Faster' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-headline-md font-bold gradient-text">{value}</p>
              <p className="mt-1 text-label-lg text-surface-on-variant">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Github, Twitter, Linkedin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export const Footer = () => {
  const { t } = useTranslation()

  const productLinks = [
    { key: 'footer.links.features', href: '#features' },
    { key: 'footer.links.pricing', href: '#pricing' },
    { key: 'footer.links.changelog', href: '#' },
  ]

  const companyLinks = [
    { key: 'footer.links.about', href: '#' },
    { key: 'footer.links.blog', href: '#' },
    { key: 'footer.links.careers', href: '#' },
  ]

  const legalLinks = [
    { key: 'footer.links.privacy', href: '#' },
    { key: 'footer.links.terms', href: '#' },
  ]

  return (
    <footer className="border-t border-outline/30 bg-surface-container-low">
      <div className="content-container py-stack-lg">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <span className="font-display text-xl font-extrabold">
              Lumina<span className="text-secondary">Steam</span>
            </span>
            <p className="mt-3 text-body-md text-surface-on-variant">{t('footer.tagline')}</p>
            <div className="mt-6 flex items-center gap-4">
              {[
                { Icon: Github, label: 'GitHub' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-surface-on-variant hover:text-primary transition-colors duration-200"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {[
            { titleKey: 'footer.product', links: productLinks },
            { titleKey: 'footer.company', links: companyLinks },
            { titleKey: 'footer.legal', links: legalLinks },
          ].map(({ titleKey, links }) => (
            <div key={titleKey}>
              <h3 className="text-label-lg font-semibold text-surface-on">{t(titleKey)}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map(({ key, href }) => (
                  <li key={key}>
                    <a
                      href={href}
                      className="text-body-md text-surface-on-variant hover:text-surface-on transition-colors duration-200"
                    >
                      {t(key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-outline/30 pt-8 text-center text-label-md text-surface-on-variant/50">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  )
}

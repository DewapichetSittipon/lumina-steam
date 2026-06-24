import { Menu, X, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { navigationItems } from '@/data/navigation'
import { useUIStore } from '@/stores/uiStore'
import { useLanguageToggle } from '@/hooks/useUIStore'
import { useIsScrolled } from '@/hooks/useScrollPosition'
import { cn } from '@/utils/cn'

export const Navbar = () => {
  const { t } = useTranslation()
  const { isMenuOpen, toggleMenu, closeMenu } = useUIStore()
  const { language, toggle: toggleLanguage } = useLanguageToggle()
  const isScrolled = useIsScrolled()

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline/30 shadow-[0_1px_0_0_rgba(255,255,255,0.04)]'
          : 'bg-transparent',
      )}
    >
      <div className="content-container">
        <nav className="flex h-16 items-center justify-between md:h-20">
          <a href="#" className="flex items-center gap-2" onClick={closeMenu}>
            <span className="font-display text-xl font-extrabold">
              Lumina<span className="text-secondary">Steam</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-label-lg text-surface-on-variant hover:text-surface-on transition-colors duration-200"
                >
                  {t(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-label-lg text-surface-on-variant hover:text-surface-on transition-colors duration-200"
              aria-label="Toggle language"
            >
              <Globe className="h-4 w-4" />
              <span className="uppercase">{language}</span>
            </button>
            <Button size="sm">{t('nav.cta')}</Button>
          </div>

          <button
            className="flex items-center justify-center md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-surface-on" />
            ) : (
              <Menu className="h-6 w-6 text-surface-on" />
            )}
          </button>
        </nav>
      </div>

      {isMenuOpen && (
        <div className="border-t border-outline/30 bg-surface-container-lowest/95 backdrop-blur-md md:hidden">
          <div className="content-container py-4">
            <ul className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded py-3 text-body-md text-surface-on-variant hover:text-surface-on transition-colors duration-200"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 border-t border-outline/30 pt-4">
              <button
                onClick={() => { toggleLanguage(); closeMenu() }}
                className="flex items-center gap-2 text-label-lg text-surface-on-variant"
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase">{language}</span>
              </button>
              <Button size="md" className="w-full">{t('nav.cta')}</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

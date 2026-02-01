'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { languages } from '@/lib/translations'

const navLinks = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/about', labelKey: 'nav.about' },
  {
    href: '/services',
    labelKey: 'nav.services',
    dropdown: [
      { href: '/services/website-hosting', labelKey: 'nav.websiteHosting' },
      { href: '/services/website-design-development', labelKey: 'nav.websiteDesignDev' },
      { href: '/services/social-media-marketing', labelKey: 'nav.socialMediaMarketing' },
      { href: '/services/graphic-design', labelKey: 'nav.graphicDesign' },
      { href: '/services/seo', labelKey: 'nav.seo' },
      { href: '/services/google-ads', labelKey: 'nav.googleAds' },
    ],
  },
  { href: '/portfolio', labelKey: 'nav.portfolio' },
  { href: '/contact', labelKey: 'nav.contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const { language, setLanguage, t, mounted } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-decnox-darker/98 backdrop-blur-md border-b border-decnox-surface/80 shadow-lg shadow-black/10">
      <nav className="container-wide">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-white hover:text-decnox-accent-light transition-colors duration-200"
          >
            Decnox
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-1 py-2"
                  >
                    {mounted ? t(link.labelKey) : link.labelKey}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </Link>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 mt-0 min-w-[220px] py-2 bg-decnox-surface/95 backdrop-blur-md rounded-xl shadow-xl border border-decnox-surface-light/50 animate-fade-in">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-5 py-2.5 text-slate-300 hover:text-white hover:bg-decnox-accent/10 hover:text-decnox-accent-light transition-all duration-200 first:rounded-t-lg last:rounded-b-lg"
                        >
                          {mounted ? t(item.labelKey) : item.labelKey}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-slate-300 hover:text-white transition-colors duration-200 py-2"
                >
                  {mounted ? t(link.labelKey) : link.labelKey}
                </Link>
              )
            )}
            {/* Language switcher */}
            <div className="flex items-center gap-1 border-l border-decnox-surface-light/50 pl-6 ml-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 text-sm rounded transition-colors ${
                    language === lang.code
                      ? 'text-decnox-accent font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  aria-label={`Switch to ${lang.label}`}
                >
                  {lang.code.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center px-5 py-2.5 sm:px-6 sm:py-3 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-decnox-accent/20 hover:shadow-decnox-accent/30 hover:scale-[1.02]"
            >
              {mounted ? t('nav.getStarted') : 'Get Started'}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-decnox-surface/80 transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-decnox-surface/80 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-3 px-2 text-slate-300 hover:text-white rounded-lg hover:bg-decnox-surface/50"
                      onClick={() => setIsOpen(false)}
                    >
                      {mounted ? t(link.labelKey) : link.labelKey}
                    </Link>
                    <div className="pl-4 flex flex-col gap-0.5 border-l-2 border-decnox-surface ml-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block py-2.5 px-2 text-slate-400 hover:text-decnox-accent-light text-sm rounded-r-lg hover:bg-decnox-surface/30"
                          onClick={() => setIsOpen(false)}
                        >
                          {mounted ? t(item.labelKey) : item.labelKey}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-2 text-slate-300 hover:text-white rounded-lg hover:bg-decnox-surface/50 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {mounted ? t(link.labelKey) : link.labelKey}
                  </Link>
                )
              )}
              <div className="flex gap-2 py-3 px-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                      language === lang.code
                        ? 'bg-decnox-accent/20 text-decnox-accent font-semibold'
                        : 'bg-decnox-surface/50 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-1 inline-flex items-center justify-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {mounted ? t('nav.getStarted') : 'Get Started'}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

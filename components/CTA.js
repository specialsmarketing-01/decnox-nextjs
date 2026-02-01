'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

export default function CTA({
  title,
  subtitle,
  ctaText,
  ctaHref = '/contact',
}) {
  const { t } = useLanguage()
  const displayTitle = title ?? t('cta.defaultTitle')
  const displaySubtitle = subtitle ?? t('cta.defaultSubtitle')
  const displayCta = ctaText ?? t('common.contactUs')
  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-28 bg-decnox-dark overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(59,130,246,0.4) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative container-wide">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            {displayTitle}
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            {displaySubtitle}
          </p>
          <Link
            href={ctaHref}
            className="mt-8 sm:mt-10 inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-decnox-accent/25 hover:shadow-decnox-accent/40 hover:scale-[1.02]"
          >
            {displayCta}
          </Link>
        </div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

const stepKeys = [
  { titleKey: 'seoStep1', descKey: 'seoStep1Desc' },
  { titleKey: 'seoStep2', descKey: 'seoStep2Desc' },
  { titleKey: 'seoStep3', descKey: 'seoStep3Desc' },
]

export default function SEOPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('seoHeroTitle')}
        subtitle={t('seoHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1920&q=80"
        imageAlt="SEO and search optimization"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-12 lg:mb-16">
            {t('seoWhyTitle')}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 xl:gap-12">
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-xl sm:text-2xl font-semibold text-white">{t('seoEnhances')}</h3>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {t('seoEnhancesDesc')}
              </p>
            </div>
            <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-xl sm:text-2xl font-semibold text-white">{t('seoDrives')}</h3>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {t('seoDrivesDesc')}
              </p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
            >
              {t('improveRankings')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                {t('seoApproach')}
              </h2>
              <div className="space-y-6">
                {stepKeys.map((item, i) => (
                  <div
                    key={item.titleKey}
                    className="flex gap-6 p-6 rounded-xl bg-decnox-surface/30 border border-decnox-surface-light/30 hover:border-decnox-accent/20 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-decnox-accent text-white font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">{t(item.titleKey)}</h3>
                      <p className="mt-2 text-slate-400 text-sm">{t(item.descKey)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-decnox-surface-light/30">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="SEO analytics"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <CTA ctaText={t('common.getQuote')} ctaHref="/contact" />
    </>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

const offeringKeys = [
  { titleKey: 'brandingOffer1', descKey: 'brandingOffer1Desc' },
  { titleKey: 'brandingOffer2', descKey: 'brandingOffer2Desc' },
  { titleKey: 'brandingOffer3', descKey: 'brandingOffer3Desc' },
]

export default function BrandingPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('brandingHeroTitle')}
        subtitle={t('brandingHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1920&q=80"
        imageAlt="Branding and graphic design"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-12 lg:mb-16">
            {t('brandingWhyTitle')}
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                  {t('brandingSol1')}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {t('brandingSol1Desc')}
                </p>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                  {t('brandingSol2')}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {t('brandingSol2Desc')}
                </p>
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-decnox-surface-light/30">
              <Image
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
                alt="Brand design work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="mt-16 grid sm:grid-cols-3 gap-6 lg:gap-8">
            {offeringKeys.map((item) => (
              <div
                key={item.titleKey}
                className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50 text-center hover:border-decnox-accent/30 transition-colors duration-300"
              >
                <h4 className="font-semibold text-white text-lg">{t(item.titleKey)}</h4>
                <p className="mt-2 text-slate-400">{t(item.descKey)}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
            >
              {t('discussBrand')}
            </Link>
          </div>
        </div>
      </section>

      <CTA ctaText={t('common.getQuote')} ctaHref="/contact" />
    </>
  )
}

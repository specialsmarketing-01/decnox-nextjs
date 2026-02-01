'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

const offeringKeys = [
  { titleKey: 'webDevOffer1', descKey: 'webDevOffer1Desc' },
  { titleKey: 'webDevOffer2', descKey: 'webDevOffer2Desc' },
  { titleKey: 'webDevOffer3', descKey: 'webDevOffer3Desc' },
]

export default function WebDevelopmentPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('webDevHeroTitle')}
        subtitle={t('webDevHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=80"
        imageAlt="Web development"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t('webDevWhyTitle')}
              </h2>
              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-white">{t('webDevSeoTitle')}</h3>
                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {t('webDevSeoDesc')}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{t('webDevAffordTitle')}</h3>
                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {t('webDevAffordDesc')}
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
              >
                {t('startProject')}
              </Link>
            </div>
            <div className="space-y-6">
              {offeringKeys.map((item) => (
                <div
                  key={item.titleKey}
                  className="p-6 sm:p-7 rounded-xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/30 transition-colors duration-300"
                >
                  <h3 className="font-semibold text-white text-lg">{t(item.titleKey)}</h3>
                  <p className="mt-2 text-slate-400">{t(item.descKey)}</p>
                </div>
              ))}
              <div className="relative aspect-video rounded-xl overflow-hidden border border-decnox-surface-light/30 mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                  alt="Web development work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA ctaText={t('common.getQuote')} ctaHref="/contact" />
    </>
  )
}

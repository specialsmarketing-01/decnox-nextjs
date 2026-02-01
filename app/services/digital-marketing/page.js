'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

const serviceKeys = ['digitalService1', 'digitalService2', 'digitalService3', 'digitalService4', 'digitalService5', 'digitalService6']

export default function DigitalMarketingPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('digitalHeroTitle')}
        subtitle={t('digitalHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1920&q=80"
        imageAlt="Digital marketing"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-12 lg:mb-16">
            {t('digitalTitle')}
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50">
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">{t('digitalContent')}</h3>
              <p className="text-slate-400 leading-relaxed">
                {t('digitalContentDesc')}
              </p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50">
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">{t('digitalPerf')}</h3>
              <p className="text-slate-400 leading-relaxed">
                {t('digitalPerfDesc')}
              </p>
            </div>
          </div>
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-decnox-surface/30 border border-decnox-surface-light/50">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-6">{t('digitalCover')}</h3>
            <ul className="grid sm:grid-cols-2 gap-4 text-slate-400">
              {serviceKeys.map((key) => (
                <li key={key} className="flex items-center gap-2">
                  <span className="text-decnox-accent">•</span>
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
            >
              {t('startCampaign')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="relative aspect-video max-w-5xl mx-auto rounded-2xl overflow-hidden border border-decnox-surface-light/30">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
              alt="Marketing analytics"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-decnox-darker/40 flex items-center justify-center">
              <p className="text-white text-xl sm:text-2xl font-semibold text-center px-4">
                {t('digitalMeasure')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA ctaText={t('common.getQuote')} ctaHref="/contact" />
    </>
  )
}

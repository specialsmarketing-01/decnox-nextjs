'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

export default function GoogleAdsPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('googleAdsHeroTitle')}
        subtitle={t('googleAdsHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
        imageAlt="Google Ads"
      />
      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Reach Customers at the Right Moment
              </h2>
              <p className="mt-6 text-slate-400 leading-relaxed">
                {t('services.googleAdsDesc')}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
              >
                {t('common.getQuote')}
              </Link>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-decnox-surface-light/30">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Google Ads campaign"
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

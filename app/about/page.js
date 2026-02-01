'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'

const pillarKeys = ['pillar1', 'pillar2', 'pillar3', 'pillar4']

export default function AboutPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('aboutHeroTitle')}
        subtitle={t('aboutHeroSubtitle')}
        ctaText={t('getInTouch')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
        imageAlt="Team collaboration at Decnox"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                {t('partnerTitle')}
              </h2>
              <p className="mt-6 text-slate-400 text-lg leading-relaxed">
                {t('partnerText1')}
              </p>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {t('partnerText2')}
              </p>
              <Link
                href="/services"
                className="mt-8 inline-flex items-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
              >
                {t('common.viewAllServices')}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {pillarKeys.map((key) => (
                <div
                  key={key}
                  className="p-5 sm:p-6 rounded-xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/20 transition-colors duration-300"
                >
                  <h3 className="font-semibold text-white text-sm sm:text-base">{t(key)}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-10">
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/30 border border-decnox-surface-light/30 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">{t('coreValues')}</h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{t('coreValuesDesc')}</p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/30 border border-decnox-surface-light/30 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">{t('mission')}</h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{t('missionDesc')}</p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/30 border border-decnox-surface-light/30 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">{t('vision')}</h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{t('visionDesc')}</p>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/30 border border-decnox-surface-light/30 hover:border-decnox-accent/20 transition-colors duration-300">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">{t('goal')}</h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{t('goalDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Office image section */}
      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="relative aspect-video sm:aspect-[21/9] max-w-6xl mx-auto rounded-2xl overflow-hidden border border-decnox-surface-light/30">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
              alt="Decnox workspace"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-decnox-darker/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white text-xl sm:text-2xl font-semibold text-center px-4">
                {t('workspaceText')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title={t('ctaTransformTitle')}
        subtitle={t('ctaTransformSubtitle')}
        ctaText={t('common.contactUs')}
        ctaHref="/contact"
      />
    </>
  )
}

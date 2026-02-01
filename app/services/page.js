'use client'

import Link from 'next/link'
import Image from 'next/image'
import Hero from '@/components/Hero'
import { useLanguage } from '@/context/LanguageContext'
import ServiceCard from '@/components/ServiceCard'
import CTA from '@/components/CTA'
import {
  ServerIcon,
  GlobeDevIcon,
  SocialNetworkIcon,
  PencilDesignIcon,
  SEOChartIcon,
  GoogleAdsIcon,
} from '@/components/icons'

const services = [
  { titleKey: 'nav.websiteHosting', descKey: 'services.hostingDesc', href: '/services/website-hosting', icon: ServerIcon },
  { titleKey: 'nav.websiteDesignDev', descKey: 'services.webDesignDevDesc', href: '/services/website-design-development', icon: GlobeDevIcon },
  { titleKey: 'nav.socialMediaMarketing', descKey: 'services.socialMediaDesc', href: '/services/social-media-marketing', icon: SocialNetworkIcon },
  { titleKey: 'nav.graphicDesign', descKey: 'services.graphicDesignDesc', href: '/services/graphic-design', icon: PencilDesignIcon },
  { titleKey: 'nav.seo', descKey: 'services.seoDesc', href: '/services/seo', icon: SEOChartIcon },
  { titleKey: 'nav.googleAds', descKey: 'services.googleAdsDesc', href: '/services/google-ads', icon: GoogleAdsIcon },
]

export default function ServicesPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('servicesHeroTitle')}
        subtitle={t('servicesHeroSubtitle')}
        ctaText={t('common.getQuote')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
        imageAlt="Digital marketing solutions"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s) => (
              <ServiceCard
                key={s.href}
                title={t(s.titleKey)}
                description={t(s.descKey)}
                href={s.href}
                icon={<s.icon />}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                {t('empoweringTitle')}
              </h2>
              <p className="mt-6 text-slate-400 text-lg leading-relaxed">
                {t('empoweringText1')}
              </p>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {t('empoweringText2')}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
              >
                {t('common.getQuote')}
              </Link>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-decnox-surface-light/30">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
                alt="Digital strategy"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <CTA
        title={t('customServiceTitle')}
        subtitle={t('customServiceSubtitle')}
        ctaText={t('common.contactUs')}
        ctaHref="/contact"
      />
    </>
  )
}

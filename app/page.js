'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import CTA from '@/components/CTA'
import { useLanguage } from '@/context/LanguageContext'
import {
  ServerIcon,
  GlobeDevIcon,
  SocialNetworkIcon,
  PencilDesignIcon,
  SEOChartIcon,
  GoogleAdsIcon,
  ChartIcon,
  SparklesIcon,
  ShieldIcon,
} from '@/components/icons'

const services = [
  { titleKey: 'nav.websiteHosting', descKey: 'services.hostingDesc', href: '/services/website-hosting', icon: ServerIcon, imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80' },
  { titleKey: 'nav.websiteDesignDev', descKey: 'services.webDesignDevDesc', href: '/services/website-design-development', icon: GlobeDevIcon, imageSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80' },
  { titleKey: 'nav.socialMediaMarketing', descKey: 'services.socialMediaDesc', href: '/services/social-media-marketing', icon: SocialNetworkIcon, imageSrc: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80' },
  { titleKey: 'nav.graphicDesign', descKey: 'services.graphicDesignDesc', href: '/services/graphic-design', icon: PencilDesignIcon, imageSrc: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80' },
  { titleKey: 'nav.seo', descKey: 'services.seoDesc', href: '/services/seo', icon: SEOChartIcon, imageSrc: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80' },
  { titleKey: 'nav.googleAds', descKey: 'services.googleAdsDesc', href: '/services/google-ads', icon: GoogleAdsIcon, imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' },
]

const whyChoose = [
  { titleKey: 'home.dataDriven', descKey: 'home.dataDrivenDesc', icon: ChartIcon },
  { titleKey: 'home.creativeInnovative', descKey: 'home.creativeDesc', icon: SparklesIcon },
  { titleKey: 'home.transparentReporting', descKey: 'home.transparentDesc', icon: ShieldIcon },
]

const processSteps = [
  { step: 1, titleKey: 'home.discovery', descKey: 'home.discoveryDesc' },
  { step: 2, titleKey: 'home.strategy', descKey: 'home.strategyDesc' },
  { step: 3, titleKey: 'home.execution', descKey: 'home.executionDesc' },
  { step: 4, titleKey: 'home.results', descKey: 'home.resultsDesc' },
]

const technologies = ['Next.js', 'React', 'Node.js', 'WordPress', 'Google Analytics', 'Google Ads', 'Meta Business', 'Figma', 'Cloud Infrastructure']

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Marketing Director', company: 'TechVenture Inc', content: 'Decnox completely transformed our digital presence. Their SEO strategies helped us rank on the first page of Google within months. Highly professional and results-driven!', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80' },
  { name: 'James Chen', role: 'Founder', company: 'StartupFlow', content: 'The web development team created a stunning, responsive website that perfectly represents our brand. Everything works smoothly, and our customers love the new design!', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80' },
  { name: 'Emma Rodriguez', role: 'E-commerce Manager', company: 'StyleHub', content: 'We wanted a clean and functional online store—and they delivered beyond expectations. From setup to customization, the whole process was seamless and fast.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80' },
]

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      <Hero
        title={t('home.heroTitle')}
        subtitle={t('home.heroSubtitle')}
        ctaText={t('common.contactUs')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
        imageAlt="Digital technology and growth"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                {t('home.smartStrategies')}
              </h2>
              <p className="mt-6 text-slate-400 text-lg leading-relaxed">
                {t('home.introText1')}
              </p>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {t('home.introText2')}
              </p>
              <div className="mt-8 flex flex-wrap gap-8 sm:gap-10">
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-decnox-accent">10+</div>
                  <div className="text-slate-400 text-sm mt-1">{t('home.yearsExp')}</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-decnox-accent">200+</div>
                  <div className="text-slate-400 text-sm mt-1">{t('home.projectsDone')}</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-decnox-accent">98%</div>
                  <div className="text-slate-400 text-sm mt-1">{t('home.clientRetention')}</div>
                </div>
              </div>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center px-6 py-3.5 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02]"
              >
                {t('home.aboutUs')}
              </Link>
            </div>
            <div className="relative aspect-square max-w-lg mx-auto lg:mx-0 lg:ml-auto rounded-2xl overflow-hidden border border-decnox-surface-light/30 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('home.solutionsWeOffer')}
            </h2>
            <p className="mt-4 sm:mt-6 text-slate-400 text-lg">
              {t('home.solutionsSubtitle')}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s) => (
              <ServiceCard
                key={s.href}
                title={t(s.titleKey)}
                description={t(s.descKey)}
                href={s.href}
                icon={<s.icon />}
                imageSrc={s.imageSrc}
              />
            ))}
          </div>
          <div className="mt-12 lg:mt-16 text-center">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3.5 border-2 border-decnox-accent text-decnox-accent hover:bg-decnox-accent hover:text-white font-semibold rounded-lg transition-all duration-200"
            >
              {t('common.viewAllServices')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('home.yourGrowthMission')}
            </h2>
            <p className="mt-4 sm:mt-6 text-slate-400 text-lg">
              {t('home.growthSubtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 xl:gap-12">
            {whyChoose.map((item) => (
              <div
                key={item.titleKey}
                className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/30 transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-decnox-accent/10 text-decnox-accent mb-6">
                  <item.icon />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">{t(item.titleKey)}</h3>
                <p className="mt-4 text-slate-400 leading-relaxed">{t(item.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('home.processTitle')}
            </h2>
            <p className="mt-4 sm:mt-6 text-slate-400 text-lg">
              {t('home.processSubtitle')}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {processSteps.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-decnox-accent text-white font-bold text-xl shadow-lg shadow-decnox-accent/30">
                    {item.step}
                  </div>
                  <h3 className="mt-6 text-lg sm:text-xl font-semibold text-white">
                    {t(item.titleKey)}
                  </h3>
                  <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
                    {t(item.descKey)}
                  </p>
                </div>
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-8 left-[55%] w-[90%] h-0.5 bg-gradient-to-r from-decnox-accent/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('home.techTitle')}
            </h2>
            <p className="mt-4 sm:mt-6 text-slate-400 text-lg">
              {t('home.techSubtitle')}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-decnox-surface/80 border border-decnox-surface-light/50 text-slate-300 text-sm sm:text-base font-medium hover:border-decnox-accent/30 hover:text-white transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-decnox-darker">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('home.testimonialsTitle')}
            </h2>
            <p className="mt-4 sm:mt-6 text-slate-400 text-lg">
              {t('home.testimonialsSubtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 xl:gap-10">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-6 sm:p-8 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-surface-light transition-colors duration-300"
              >
                <div className="flex items-center gap-1 text-decnox-accent mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="mt-6 pt-4 border-t border-decnox-surface-light flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-400">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={t('home.ctaTitle')}
        subtitle={t('home.ctaSubtitle')}
        ctaText={t('common.contactUs')}
        ctaHref="/contact"
      />
    </>
  )
}

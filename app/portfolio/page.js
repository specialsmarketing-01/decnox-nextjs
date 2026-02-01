'use client'

import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import { useLanguage } from '@/context/LanguageContext'

const projectKeys = ['proj1', 'proj2', 'proj3', 'proj4', 'proj5', 'proj6']
const projectImages = [
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80',
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
]

export default function PortfolioPage() {
  const { t } = useLanguage()
  return (
    <>
      <Hero
        title={t('portfolioHeroTitle')}
        subtitle={t('portfolioHeroSubtitle')}
        ctaText={t('startProject')}
        ctaHref="/contact"
        imageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"
        imageAlt="Portfolio of digital projects"
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
            {projectKeys.map((key, i) => (
              <div
                key={key}
                className="group rounded-2xl overflow-hidden bg-decnox-surface/50 border border-decnox-surface-light/50 hover:border-decnox-accent/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={projectImages[i]}
                    alt={t(`${key}Title`)}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-decnox-darker via-transparent to-transparent opacity-60" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-decnox-accent/90 text-white text-sm font-medium">
                    {t(`${key}Cat`)}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-semibold text-white group-hover:text-decnox-accent-light transition-colors">
                    {t(`${key}Title`)}
                  </h3>
                  <p className="mt-2 text-slate-400">{t(`${key}Desc`)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 lg:mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 border-2 border-decnox-accent text-decnox-accent hover:bg-decnox-accent hover:text-white font-semibold rounded-lg transition-all duration-200"
            >
              {t('startProject')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

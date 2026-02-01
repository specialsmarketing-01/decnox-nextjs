'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

export default function Hero({
  title,
  subtitle,
  ctaText = 'Contact Us',
  ctaHref = '/contact',
  showSecondaryCta = true,
  imageSrc,
  imageAlt = 'Decnox digital solutions',
  variant = 'centered',
}) {
  const { t } = useLanguage()
  const isSplit = variant === 'split' && imageSrc

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-decnox-darker">
      {/* Background image (optional) */}
      {imageSrc && (
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-decnox-darker/85" />
        </div>
      )}

      {/* Background gradient (when no image) */}
      {!imageSrc && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-decnox-dark via-decnox-darker to-decnox-dark" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.2)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(59,130,246,0.1)_0%,_transparent_50%)]" />
        </>
      )}

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      <div
        className={`relative container-wide py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 ${
          isSplit ? 'flex flex-col lg:flex-row items-center gap-12 lg:gap-16 xl:gap-24' : ''
        }`}
      >
        <div
          className={
            isSplit
              ? 'flex-1 text-center lg:text-left'
              : 'max-w-4xl xl:max-w-5xl mx-auto text-center'
          }
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-[1.1] tracking-tight">
            {title}
          </h1>
          <p
            className={`mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-400 leading-relaxed ${
              isSplit ? 'max-w-2xl' : 'max-w-3xl mx-auto'
            } ${!isSplit && 'mx-auto'}`}
          >
            {subtitle}
          </p>
          <div
            className={`mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 ${
              isSplit ? 'justify-center lg:justify-start' : 'justify-center'
            }`}
          >
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-decnox-accent hover:bg-decnox-accent-light text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-decnox-accent/25 hover:shadow-decnox-accent/40 hover:scale-[1.02]"
            >
              {ctaText}
            </Link>
            {showSecondaryCta && (
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-decnox-surface-light hover:border-decnox-accent text-slate-300 hover:text-white font-semibold rounded-lg transition-all duration-200"
              >
                {t('common.viewOurServices')}
              </Link>
            )}
          </div>
        </div>

        {isSplit && (
          <div className="flex-1 relative w-full max-w-xl xl:max-w-2xl aspect-square lg:aspect-auto lg:min-h-[400px]">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-decnox-surface-light/30 shadow-2xl">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

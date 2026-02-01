'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

export default function ServiceCard({ title, description, href, icon, imageSrc }) {
  const { t, mounted } = useLanguage()

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-xl bg-decnox-surface/50 border border-decnox-surface-light/50 hover:bg-decnox-surface hover:border-decnox-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-decnox-accent/5 hover:-translate-y-1"
    >
      {imageSrc && (
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-decnox-darker/80 to-transparent" />
          {icon && (
            <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-lg bg-decnox-accent/20 backdrop-blur-sm text-decnox-accent">
              {icon}
            </div>
          )}
        </div>
      )}
      <div className="p-5 sm:p-6 lg:p-7">
        {!imageSrc && icon && (
          <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-decnox-accent/10 text-decnox-accent mb-4 group-hover:bg-decnox-accent/20 transition-colors duration-300">
            {icon}
          </div>
        )}
        <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-decnox-accent-light transition-colors duration-300">
          {title}
        </h3>
        <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed line-clamp-2">
          {description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-decnox-accent font-medium text-sm group-hover:gap-2 transition-all duration-300">
          {mounted ? t('common.readMore') : 'Read More'}
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </span>
      </div>
    </Link>
  )
}

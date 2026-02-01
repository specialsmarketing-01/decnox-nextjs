'use client'

import { useState } from 'react'
import Image from 'next/image'
import Script from 'next/script'
import Hero from '@/components/Hero'
import { useLanguage } from '@/context/LanguageContext'
import { siteConfig } from '@/lib/site-config'

export default function ContactPage() {
  const { t } = useLanguage()
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)
    const form = e.target
    const formData = new FormData(form)
    let recaptchaToken = ''
    if (typeof window !== 'undefined' && window.grecaptcha) {
      try {
        recaptchaToken = await window.grecaptcha.execute(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY, { action: 'contact' })
      } catch (err) {
        console.warn('reCAPTCHA error:', err)
      }
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
          recaptchaToken: recaptchaToken || undefined,
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
          strategy="lazyOnload"
        />
      )}
      <Hero
        title={t('contactHeroTitle')}
        subtitle={t('contactHeroSubtitle')}
        ctaText={t('sendMessage')}
        ctaHref="#contact-form"
        showSecondaryCta={false}
        imageSrc="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
        imageAlt="Contact Decnox"
      />

      <section id="contact-form" className="section-padding bg-decnox-dark">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                {t('sendMessageTitle')}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {status === 'success' && (
                  <div className="p-4 rounded-xl bg-green-500/20 border border-green-500/50 text-green-400 text-sm">
                    {t('formSuccess')}
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                    {t('formError')}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    {t('formName')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-decnox-surface border border-decnox-surface-light text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-decnox-accent focus:border-transparent transition-all duration-200"
                    placeholder={t('placeholderName')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    {t('formEmail')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-decnox-surface border border-decnox-surface-light text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-decnox-accent focus:border-transparent transition-all duration-200"
                    placeholder={t('placeholderEmail')}
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                    {t('formSubject')}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3.5 rounded-xl bg-decnox-surface border border-decnox-surface-light text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-decnox-accent focus:border-transparent transition-all duration-200"
                    placeholder={t('placeholderSubject')}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    {t('formMessage')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-decnox-surface border border-decnox-surface-light text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-decnox-accent focus:border-transparent resize-none transition-all duration-200"
                    placeholder={t('placeholderMessage')}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-4 bg-decnox-accent hover:bg-decnox-accent-light disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02]"
                >
                  {loading ? '...' : t('sendMessage')}
                </button>
              </form>
            </div>
            <div className="space-y-8">
              <div className="relative aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden border border-decnox-surface-light/30">
                <Image
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&q=80"
                  alt="Contact us"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-decnox-darker/30" />
              </div>
              <div className="grid sm:grid-cols-2 gap-6 p-6 rounded-2xl bg-decnox-surface/50 border border-decnox-surface-light/30">
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-1">{t('phone')}</h3>
                  <a href={siteConfig.phoneHref} className="text-white hover:text-decnox-accent transition-colors text-lg font-medium">
                    {siteConfig.phone}
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-1">{t('formEmail')}</h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-white hover:text-decnox-accent transition-colors font-medium break-all">
                    {siteConfig.email}
                  </a>
                </div>
                <div className="sm:col-span-2">
                  <h3 className="text-sm font-medium text-slate-400 mb-1">{t('common.locationLabel')}</h3>
                  <p className="text-white font-medium">{siteConfig.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

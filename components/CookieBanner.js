'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/context/LanguageContext'

const COOKIE_CONSENT_KEY = 'decnox-cookie-consent'

export default function CookieBanner() {
  const { t, language } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!consent) setVisible(true)
  }, [])

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ essential: true, analytics: true, marketing: false, timestamp: Date.now() }))
    setVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ essential: true, analytics: false, marketing: false, timestamp: Date.now() }))
    setVisible(false)
  }

  if (!visible) return null

  const isDe = language === 'de'
  const title = isDe ? 'Cookie-Einstellungen' : 'Cookie Settings'
  const text = isDe
    ? 'Wir verwenden Cookies, um Ihre Erfahrung zu verbessern und die Website zu analysieren. Essenzielle Cookies sind erforderlich. Sie können alle außer essenziellen Cookies ablehnen.'
    : 'We use cookies to improve your experience and analyze our website. Essential cookies are required. You can reject all non-essential cookies.'
  const acceptText = isDe ? 'Alle akzeptieren' : 'Accept All'
  const rejectText = isDe ? 'Nur notwendige' : 'Essential Only'
  const policyText = isDe ? 'Datenschutz & Cookies' : 'Privacy & Cookies'

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 bg-decnox-darker/95 backdrop-blur-sm border-t border-decnox-surface-light/30 shadow-2xl"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="container-wide max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1">
            <h2 id="cookie-title" className="text-white font-semibold mb-1">
              {title}
            </h2>
            <p id="cookie-desc" className="text-slate-400 text-sm leading-relaxed">
              {text}{' '}
              <Link
                href="/datenschutz"
                className="text-decnox-accent hover:text-decnox-accent-light underline transition-colors"
              >
                {policyText}
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={handleReject}
              className="px-4 py-2.5 rounded-lg border border-decnox-surface-light text-slate-300 hover:bg-decnox-surface/50 transition-colors text-sm font-medium"
            >
              {rejectText}
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2.5 rounded-lg bg-decnox-accent hover:bg-decnox-accent-light text-white font-medium text-sm transition-colors"
            >
              {acceptText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

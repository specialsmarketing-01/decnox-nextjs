import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import WhatsAppButton from '@/components/WhatsAppButton'
import { LanguageProvider } from '@/context/LanguageContext'

const siteUrl = 'https://decnox.com'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Decnox | Digital Marketing, Webentwicklung & IT-Services | Wien',
    template: '%s | Decnox',
  },
  description:
    'Decnox liefert smarte digitale Lösungen für Ihr Unternehmen. Webentwicklung, SEO, Social Media Marketing und IT-Services aus Wien. Messbare Ergebnisse für Ihr Wachstum.',
  keywords: ['Digital Marketing', 'Webentwicklung', 'SEO', 'Social Media', 'IT Services', 'Wien', 'Österreich'],
  authors: [{ name: 'Decnox', url: siteUrl }],
  creator: 'Decnox',
  publisher: 'Decnox',
  formatDetection: { email: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'de_AT',
    alternateLocale: ['en_US'],
    url: siteUrl,
    siteName: 'Decnox',
    title: 'Decnox | Digital Marketing, Webentwicklung & IT-Services',
    description: 'Smarte digitale Lösungen für Ihr Unternehmen. Webentwicklung, SEO, Social Media Marketing aus Wien.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decnox | Digital Marketing & Webentwicklung',
    description: 'Smarte digitale Lösungen für Ihr Unternehmen.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // Add your verification IDs when available: google: '...', yandex: '...'
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Decnox',
              url: siteUrl,
              logo: `${siteUrl}/logo.png`,
              description: 'Digital Marketing, Webentwicklung und IT-Services',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Vienna',
                addressCountry: 'AT',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+43-660-3288530',
                contactType: 'customer service',
                email: 'office@decnox.com',
                areaServed: 'AT',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans">
        <LanguageProvider>
          <Navbar />
          <main className="pt-16 lg:pt-20">{children}</main>
          <Footer />
          <CookieBanner />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  )
}

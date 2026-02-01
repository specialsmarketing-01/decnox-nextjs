'use client'

import Hero from '@/components/Hero'

export default function ImpressumPage() {
  return (
    <>
      <Hero
        title="Impressum"
        subtitle="Angaben gemäß § 5 ECG"
        showSecondaryCta={false}
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide max-w-4xl">
          <article className="space-y-6 text-slate-300 leading-relaxed">
            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Unternehmensname</h2>
              <p className="text-white">abhoster</p>
              <p className="text-slate-400">(Inhaber: Arslan Pirbudagov)</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Rechtsform</h2>
              <p>Einzelunternehmen</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Adresse</h2>
              <p>Brünner Straße 34-34 13/13</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Telefon</h2>
              <p>
                <a href="tel:+436603288530" className="text-decnox-accent hover:text-decnox-accent-light transition-colors">
                  +436603288530
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">E-Mail</h2>
              <p>
                <a href="mailto:office@decnox.com" className="text-decnox-accent hover:text-decnox-accent-light transition-colors">
                  office@decnox.com
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">UID-Nummer</h2>
              <p>ATU82719505</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Gewerbe</h2>
              <p>Werbeagentur / Marketingdienstleistungen</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Gewerbebehörde</h2>
              <p>Magistratisches Bezirksamt Wien</p>
            </div>

            <div>
              <p className="text-slate-400">Mitglied der Wirtschaftskammer Wien</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Anwendbares Recht</h2>
              <p>Österreich</p>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

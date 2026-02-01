'use client'

import Hero from '@/components/Hero'

export default function DatenschutzPage() {
  return (
    <>
      <Hero
        title="Datenschutz"
        subtitle="Informationen zum Schutz Ihrer personenbezogenen Daten"
        showSecondaryCta={false}
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide max-w-4xl">
          <article className="space-y-8 text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-white mb-4">1. Verantwortlicher</h2>
              <p className="font-semibold text-white">Decnox</p>
              <p>Inhaber: Arslan Pirbudagov</p>
              <p>Adresse: Brünner Straße 34-38 13/13</p>
              <p>
                E-Mail: <a href="mailto:office@decnox.com" className="text-decnox-accent hover:text-decnox-accent-light transition-colors">office@decnox.com</a>
              </p>
              <p>
                Telefon: <a href="tel:+436603288530" className="text-decnox-accent hover:text-decnox-accent-light transition-colors">+436603288530</a>
              </p>
              <p className="mt-4">Der Schutz Ihrer personenbezogenen Daten ist uns ein besonderes Anliegen.</p>
              <p>Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG).</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">2. Allgemeine Datenverarbeitung</h2>
              <p>Wir verarbeiten personenbezogene Daten nur dann, wenn dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.</p>
              <p className="mt-3">Personenbezogene Daten sind z. B.:</p>
              <ul className="mt-2 list-disc list-inside ml-2 space-y-1">
                <li>Name</li>
                <li>E-Mail-Adresse</li>
                <li>Telefonnummer</li>
                <li>IP-Adresse</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">3. Kontaktaufnahme</h2>
              <p>Wenn Sie per E-Mail oder über ein Kontaktformular Kontakt mit uns aufnehmen, werden die von Ihnen angegebenen Daten zur Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen gespeichert.</p>
              <p className="mt-3">Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
              <p className="mt-3 text-slate-400">Rechtsgrundlage:</p>
              <p>Art. 6 Abs. 1 lit. b DSGVO (Vertrag / vorvertragliche Maßnahmen)</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">4. Server-Logfiles</h2>
              <p>Beim Besuch dieser Website werden automatisch Informationen durch den Hosting-Provider erhoben und gespeichert („Server-Logfiles“).</p>
              <p className="mt-3">Dies sind insbesondere:</p>
              <ul className="mt-2 list-disc list-inside ml-2 space-y-1">
                <li>IP-Adresse</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>Browsertyp und Version</li>
                <li>Betriebssystem</li>
                <li>Referrer-URL</li>
              </ul>
              <p className="mt-3">Diese Daten dienen ausschließlich der technischen Überwachung und Sicherheit des Betriebs der Website.</p>
              <p className="mt-3 text-slate-400">Rechtsgrundlage:</p>
              <p>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">5. Cookies</h2>
              <p>Unsere Website verwendet ausschließlich technisch notwendige Cookies, die für den Betrieb der Website erforderlich sind.</p>
              <p className="mt-3">Es werden keine Marketing- oder Tracking-Cookies ohne Ihre ausdrückliche Zustimmung gesetzt.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">6. Weitergabe von Daten</h2>
              <p>Eine Weitergabe Ihrer personenbezogenen Daten erfolgt nur, wenn:</p>
              <ul className="mt-2 list-disc list-inside ml-2 space-y-1">
                <li>dies zur Vertragserfüllung notwendig ist,</li>
                <li>eine gesetzliche Verpflichtung besteht,</li>
                <li>oder Sie ausdrücklich eingewilligt haben.</li>
              </ul>
              <p className="mt-3">Eine Weitergabe zu Werbezwecken erfolgt nicht.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">7. Speicherdauer</h2>
              <p>Personenbezogene Daten werden nur so lange gespeichert, wie dies zur Erfüllung des jeweiligen Zwecks erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">8. Ihre Rechte</h2>
              <p>Ihnen stehen grundsätzlich folgende Rechte zu:</p>
              <ul className="mt-2 list-disc list-inside ml-2 space-y-1">
                <li>Recht auf Auskunft</li>
                <li>Recht auf Berichtigung</li>
                <li>Recht auf Löschung</li>
                <li>Recht auf Einschränkung der Verarbeitung</li>
                <li>Recht auf Datenübertragbarkeit</li>
                <li>Recht auf Widerruf einer Einwilligung</li>
              </ul>
              <p className="mt-3">Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, haben Sie das Recht, sich bei der zuständigen Datenschutzbehörde zu beschweren.</p>
              <p className="mt-3">
                <strong className="text-white">Österreichische Datenschutzbehörde</strong>
              </p>
              <p>
                <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="text-decnox-accent hover:text-decnox-accent-light transition-colors">
                  www.dsb.gv.at
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">9. Datensicherheit</h2>
              <p>Wir treffen angemessene technische und organisatorische Sicherheitsmaßnahmen, um Ihre personenbezogenen Daten vor unbefugtem Zugriff, Verlust oder Manipulation zu schützen.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">10. Änderungen dieser Datenschutzerklärung</h2>
              <p>Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen, um sie an geänderte Rechtslagen oder neue Funktionen der Website anzupassen.</p>
            </section>
          </article>
        </div>
      </section>
    </>
  )
}

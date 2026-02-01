'use client'

import Hero from '@/components/Hero'

export default function AGBPage() {
  return (
    <>
      <Hero
        title="AGB"
        subtitle="Allgemeine Geschäftsbedingungen"
        showSecondaryCta={false}
      />

      <section className="section-padding bg-decnox-dark">
        <div className="container-wide max-w-4xl">
          <article className="prose prose-invert prose-slate max-w-none">
            <div className="space-y-10 text-slate-300 leading-relaxed">
              <section>
                <h2 className="text-xl font-semibold text-white mb-4">1. Geltungsbereich</h2>
                <p>
                  Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Geschäftsbeziehungen zwischen
                  Arslan Pirbudagov, Einzelunternehmer, Wien (nachfolgend „Auftragnehmer“)
                  und seinen Kunden, sofern diese Unternehmer im Sinne des UGB sind.
                </p>
                <p className="mt-3">
                  Verträge mit Konsumenten werden nicht abgeschlossen.
                </p>
                <p className="mt-3">
                  Abweichende Bedingungen des Kunden gelten nur, wenn sie vom Auftragnehmer ausdrücklich schriftlich anerkannt wurden.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">2. Vertragsabschluss</h2>
                <p>
                  Ein Vertrag kommt zustande durch:
                </p>
                <ul className="mt-3 list-disc list-inside space-y-1 ml-2">
                  <li>schriftliche Annahme eines Angebots,</li>
                  <li>Beauftragung per E-Mail oder Telefon,</li>
                  <li>Beginn der Leistungserbringung,</li>
                  <li>oder durch Bezahlung einer Rechnung.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">3. Leistungen</h2>
                <p>
                  Der Auftragnehmer erbringt insbesondere Leistungen in den Bereichen:
                </p>
                <ul className="mt-3 list-disc list-inside space-y-1 ml-2">
                  <li>Webdesign & Websitepflege</li>
                  <li>Social Media Marketing</li>
                  <li>SEO-Optimierung (Onpage & Offpage)</li>
                  <li>Google Ads Betreuung</li>
                  <li>Social Media Betreuung</li>
                  <li>Printprodukte (z. B. Visitenkarten, Flyer), sofern vereinbart</li>
                </ul>
                <p className="mt-4">
                  Der konkrete Leistungsumfang ergibt sich aus dem jeweiligen Angebot oder der individuellen Vereinbarung.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">4. Mitwirkungspflichten des Kunden</h2>
                <p>
                  Der Kunde verpflichtet sich, alle zur Leistungserbringung erforderlichen Informationen, Inhalte und Zugangsdaten rechtzeitig bereitzustellen sowie notwendige Freigaben ohne schuldhafte Verzögerung zu erteilen.
                </p>
                <p className="mt-3">
                  Verzögerungen aufgrund fehlender Mitwirkung verlängern vereinbarte Fristen entsprechend.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">5. Preise & Zahlungsbedingungen</h2>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Alle Preise verstehen sich zuzüglich der gesetzlichen Umsatzsteuer.</li>
                  <li>Die Vergütung ist nach Erbringung der Leistung fällig.</li>
                  <li>Rechnungen sind innerhalb von 14 Tagen ab Rechnungsdatum ohne Abzug zu bezahlen.</li>
                  <li>Bei Zahlungsverzug gelten die gesetzlichen Verzugszinsen.</li>
                  <li>Fremdkosten (z. B. Werbebudgets, Druckkosten, Software, Domains) trägt der Kunde gesondert.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">6. Korrekturen & Zusatzleistungen</h2>
                <p>
                  Umfang, Anzahl und Art von Korrekturen oder Änderungswünschen ergeben sich aus dem jeweiligen Angebot oder einer individuellen Vereinbarung.
                </p>
                <p className="mt-3">
                  Nicht ausdrücklich vereinbarte Leistungen gelten als Zusatzleistungen und werden gesondert verrechnet.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">7. Nutzungsrechte</h2>
                <p>
                  Sämtliche Nutzungsrechte an erstellten Werken gehen erst nach vollständiger Bezahlung der vereinbarten Vergütung auf den Kunden über.
                </p>
                <p className="mt-3">
                  Bis zur vollständigen Bezahlung verbleiben sämtliche Rechte beim Auftragnehmer.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">8. Haftung</h2>
                <p>
                  Der Auftragnehmer haftet ausschließlich für Schäden, die vorsätzlich oder grob fahrlässig verursacht wurden.
                </p>
                <p className="mt-3">
                  Eine Haftung für leichte Fahrlässigkeit, entgangenen Gewinn, mittelbare Schäden oder Folgeschäden ist – soweit gesetzlich zulässig – ausgeschlossen.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">9. SEO-, Marketing- & Werbeleistungen</h2>
                <p>
                  Bei Leistungen im Bereich SEO, Online-Marketing, Social Media und Google Ads wird kein bestimmter Erfolg garantiert.
                </p>
                <p className="mt-3">
                  Insbesondere wird keine Garantie für Rankings, Reichweiten, Umsätze, Leads oder Conversions übernommen.
                </p>
                <p className="mt-3">
                  Änderungen von Algorithmen oder Plattformrichtlinien liegen außerhalb des Einflussbereichs des Auftragnehmers.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">10. Referenzen</h2>
                <p>
                  Der Auftragnehmer ist berechtigt, erbrachte Leistungen unter Nennung des Kundennamens und/oder Logos als Referenz zu verwenden, sofern keine anderslautende Vereinbarung getroffen wurde.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">11. Datenschutz</h2>
                <p>
                  Der Auftragnehmer verarbeitet personenbezogene Daten ausschließlich im Rahmen der geltenden gesetzlichen Bestimmungen, insbesondere der DSGVO.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">12. Gerichtsstand & Recht</h2>
                <p>
                  Es gilt österreichisches Recht.
                </p>
                <p className="mt-3">
                  Gerichtsstand ist Wien.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-4">13. Salvatorische Klausel</h2>
                <p>
                  Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
                </p>
              </section>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

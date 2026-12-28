import { company } from '../company.ts'

// Only what Art. 13 GDPR requires, plus the name of the supervisory
// authority and the date. Keep this in step with the site: every new feature
// that processes personal data (forms, embeds, analytics, fonts from third
// parties, ...) needs its own section here. See CLAUDE.md.
function Datenschutz() {
  return (
    <article className="legal">
      <h1>Datenschutz&shy;erklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
      </p>
      <address>
        {company.name}
        <br />
        {company.street}
        <br />
        {company.city}
        <br />
        E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
      </address>
      <p>Vertreten durch die Gesellschafter {company.partners.join(', ')}.</p>

      <h2>2. Bereitstellung der Website</h2>
      <p>
        Diese Website wird über den Dienst GitHub Pages der GitHub, Inc., 88
        Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, bereitgestellt.
        Bei jedem Aufruf der Website verarbeitet GitHub die für die
        Auslieferung technisch erforderlichen Daten, insbesondere die
        IP-Adresse des aufrufenden Geräts, sowie gegebenenfalls Datum und
        Uhrzeit des Abrufs, die aufgerufene Seite und Angaben zum verwendeten
        Browser. Nach eigenen Angaben speichert GitHub die IP-Adressen der
        Besucher zu Sicherheitszwecken.
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        Unser berechtigtes Interesse besteht in der sicheren und zuverlässigen
        Bereitstellung der Website. Die Speicherdauer richtet sich nach den
        Vorgaben von GitHub; hierauf haben wir keinen Einfluss.
      </p>
      <p>
        Im Rahmen dieser Verarbeitung können personenbezogene Daten in die USA
        übermittelt werden. GitHub stützt solche Übermittlungen nach eigenen
        Angaben auf geeignete Garantien, insbesondere die
        Standardvertragsklauseln der Europäischen Kommission. Weitere
        Informationen enthält die{' '}
        <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
          Datenschutzerklärung von GitHub
        </a>
        .
      </p>

      <h2>3. Kontaktaufnahme per E-Mail</h2>
      <p>
        Bei einer Kontaktaufnahme per E-Mail verarbeiten wir Ihre
        E-Mail-Adresse und die von Ihnen mitgeteilten Angaben zur Bearbeitung
        Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit
        die Anfrage der Erfüllung eines Vertrags oder der Durchführung
        vorvertraglicher Maßnahmen dient, im Übrigen Art. 6 Abs. 1 lit. f
        DSGVO; unser berechtigtes Interesse besteht in der Beantwortung von
        Anfragen. Die Bereitstellung der Daten ist weder gesetzlich noch
        vertraglich vorgeschrieben; ohne sie können wir Ihre Anfrage jedoch
        nicht beantworten.
      </p>
      <p>
        Die Daten werden gelöscht, sobald sie für die Bearbeitung der Anfrage
        nicht mehr erforderlich sind und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>
      <p>
        Unser E-Mail-Postfach wird bei dem Dienst Gmail der Google Ireland
        Limited, Gordon House, Barrow Street, Dublin 4, Irland, geführt.
        Eingehende E-Mails werden daher auf Servern von Google gespeichert;
        eine Übermittlung in die USA ist dabei nicht ausgeschlossen.
      </p>

      <h2>4. Rechte der betroffenen Personen</h2>
      <p>
        Sie haben nach Maßgabe der gesetzlichen Bestimmungen das Recht auf
      </p>
      <ul className="bullets">
        <li>Auskunft (Art. 15 DSGVO),</li>
        <li>Berichtigung (Art. 16 DSGVO),</li>
        <li>Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO) und</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO).</li>
      </ul>
      <p>
        <strong>Widerspruchsrecht:</strong> Soweit wir Daten auf Grundlage von
        Art. 6 Abs. 1 lit. f DSGVO verarbeiten, haben Sie das Recht, aus
        Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit
        Widerspruch gegen diese Verarbeitung einzulegen (Art. 21 DSGVO).
      </p>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine Mitteilung an die oben genannte
        E-Mail-Adresse.
      </p>

      <h2>5. Beschwerderecht</h2>
      <p>
        Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
        beschweren (Art. 77 DSGVO). Für uns zuständig ist das Unabhängige
        Landeszentrum für Datenschutz Schleswig-Holstein, Holstenstraße 98,
        24103 Kiel.
      </p>

      <p className="legal-date">Stand: Dezember 2026</p>
    </article>
  )
}

export default Datenschutz

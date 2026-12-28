import { company } from '../company.ts'

// Keep this in step with the site: every new feature that processes
// personal data (forms, embeds, analytics, fonts from third parties, ...)
// needs its own section here. See CLAUDE.md.
function Datenschutz() {
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>
  return (
    <article className="legal">
      <h1>Datenschutz&shy;erklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <address>
        {company.name}
        <br />
        {company.street}
        <br />
        {company.city}
      </address>
      <p>
        Vertreten durch die Gesellschafter {company.partners.join(', ')}.
        <br />
        E-Mail: {mail}
      </p>

      <h2>2. Überblick</h2>
      <p>
        Wir verarbeiten so wenige personenbezogene Daten wie möglich. Diese
        Webseite setzt keine Cookies, verwendet keine Analyse- oder
        Trackingwerkzeuge und bindet keine Inhalte von Drittanbietern ein. Auch
        die verwendete Schriftart wird zusammen mit der Webseite ausgeliefert;
        beim Aufruf entsteht keine Verbindung zu Google Fonts oder anderen
        Schriftanbietern.
      </p>

      <h2>3. Hosting über GitHub Pages</h2>
      <p>
        Diese Webseite wird über GitHub Pages bereitgestellt, einen Dienst der
        GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107,
        USA. Beim Aufruf der Webseite verarbeitet GitHub die für die
        Auslieferung technisch notwendigen Daten, insbesondere Ihre IP-Adresse.
        Dabei können weitere technische Angaben anfallen, etwa Datum und
        Uhrzeit des Abrufs, die aufgerufene Seite und Angaben zum verwendeten
        Browser. Nach eigenen Angaben speichert GitHub die IP-Adressen der
        Besucher aus Sicherheitsgründen.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
        Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der
        Webseite. Auf Art und Dauer der Speicherung durch GitHub haben wir
        keinen Einfluss.
      </p>
      <p>
        Dabei können Daten in die USA übermittelt werden. GitHub stützt solche
        Übermittlungen nach eigenen Angaben auf geeignete Garantien,
        insbesondere die Standardvertragsklauseln der EU-Kommission. Näheres
        regelt die{' '}
        <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
          Datenschutzerklärung von GitHub
        </a>
        .
      </p>

      <h2>4. Kontakt per E-Mail</h2>
      <p>
        Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse
        und die Angaben aus Ihrer Nachricht, um Ihre Anfrage zu beantworten.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit
        einem Vertrag oder dessen Anbahnung zusammenhängt, sonst Art. 6 Abs. 1
        lit. f DSGVO (unser berechtigtes Interesse an der Beantwortung von
        Anfragen). Wir löschen die Daten, sobald sie dafür nicht mehr
        erforderlich sind und keine gesetzlichen Aufbewahrungspflichten
        entgegenstehen.
      </p>
      <p>
        Unser E-Mail-Postfach wird bei Gmail geführt, einem Dienst der Google
        Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. E-Mails
        an uns werden daher auf Servern von Google gespeichert; eine
        Übermittlung in die USA ist dabei nicht ausgeschlossen.
      </p>

      <h2>5. Verschlüsselung</h2>
      <p>
        Diese Webseite wird ausschließlich verschlüsselt über HTTPS
        ausgeliefert.
      </p>

      <h2>6. Ihre Rechte</h2>
      <p>Sie haben gegenüber uns das Recht auf</p>
      <ul className="bullets">
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
        <li>Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO) und</li>
        <li>
          Widerspruch gegen Verarbeitungen, die auf Art. 6 Abs. 1 lit. f DSGVO
          beruhen (Art. 21 DSGVO).
        </li>
      </ul>
      <p>Wenden Sie sich dazu einfach per E-Mail an uns: {mail}</p>
      <p>
        Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde
        beschweren (Art. 77 DSGVO). Für uns zuständig ist das Unabhängige
        Landeszentrum für Datenschutz Schleswig-Holstein, Holstenstraße 98,
        24103 Kiel,{' '}
        <a href="https://www.datenschutzzentrum.de">www.datenschutzzentrum.de</a>.
      </p>

      <h2>7. Stand</h2>
      <p>
        Dezember 2026. Wir passen diese Erklärung an, wenn sich die Webseite
        oder die Rechtslage ändert.
      </p>
    </article>
  )
}

export default Datenschutz

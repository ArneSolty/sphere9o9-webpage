// TODO: Platzhalter-Namen ersetzen; Vertretungsberechtigte etc. ergänzen.
const gesellschafter = [
  'Max Mustermann',
  'Erika Mustermann',
  'Moritz Mustermann',
]

function Impressum() {
  return (
    <article className="impressum">
      <h1>Impressum</h1>

      <h2>Anschrift</h2>
      <address>
        Sphere 9O9 GbR
        <br />
        Sandkuhle 10
        <br />
        24103 Kiel
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail:{' '}
        <a href="mailto:sphere.nineonine@gmail.com">
          sphere.nineonine@gmail.com
        </a>
      </p>

      <h2>Gesellschafter</h2>
      <ul>
        {gesellschafter.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </article>
  )
}

export default Impressum

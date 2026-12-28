import { company } from '../company.ts'

// TODO: zweiten schnellen Kontaktweg (z. B. Telefon) ergänzen.
function Impressum() {
  return (
    <article className="legal">
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG:</h2>
      <address>
        {company.name}
        <br />
        {company.street}
        <br />
        {company.city}
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
      </p>

      <h2>Vertreten durch die Gesellschafter:</h2>
      <ul>
        {company.partners.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </article>
  )
}

export default Impressum

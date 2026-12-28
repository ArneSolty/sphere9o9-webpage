import SiteName from '../components/SiteName.tsx'

function Home() {
  return (
    <section className="home">
      <div className="fog" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h1>
        <SiteName />
      </h1>
      <p>Hier entsteht unsere neue Webseite.</p>
      <div className="tape" role="img" aria-label="Under construction">
        <span aria-hidden="true">Under construction</span>
      </div>
    </section>
  )
}

export default Home

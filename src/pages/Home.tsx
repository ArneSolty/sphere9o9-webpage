import Fog from '../components/Fog.tsx'

function Home() {
  return (
    <section className="home">
      <Fog />
      <h1>Sphere 9O9</h1>
      <p>Hier entsteht unsere neue Webseite.</p>
      <div className="tape" role="img" aria-label="Under construction">
        <span aria-hidden="true">Under construction</span>
      </div>
    </section>
  )
}

export default Home

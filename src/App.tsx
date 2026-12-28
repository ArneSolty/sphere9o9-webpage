import './App.css'
import Home from './pages/Home.tsx'
import Impressum from './pages/Impressum.tsx'
import Datenschutz from './pages/Datenschutz.tsx'
import SiteName from './components/SiteName.tsx'

// '/' on an own domain, '/<repository>/' on github.io.
const base = import.meta.env.BASE_URL
const impressumUrl = `${base}impressum/`
const datenschutzUrl = `${base}datenschutz/`

// Each page has its own HTML entry (see vite.config.ts), so plain links suffice.
const path = `${window.location.pathname}/`
const Page = path.startsWith(impressumUrl)
  ? Impressum
  : path.startsWith(datenschutzUrl)
    ? Datenschutz
    : Home

function App() {
  return (
    <>
      <header>
        <a href={base} className="brand">
          <SiteName />
        </a>
      </header>
      <main>
        <Page />
      </main>
      <footer>
        <nav aria-label="Rechtliches">
          <a href={impressumUrl}>Impressum</a>
          <a href={datenschutzUrl}>Datenschutz</a>
        </nav>
      </footer>
    </>
  )
}

export default App

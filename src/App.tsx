import './App.css'
import Home from './pages/Home.tsx'
import Impressum from './pages/Impressum.tsx'
import SiteName from './components/SiteName.tsx'

// '/' on an own domain, '/<repository>/' on github.io.
const base = import.meta.env.BASE_URL
const impressumUrl = `${base}impressum/`

// Each page has its own HTML entry (see vite.config.ts), so plain links suffice.
const isImpressum = `${window.location.pathname}/`.startsWith(impressumUrl)

function App() {
  return (
    <>
      <header>
        <a href={base} className="brand">
          <SiteName />
        </a>
      </header>
      <main>{isImpressum ? <Impressum /> : <Home />}</main>
      <footer>
        <a href={impressumUrl}>Impressum</a>
      </footer>
    </>
  )
}

export default App

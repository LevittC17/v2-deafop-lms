import { useState } from 'react'
import { SiteHeader } from './components/SiteHeader'
import type { AuthView } from './components/SiteHeader'
import { HeroSection } from './components/HeroSection'
import './App.css'

function App() {
  const [, setActivePathway] = useState<string>('all')
  const [, setAuthView] = useState<AuthView | null>(null)

  const handleSelectPathway = (pathwayId: string) => {
    setActivePathway(pathwayId)
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleQuickSearch = () => {
    const input = document.getElementById('catalogue-search') as HTMLInputElement | null
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' })
      input.focus({ preventScroll: true })
    } else {
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader onAuth={setAuthView} onQuickSearch={handleQuickSearch} />
      <main id="main-content">
        <HeroSection onSelectPathway={handleSelectPathway} onAuth={setAuthView} />
      </main>
    </div>
  )
}

export default App

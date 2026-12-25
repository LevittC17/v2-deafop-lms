import { useState } from 'react'
import { SiteHeader } from './components/SiteHeader'
import type { AuthView } from './components/SiteHeader'
import { HeroSection } from './components/HeroSection'
import { CatalogueSection } from './components/CatalogueSection'
import { InsideShulePreview } from './components/InsideShulePreview'
import type { Course, Pathway } from './data/catalog'
import './App.css'

function App() {
  const [activePathwayId, setActivePathwayId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [, setSelectedItem] = useState<{ course: Course; pathway: Pathway } | null>(null)
  const [, setAuthView] = useState<AuthView | null>(null)

  const handleSelectPathway = (pathwayId: string) => {
    setActivePathwayId(pathwayId)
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
        <CatalogueSection
          activePathwayId={activePathwayId}
          searchQuery={searchQuery}
          onPathwayChange={setActivePathwayId}
          onSearchChange={setSearchQuery}
          onSelectCourse={(course, pathway) => setSelectedItem({ course, pathway })}
        />
        <InsideShulePreview onAuth={setAuthView} />
      </main>
    </div>
  )
}

export default App
